# 依賴注入與即時通訊

- [.NET 相依性插入（Microsoft Learn）](https://learn.microsoft.com/zh-tw/dotnet/core/extensions/dependency-injection)
- [ASP.NET Core SignalR（Microsoft Learn）](https://learn.microsoft.com/zh-tw/aspnet/core/signalr/introduction)
- [Push API（MDN）](https://developer.mozilla.org/zh-TW/docs/Web/API/Push_API)

## 依賴注入 (DI)

在開發基於 ABP 框架的應用程式時，正確管理物件的生命週期是確保系統效能、執行緒安全與記憶體正確釋放的關鍵。ABP 框架透過 `ITransientDependency`、`ISingletonDependency` 與 `IScopedDependency` 三個核心介面，讓開發人員能以宣告式的方式決定元件的存活時間。如果混淆了這些生命週期，可能會導致嚴重的併發衝突（Concurrency Issues）或記憶體洩漏（Memory Leaks）。

### 三種生命週期

**`ITransientDependency`（瞬時生命週期）**

這是最常見且預設的生命週期。每當程序要求該服務時，相依注入（DI）容器都會建立一個**全新的實例**。它適用於無狀態（Stateless）的服務，因為多個地方同時使用時不會互相干擾。

**`ISingletonDependency`（單例生命週期）**

整個應用程式生命週期中，**只會存在一個實例**。第一次被要求時建立，之後所有的要求都會共享這個相同的實例。適用於需要快取全域狀態或初始化成本極高的元件。

**`IScopedDependency`（範圍生命週期）**

在同一個「範圍」（Scope）內，只會建立一個實例。在 Web 應用程式中，一個 Scope 通常對應一次 **HTTP 請求（Request）**。在同一次請求中，不論你注入該服務多少次，得到的都是同一個實例；但不同的請求之間，實例是隔離的。這非常適合用於工作單元（Unit of Work）或需要維持單次請求狀態的資料庫上下文。

| 生命週期介面 | 實例建立時機 | 共享範圍 | 常見應用場景 |
| --- | --- | --- | --- |
| `ITransientDependency` | 每次被注入/要求時 | 完全不共享，獨立實例 | 領域服務、應用程式服務、商業邏輯計算 |
| `ISingletonDependency` | 第一次被要求時 | 整個應用程式（跨所有請求） | 全域設定、記憶體內快取、配置管理器 |
| `IScopedDependency` | 每個 Scope（如 HTTP 請求）第一次被要求時 | 單次 HTTP 請求或自訂 Scope 內 | Repository 倉儲、Unit of Work、使用者上下文 |

### 實戰範例

假設我們要設計一個電商系統，包含匯率轉換（無狀態）、購物車快取（單一請求內一致）以及全域系統設定（跨請求共享）。

**1. 繼承 `ITransientDependency` 實作匯率服務**

匯率計算不需要保留狀態，每次建立新實例最安全。

```cs
public class CurrencyConverter : ICurrencyConverter, ITransientDependency
{
    // 示範用的固定匯率
    public decimal Convert(decimal amount, string from, string to) => amount * 31.5m;
}
```

**2. 繼承 `IScopedDependency` 實作購物車服務**

確保在同一次 HTTP 請求中，結帳模組和購物車顯示模組存取的是同一個購物車實例。

```cs
public class ShoppingCart : IShoppingCart, IScopedDependency
{
    public List<CartItem> Items { get; set; } = new();
}
```

**3. 繼承 `ISingletonDependency` 實作全域設定**

系統設定從檔案讀取後就應該全域共享，避免重複讀取。

```cs
public class SystemSettingManager : ISystemSettingManager, ISingletonDependency
{
    public string GetAppVersion() => "v1.0.0";
}
```

## 捕獲的依賴 (Captive Dependency)

在 ABP 框架（以及底層的 .NET Dependency Injection 機制）中，將短生命週期的服務（如 `IScopedDependency` 或 `ITransientDependency`）直接注入到長生命週期的單例服務（`ISingletonDependency`）中，這種現象被稱為 **捕獲的依賴（Captured Dependency / Captive Dependency）**。

這是一個極為常見但非常危險的反模式（Anti-pattern），會引發 **併發安全（Concurrency Issues）** 與 **記憶體洩漏（Memory Leaks）** 等嚴重問題。

### 會產生什麼問題？

#### 1. 生命週期提升（Scope Promotion）與資料污染

- **原因**：單例服務（`Singleton`）在整個應用程式生命週期中只會被建立一次。
- **現象**：當它在建構子（Constructor）中接受一個 `Scoped` 服務時，該 `Scoped` 服務的實例就會被這個 `Singleton` **永遠持有**。
- **後果**：原本預期只在「單次 HTTP 請求」中存活的服務，其存活時間強制拉長到與整個應用程式同長。當多個併發請求（HTTP Requests）同時呼叫這個 `Singleton` 服務時，它們存取的其實是**同一個 Scoped 實例**，這會導致**跨請求（Cross-request）的狀態互相污染**與資料錯亂。

#### 2. 併發衝突與執行緒安全（Thread Safety）問題

- 多數 Scoped 服務（例如 `DbContext`，以及依賴它的服務）在設計上**不是執行緒安全的（Thread-safe）**。
- 如果被 Singleton 持有，當有多個 Thread/Request 同時進行資料庫操作時，會立刻引發併發異常（例如 `InvalidOperationException: A second operation was started on this context instance before the previous operation completed`）。

#### 3. 記憶體洩漏（Memory Leak）與資源未釋放

- `Scoped` 物件通常實作了 `IDisposable`（如資料庫連線）。在正常的 HTTP 請求結束時，DI 容器會負責 Dispose 該 Scope 內建立的物件。
- 但由於 Singleton 還強引用（Strong Reference）著它，該 Scoped 物件無法被垃圾回收（GC），其持有的非託管資源（如 DB 連線、檔案控制代碼）將長時間無法釋放，最終導致記憶體洩漏或連線池耗盡（Connection Pool Exhaustion）。

### 如何正確處理？

#### 方法 1：手動建立與管理容器 Scope（最推薦）

如果在 Singleton 服務中，**確實需要**在某些特定的方法執行期間存取 Scoped 服務（例如背景任務、定時器或全域事件監聽器），應該注入 `IServiceScopeFactory` 或 ABP 的 `IHybridServiceScopeFactory`，在方法內部手動開闢一個獨立的 Scope：

```cs
using System;
using System.Threading.Tasks;
using Microsoft.Extensions.DependencyInjection;
using Volo.Abp.DependencyInjection;

public class GlobalCacheManager : IGlobalCacheManager, ISingletonDependency
{
    // 1. 注入 Scope 工廠，而不是直接注入 Scoped 服務
    private readonly IHybridServiceScopeFactory _serviceScopeFactory;

    public GlobalCacheManager(IHybridServiceScopeFactory serviceScopeFactory)
    {
        _serviceScopeFactory = serviceScopeFactory;
    }

    public async Task RefreshCacheAsync()
    {
        // 2. 在方法內部手動建立一個獨立的 Scope
        using (var scope = _serviceScopeFactory.CreateScope())
        {
            // 3. 從建立的 Scope 中解析（Resolve）所需的 Scoped 服務
            var repository = scope.ServiceProvider.GetRequiredService<IProductRepository>();

            // 4. 安全地使用它
            var productCount = await repository.GetCountAsync();

            // ... 處理邏輯 ...
        }
        // 5. 當 using 結束時，Scope 會被 Dispose，連帶釋放內部所有建立的 Scoped 資源
    }
}
```

#### 方法 2：從目前請求的 Scope 延遲解析

如果你不希望每次手動呼叫 `CreateScope`，且**確定執行時一定處於某個 HTTP 請求中**，可以在 Singleton 中注入 `IHttpContextAccessor`，呼叫時再從該請求的 `RequestServices` 解析：

```cs
public class MySingletonService : IMySingletonService, ISingletonDependency
{
    private readonly IHttpContextAccessor _httpContextAccessor;

    public MySingletonService(IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
    }

    public async Task DoSomethingAsync()
    {
        var httpContext = _httpContextAccessor.HttpContext
            ?? throw new InvalidOperationException("目前不在 HTTP 請求中");

        // 每次呼叫時，從目前請求的 Scope 取得服務（不要存進欄位）
        var cart = httpContext.RequestServices.GetRequiredService<IShoppingCart>();
        // ...
    }
}
```

::: warning
直接注入到 Singleton 的 `IServiceProvider` 是**根容器**，不是目前請求的 Scope。用它解析 Scoped 服務，等於又做出一次捕獲的依賴（有開啟 Scope 驗證時則會直接拋例外）。如果是在背景執行緒等沒有 HTTP 請求的環境，請改用方法 1。
:::

#### 方法 3：重新評估設計架構（最佳規範）

在絕大多數情況下，==Singleton 不應該依賴存取領域狀態或資料庫==。如果你的 Singleton 服務需要頻繁存取 `IRepository` 或 `DbContext`，請重新審視架構設計：

1. **調整 Singleton 為 Transient 或 Scoped**：如果該服務包含業務狀態或資料存取邏輯，將其改為 `ITransientDependency` 或 `IScopedDependency`。
2. **職責分離（SoC）**：將需要連線資料庫的「資料處理邏輯」抽取出來，作為參數傳入 Singleton 方法，或改為由外部 Scoped 服務來呼叫該 Singleton 服務。

### ABP / .NET 如何預防此問題？

- 在 **Development（開發模式）** 下，.NET 內建的 DI 容器預設開啟驗證機制（`ValidateScopes`、`ValidateOnBuild`）。
- 當應用程式啟動或解析服務時，若檢測到 `Singleton` 的建構子注入了 `Scoped` 服務，系統會直接拋出 `InvalidOperationException: Cannot consume scoped service '...' from singleton '...'` 的例外，阻止程式啟動。
- 因此，在開發階段請務必保持開啟 Scope 檢查，以便提早發現與修正這類依賴問題！

::: warning ABP 使用 Autofac 時
ABP 的啟動範本預設改用 **Autofac** 作為容器，它不會做上面這項 Scope 驗證，所以不能只靠啟動時的例外來把關，需要在 code review 時自己留意。
:::

## SignalR

SignalR 是 Microsoft 提供的一個開放原始碼程式庫，用於為 ASP.NET / ASP.NET Core 應用程式新增**即時（Real-time）Web 功能**。它允許伺服器端程式碼即時將內容推播（Push）到已連接的客戶端，而無需客戶端定期輪詢（Polling）伺服器。

### 核心概念與特點

**什麼是即時 Web 通訊？**

傳統 HTTP 請求是「客戶端發起 Request → 伺服器回應 Response」。但在許多應用場景（如聊天室、即時儀表板）中，我們需要伺服器在有新資料時**主動通知客戶端**。

**SignalR 的主要特點**

- **自動協定降級（Transport Fallback）**：SignalR 會根據瀏覽器與伺服器支援的能力，自動選擇最佳的通訊協定：
  1. **WebSockets**（首選，雙向全雙工、低延遲）
  2. **Server-Sent Events (SSE)**（伺服器單向推播）
  3. **Long Polling**（長輪詢，相容性最高）
- **抽象化連接（Hubs）**：提供了 RPC（Remote Procedure Call，遠端程序呼叫）模型的抽象化層，讓伺服器可以像呼叫本地方法一樣呼叫客戶端的方法，反之亦然。
- **連線管理**：處理連線斷開與連線狀態追蹤；自動重連需在客戶端呼叫 `withAutomaticReconnect()` 啟用。
- **群組與用戶管理**：支援針對特定連線（`ConnectionId`）、特定使用者（`UserId`）或群組（`Group`）發送訊息。

### 適用應用場景

1. **即時協作工具**：共用白板、共用文件編輯（如 Google Docs）。
2. **即時儀表板與監控**：金融股票走勢、伺服器 CPU/記憶體監控、物流追蹤。
3. **社交與通訊**：聊天室、即時私訊、在線狀態顯示。
4. **即時通知與推播**：系統公告、訂單狀態更新、提醒通知。
5. **多人線上遊戲**：即時位置同步、回合制動作更新。

### 運作機制：Hub（中心）

SignalR 的核心是 **Hub**。Hub 是一個高階管道，負責處理客戶端與伺服器之間的通訊。

- **Server to Client**：伺服器端可以透過 `Clients.All`、`Clients.User()` 或 `Clients.Group()` 發送訊息。
- **Client to Server**：客戶端可以透過 `invoke` 或 `send` 呼叫 Hub 上公開的方法。

### 實戰範例：建立聊天室 (ChatHub)

#### Step 1. 定義強型別 Hub 介面（強烈建議）

強型別 Hub 可以避免拼錯方法名稱（Magic Strings），確保編譯期的型別安全。

```cs
// IChatClient.cs
namespace SignalRDemo.Hubs
{
    public interface IChatClient
    {
        // 定義客戶端必須實作的方法
        Task ReceiveMessage(string user, string message);
        Task UserConnected(string connectionId);
    }
}
```

#### Step 2. 建立 Hub 類別

繼承 `Hub<T>` 類別並實作業務邏輯。

```cs
// ChatHub.cs
using Microsoft.AspNetCore.SignalR;

namespace SignalRDemo.Hubs
{
    public class ChatHub : Hub<IChatClient>
    {
        // 供客戶端呼叫的方法：廣播訊息給所有人
        public async Task SendMessage(string user, string message)
        {
            await Clients.All.ReceiveMessage(user, message);
        }

        // 加入指定的聊天群組
        public async Task JoinRoom(string roomName)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, roomName);
            await Clients.Group(roomName).ReceiveMessage("系統", $"{Context.ConnectionId} 已加入群組 {roomName}");
        }

        // 當客戶端連線建立時觸發
        public override async Task OnConnectedAsync()
        {
            await Clients.Caller.UserConnected(Context.ConnectionId);
            await base.OnConnectedAsync();
        }

        // 當客戶端斷開連線時觸發
        public override async Task OnDisconnectedAsync(Exception? exception)
        {
            // 處理連線中斷邏輯
            await base.OnDisconnectedAsync(exception);
        }
    }
}
```

#### Step 3. 在 `Program.cs` 註冊與設定

```cs
// Program.cs
using SignalRDemo.Hubs;

var builder = WebApplication.CreateBuilder(args);

// 1. 註冊 SignalR 服務
builder.Services.AddSignalR();

// 若有跨域需求 (CORS) 需進行設定
builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsPolicy", policy =>
    {
        policy.WithOrigins("https://localhost:3000") // 客戶端網址
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials(); // 跨域且需帶 Cookie 等憑證時要允許 Credentials（JS 客戶端預設會帶）
    });
});

var app = builder.Build();

app.UseRouting();
app.UseCors("CorsPolicy"); // UseCors 要放在 UseRouting 之後

// 2. 對映 SignalR Hub 路由 Endpoint
app.MapHub<ChatHub>("/chatHub");

app.Run();
```

### 客戶端實作

#### 範例 A：JavaScript / TypeScript（網頁端）

安裝 npm 套件：

```bash
npm install @microsoft/signalr
```

前端程式碼：

```ts
import * as signalR from "@microsoft/signalr";

// 1. 建立 SignalR 連線物件
const connection = new signalR.HubConnectionBuilder()
    .withUrl("https://localhost:5001/chatHub")
    .withAutomaticReconnect() // 自動重連機制（預設為 0s, 2s, 10s, 30s）
    .configureLogging(signalR.LogLevel.Information)
    .build();

// 2. 監聽伺服器推播的方法（與 IChatClient 介面一致）
connection.on("ReceiveMessage", (user, message) => {
    console.log(`[${user}]: ${message}`);
});

connection.on("UserConnected", (connectionId) => {
    console.log(`連線成功！您的 ConnectionId: ${connectionId}`);
});

// 3. 啟動連線
async function startConnection() {
    try {
        await connection.start();
        console.log("SignalR 連線建立成功！");
    } catch (err) {
        console.error("連線失敗：", err);
        setTimeout(startConnection, 5000); // 5 秒後重試
    }
}

// 4. 發送訊息至伺服器
async function sendMessage(user, message) {
    try {
        await connection.invoke("SendMessage", user, message);
    } catch (err) {
        console.error("發送訊息失敗：", err);
    }
}

startConnection();
```

#### 範例 B：C# .NET Client（桌面應用、微服務或 Console App）

安裝 NuGet 套件：

```bash
dotnet add package Microsoft.AspNetCore.SignalR.Client
```

C# 客戶端程式碼：

```cs
using Microsoft.AspNetCore.SignalR.Client;

class Program
{
    static async Task Main(string[] args)
    {
        // 1. 建構連線
        var hubConnection = new HubConnectionBuilder()
            .WithUrl("https://localhost:5001/chatHub")
            .WithAutomaticReconnect()
            .Build();

        // 2. 訂閱訊息處理
        hubConnection.On<string, string>("ReceiveMessage", (user, message) =>
        {
            Console.WriteLine($"{user}: {message}");
        });

        // 3. 開始連線
        await hubConnection.StartAsync();
        Console.WriteLine("已連接到 SignalR Hub！");

        // 4. 呼叫伺服器端方法
        await hubConnection.InvokeAsync("SendMessage", "C# Client", "Hello SignalR!");

        Console.ReadLine();
    }
}
```

### 進階概念與最佳實踐

#### 身份認證與授權

- SignalR 與 ASP.NET Core 的 `[Authorize]` 完全整合。
- **JWT Bearer Token 傳送方式**：瀏覽器的 WebSocket / SSE API 無法帶入自訂 HTTP Header，所以 Token 通常會放在 Query String 中帶入（`?access_token=xxx`）。客戶端用 `accessTokenFactory` 提供 Token，伺服器端要在 `JwtBearerEvents.OnMessageReceived` 中把它讀出來；另外要注意伺服器日誌不要記下含 Token 的網址。

```cs
[Authorize]
public class SecureHub : Hub
{
    public override async Task OnConnectedAsync()
    {
        // 取得已驗證的使用者名稱
        string? username = Context.User?.Identity?.Name;
        await base.OnConnectedAsync();
    }
}
```

#### 水平擴展 (Scaling Out)

當單台伺服器無法承受大量連線時，需擴展為 Server Farm。為了確保不同伺服器之間的訊息同步，必須使用 **Backplane**：

- **Azure SignalR Service（推薦）**：將連線管理託管給 Azure，減輕應用程式伺服器負擔。
- **Redis Backplane**：使用 Redis 的 Pub/Sub 機制來同步多台 Web 伺服器間的訊息。

```cs
// Program.cs 使用 Redis 橫向擴展範例
// 套件：Microsoft.AspNetCore.SignalR.StackExchangeRedis
using StackExchange.Redis;

builder.Services.AddSignalR()
    .AddStackExchangeRedis("localhost:6379", options =>
    {
        options.Configuration.ChannelPrefix = RedisChannel.Literal("SignalR_App");
    });
```

#### 效能優化技巧

- **使用 MessagePack 替代 JSON**：MessagePack 是高效率的二進位序列化格式，能大幅減少傳輸封包大小與 CPU 負擔。

  ```cs
  // 伺服器端（套件：Microsoft.AspNetCore.SignalR.Protocols.MessagePack，客戶端也要一併設定）
  builder.Services.AddSignalR().AddMessagePackProtocol();
  ```

- **避免在 Hub 中處理高耗時任務**：Hub 實例是短暫（Transient）的，方法呼叫應快速返回。耗時任務應使用 `IHubContext<THub>` 在背景服務（`BackgroundService`）或佇列（Queue）中處理，再進行推播。

### SignalR 與其他技術之對比

| 特性 / 技術 | WebSocket | SignalR | Server-Sent Events (SSE) | Long Polling |
| --- | --- | --- | --- | --- |
| 通訊模式 | 雙向全雙工 | 雙向全雙工（抽象層） | 單向 (Server → Client) | 雙向（請求-回應） |
| 自動降級 | ❌ 無 | 依據環境自動降級 | ❌ 無 | ❌ 無 |
| 重連機制 | 需手動撰寫 | 內建自動重連 | 內建自動重連 | 需手動處理 |
| 開發難易度 | 底層，需自行處理封包格式 | 高階 API（RPC 模型） | 中等 | 低，但浪費資源 |
| 傳送資料格式 | 文字 / 二進位 | JSON / MessagePack | 純文字 | JSON / HTML |

::: tip 總結
SignalR 隱藏了底層傳輸協定（WebSocket、SSE、Long Polling）的複雜性，並透過 **Hub 模型**提供簡潔的 RPC 開發體驗。結合強型別介面、JWT 驗證以及 Redis / Azure SignalR Service 的橫向擴展能力，可以在 C# 環境下打造高併發、高效能的即時應用程式。
:::

## Web Push

**Web Push** 允許網頁伺服器即時發送通知至使用者的裝置，**即使使用者當前沒有開啟該網頁、分頁已關閉**也收得到（瀏覽器整個關閉時能否收到，取決於作業系統與瀏覽器是否允許它在背景執行）。它是實現原生 App 等級推播體驗的核心技術。

### 架構與運作原理

Web Push 的背後是由三大核心組件共同運作：

1. **客戶端 (Browser & Service Worker)**：負責註冊背景服務、向 Push Service 訂閱推播，並監聽推播事件顯示通知。
2. **應用程式伺服器 (Application Server / Backend)**：你的 C# 或 Node.js 後端，負責儲存使用者的訂閱資訊，並在需要時將訊息加密發送給 Push Service。
3. **推播服務 (Push Service)**：由瀏覽器廠商維護的中繼伺服器（如 Google FCM、Mozilla Push Service、Apple Push Notification service）。

```txt
階段一：註冊與訂閱權限
  1. 使用者／網頁前端  → Service Worker ：註冊 Service Worker & 請求通知權限
  2. 使用者／網頁前端  → Push Service   ：訂閱推播（傳入 VAPID 公鑰）
  3. Push Service     → 使用者／網頁前端：回傳 PushSubscription（含 Endpoint & 金鑰）
  4. 使用者／網頁前端  → C# 後端伺服器  ：傳送 Subscription 資料至後端 DB 儲存

階段二：發送推播訊息
  5. C# 後端伺服器    → Push Service   ：用 VAPID 私鑰簽署、加密 Payload，HTTP POST 到 Endpoint
  6. Push Service     → Service Worker ：轉發訊息至裝置（觸發 push 事件）
  7. Service Worker   → 使用者         ：呼叫 showNotification() 顯示桌面／手機系統通知
```

**流程步驟說明：**

1. **取得權限與訂閱**：前端註冊 Service Worker，向瀏覽器廠商的 Push Service 申請訂閱，取得包含 `endpoint` 與金鑰的 `PushSubscription` 物件。
2. **儲存訂閱資訊**：前端將 `PushSubscription` 傳送到你的 C# 後端資料庫儲存。
3. **發送推播**：後端利用 **VAPID Keys** 簽署請求，將 Payload 加密後發送 HTTP Request 給 `endpoint` 指向的 Push Service。
4. **背景接收與顯示**：Push Service 將訊息推送到使用者裝置，由背景運行的 **Service Worker** 接收 `push` 事件並呼叫 `showNotification()` 顯示通知。

### 什麼是 VAPID？

VAPID（Voluntary Application Server Identification）是一個推播安全標準。它使用一對**公鑰 (Public Key)** 與**私鑰 (Private Key)**：

- **公鑰**：放給前端 JavaScript，訂閱 Push Service 時使用。
- **私鑰**：嚴格保存在後端伺服器，發送推播時對 JWT 進行簽署。
- **好處**：Push Service 可以確認推播請求確實來自你的伺服器，避免被第三方冒用，且不需要綁定特定廠商的 API Key。

### 前端實作 (Service Worker + JS)

#### Step 1. 建立 Service Worker 腳本 (`sw.js`)

`sw.js` 負責在背景監聽 `push` 與 `notificationclick` 事件：

```js
// sw.js - 運作於瀏覽器背景主線程之外

// 1. 監聽伺服器推播事件
self.addEventListener('push', function (event) {
    let data = { title: '新通知', body: '您有新的訊息！', url: '/' };

    if (event.data) {
        try {
            data = event.data.json();
        } catch (e) {
            data.body = event.data.text();
        }
    }

    const options = {
        body: data.body,
        icon: data.icon || '/icon.png',
        badge: data.badge || '/badge.png',
        data: { url: data.url || '/' },
        actions: data.actions || []
    };

    // 保持 Service Worker 存活直到通知顯示完成
    event.waitUntil(
        self.registration.showNotification(data.title, options)
    );
});

// 2. 監聽使用者點擊通知事件
self.addEventListener('notificationclick', function (event) {
    event.notification.close(); // 關閉通知

    // client.url 是完整網址，所以要先把相對路徑轉成完整網址才能比對
    const targetUrl = new URL(event.notification.data.url, self.location.origin).href;

    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clientList) {
            // 如果頁面已開啟，直接切換到該分頁
            for (let i = 0; i < clientList.length; i++) {
                let client = clientList[i];
                if (client.url === targetUrl && 'focus' in client) {
                    return client.focus();
                }
            }
            // 否則開啟新視窗
            if (clients.openWindow) {
                return clients.openWindow(targetUrl);
            }
        })
    );
});
```

#### Step 2. 前端主程式註冊與訂閱 (`app.js`)

將 Base64 VAPID 公鑰轉為 `Uint8Array` 並呼叫 `pushManager.subscribe()`：

```js
// 將 Base64 公鑰轉換為 Uint8Array 陣列
function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

// 替換為你在後端生成的 VAPID Public Key
const VAPID_PUBLIC_KEY = 'YOUR_PUBLIC_VAPID_KEY_HERE';

async function registerAndSubscribePush() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
        console.warn('當前瀏覽器不支援 Web Push');
        return;
    }

    try {
        // 1. 註冊 Service Worker
        const registration = await navigator.serviceWorker.register('/sw.js');
        console.log('Service Worker 註冊成功', registration);

        // 2. 請求通知權限
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
            console.warn('使用者拒絕了通知權限');
            return;
        }

        // 3. 向 Push Service 訂閱推播
        const applicationServerKey = urlBase64ToUint8Array(VAPID_PUBLIC_KEY);
        const subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true, // 必須為 true，代表每次推播都會顯示通知
            applicationServerKey: applicationServerKey
        });

        console.log('推播訂閱成功:', JSON.stringify(subscription));

        // 4. 將 subscription 傳送到後端 C# API 儲存
        await sendSubscriptionToBackend(subscription);

    } catch (error) {
        console.error('Web Push 訂閱流程失敗:', error);
    }
}

async function sendSubscriptionToBackend(subscription) {
    await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subscription)
    });
}
```

### 後端實作 (C# ASP.NET Core)

在 C# 中，建議使用 NuGet 套件 **`WebPush`**（由 WebPush-CSharp 提供）來處理加密與 VAPID 簽署。

#### Step 1. 安裝 NuGet 套件

```bash
dotnet add package WebPush
```

#### Step 2. 生成 VAPID 金鑰對（僅需執行一次）

```cs
using WebPush;

var keys = VapidHelper.GenerateVapidKeys();
Console.WriteLine($"Public Key: {keys.PublicKey}");
Console.WriteLine($"Private Key: {keys.PrivateKey}");
```

#### Step 3. 建立後端 Controller 發送推播

```cs
using Microsoft.AspNetCore.Mvc;
using WebPush;
using System.Text.Json;

[ApiController]
[Route("api/[controller]")]
public class PushController : ControllerBase
{
    // 示範用：實務上請存資料庫
    private static readonly List<PushSubscriptionModel> Subscriptions = new();

    // 請替換為你的 VAPID 金鑰與聯絡 Email（私鑰請放在設定檔或機密管理服務，不要寫死進版控）
    private const string PublicKey = "YOUR_PUBLIC_VAPID_KEY_HERE";
    private const string PrivateKey = "YOUR_PRIVATE_VAPID_KEY_HERE";
    private const string Subject = "mailto:admin@example.com";

    // 1. 接收前端註冊的 Subscription 物件
    [HttpPost("subscribe")]
    public IActionResult Subscribe([FromBody] PushSubscriptionModel subscription)
    {
        if (!Subscriptions.Any(s => s.Endpoint == subscription.Endpoint))
        {
            Subscriptions.Add(subscription);
        }
        return Ok(new { message = "訂閱成功！" });
    }

    // 2. 發送推播給所有已訂閱使用者（正式環境要加上授權檢查）
    [HttpPost("send")]
    public async Task<IActionResult> SendPushNotification([FromBody] PushMessageDto messageDto)
    {
        var vapidDetails = new VapidDetails(Subject, PublicKey, PrivateKey);
        var webPushClient = new WebPushClient();

        var payload = JsonSerializer.Serialize(new
        {
            title = messageDto.Title,
            body = messageDto.Message,
            url = messageDto.Url ?? "https://example.com",
            icon = "/icon.png"
        });

        foreach (var sub in Subscriptions.ToList())
        {
            var pushSubscription = new PushSubscription(
                sub.Endpoint,
                sub.Keys["p256dh"],
                sub.Keys["auth"]
            );

            try
            {
                await webPushClient.SendNotificationAsync(pushSubscription, payload, vapidDetails);
            }
            catch (WebPushException ex)
            {
                // 410 Gone 或 404 Not Found 代表訂閱已過期或失效，應移除
                if (ex.StatusCode == System.Net.HttpStatusCode.Gone || ex.StatusCode == System.Net.HttpStatusCode.NotFound)
                {
                    Subscriptions.Remove(sub);
                    Console.WriteLine($"已移除過期的訂閱 Endpoint: {sub.Endpoint}");
                }
                else
                {
                    Console.WriteLine($"推播發送失敗: {ex.Message}");
                }
            }
        }

        return Ok(new { message = "推播發送完成" });
    }
}

// 資料模型定義
public class PushSubscriptionModel
{
    public string Endpoint { get; set; } = string.Empty;
    public Dictionary<string, string> Keys { get; set; } = new();
}

public class PushMessageDto
{
    public string Title { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string? Url { get; set; }
}
```

### SignalR / Notifications API / Web Push 對比

| 技術名稱 | Notifications API | SignalR | Web Push API |
| --- | --- | --- | --- |
| 運作依賴 | 網頁前端 JavaScript | WebSocket / Long Polling 持續連線 | Service Worker + Push Service |
| 離線支援 | ❌ 網頁必須開著 | ❌ 網頁必須開著且連線中 | **✅ 網頁關閉仍可接收** |
| 背景通知 | ✅ 支援背景分頁 | 搭配 Notifications API 使用 | ✅ 系統級背景推播 |
| 適用場景 | 頁面切換背景時的即時提示 | 前台即時互動（聊天、遊戲、股票行情） | 電商優惠推播、系統定期提醒、重要離線通知 |

### 最佳實踐與注意事項

1. **HTTPS 嚴格要求**：Service Worker 與 Web Push 只能在 `https://` 或 `localhost` 環境下執行。
2. **處理失效的 Subscription（HTTP 410 Gone）**：當使用者清除瀏覽器資料或取消授權時，Push Service 會傳回 410。後端資料庫必須將過期的 `Endpoint` 清除，避免浪費 API 呼叫資源。
3. **iOS Safari 限制**：iOS 16.4+ 開始支援 Web Push，但必須要求使用者先將網頁「加入主畫面 (Add to Home Screen / PWA)」後，才能訂閱並接收 Web Push。
4. **`userVisibleOnly: true` 強制規範**：Chrome 等瀏覽器規定每次接收到 `push` 事件時，必須彈出通知給使用者看，禁止背景偷偷執行隱密追蹤。
