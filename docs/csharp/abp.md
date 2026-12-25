# ABP Framework

- [ABP 官網](https://abp.io/)
- [ABP 官方文件](https://abp.io/docs/latest)
- [Implementing Domain Driven Design（官方 DDD 參考書 PDF）](https://abp.io/e9f5b0c2-e5e7-41bb-a484-7b87a88c1bba/Implementing_Domain_Driven_Design.pdf)

## 學習地圖

這份筆記的主線是：為什麼用、怎麼建、怎麼分層、怎麼設計、請求怎麼跑、多租戶怎麼隔離。

| 章節 | 這章回答的問題 |
| --- | --- |
| 簡介 | ABP 是什麼？為什麼要用？ |
| 安裝 | 怎麼把專案建起來並跑起來？ |
| 專案分層 | 方案裡那一堆專案各管什麼？ |
| 領域驅動設計 (DDD) | 業務邏輯該放哪裡？怎麼設計？ |
| API 請求機制 | 一個 API 請求會經過哪些關卡？ |
| interface 介面 | 多租戶的資料怎麼自動隔離？ |

**建議閱讀順序**

1. 先讀「簡介」、「安裝」、「專案分層」，建立全貌：ABP 提供什麼、專案長什麼樣子。
2. 「領域驅動設計 (DDD)」是整個框架的設計核心，值得花最多時間，並對照專案分層一起看。
3. 「API 請求機制」與「interface 介面」是橫切功能，遇到實際需求時再回頭查。

## 簡介

ABP Framework 是建立在 C# 與 ASP.NET Core 之上的開源應用框架，把每個企業系統都要重做的基礎功能先做好，讓你專心寫核心業務邏輯。

::: warning 不要和 ASP.NET Boilerplate 搞混
ASP.NET Boilerplate 是較早的舊專案（命名空間 `Abp.*`），ABP Framework 是另外重新設計的新框架（命名空間 `Volo.Abp.*`）。兩者的類別名稱有些相似，網路上的舊文章容易混用。
:::

### 核心特性

ABP 不只是函式庫，而是一套完整的架構模型加基礎設施，目標是落實現代軟體開發的最佳實踐。它有四個主軸：

1. **領域驅動設計 (DDD) 實踐**：框架採分層架構（領域層、應用層、基礎設施層、表現層），並內建實體、倉儲、領域服務、DTO 等 DDD 元件的基類與介面。
2. **模組化設計**：應用程式拆成多個獨立模組，每個模組可有自己的資料庫上下文、設定與服務，像積木一樣組裝、重用，適合大型專案與微服務。
3. **開箱即用的企業級功能**：見下表。
4. **技術選擇**：後端是 C# 加 ASP.NET Core；資料庫主要推薦 Entity Framework Core，也支援 MongoDB 等；前端有 Angular、Blazor、MVC / Razor Pages 等整合範本。

### 開箱即用的功能

| 功能 | 說明 | 相關章節 |
| --- | --- | --- |
| 認證與授權 (Authentication & Authorization) | 提供完善的身分驗證與權限管理 | API 請求機制 |
| 工作單元 (Unit of Work) | 自動管理資料庫交易，確保資料一致性 | DDD、API 請求機制 |
| 倉儲模式 (Repository) | 簡化資料存取，支援 EF Core、MongoDB 等 | DDD |
| 多租戶 (Multi-Tenancy) | 內建多租戶架構，自動隔離每個租戶的資料 | interface 介面 |
| 審計日誌 (Auditing) | 自動記錄誰在何時新增、修改或刪除了資料 | DDD、API 請求機制 |
| 本地化 (Localization) | 輕鬆加入多語言支援 | — |
| 依賴注入 (Dependency Injection) | 全面使用 DI，讓程式碼高內聚、低耦合 | — |

### 支撐這些功能的兩個基本機制

- **模組系統**：每個專案有一個繼承 `AbpModule` 的類別，用 `[DependsOn(...)]` 宣告它依賴哪些模組。框架啟動時依相依順序載入各模組，這也是「專案分層」裡每個專案能各自獨立的原因。
- **慣例式依賴注入**：類別只要實作 `ITransientDependency`、`ISingletonDependency`、`IScopedDependency` 這類標記介面，或符合命名慣例（例如應用服務），就會自動註冊進 DI 容器，不必手寫 `services.AddXxx`。

### 什麼時候適合用？

- **適合**：企業後台系統、SaaS 多租戶產品、需要長期維護且多人協作的專案、想實踐 DDD 的團隊。
- **不適合**：很小或一次性的專案、只需要幾支簡單 API 的服務。範本會一次產生多個專案，學習成本不低，小專案反而是負擔。

## 安裝

用 ABP CLI 一行指令就能產生遵循 DDD 分層的完整解決方案。整個流程是：

1. 準備環境
2. 安裝 ABP CLI
3. 用 `abp new` 建立解決方案
4. 執行 `DbMigrator` 初始化資料庫
5. 啟動 Web 或 API 專案

### 步驟 1：環境準備

- **.NET SDK**：建議裝最新 LTS 版本。新版 ABP CLI 對 SDK 版本有要求，若安裝工具失敗，先檢查 SDK 版本。
- **IDE**：Visual Studio 2022 以上、Visual Studio Code 或 JetBrains Rider。
- **資料庫**：範本預設使用 SQL Server，可用 `-dbms` 改成 MySQL、PostgreSQL 等。
- **Node.js**：建議 v20.11 以上。前端套件靠它管理，==不只 Angular，MVC 等 UI 也需要==；Angular 專案另外需要 Yarn（Classic）。

### 步驟 2：安裝 ABP CLI

ABP CLI 是 .NET 全域工具，用來建立、管理與升級 ABP 專案。

```bash
dotnet tool install -g Volo.Abp.Studio.Cli
```

::: warning 新舊 CLI 不同
`Volo.Abp.Cli` 是舊版 CLI，從 ABP v8.2 起官方已改用 `Volo.Abp.Studio.Cli`。新舊兩個工具的指令名稱都叫 `abp`，若電腦裝過舊版，要先解除安裝，否則會衝突。
:::

```bash
dotnet tool uninstall -g Volo.Abp.Cli
dotnet tool install -g Volo.Abp.Studio.Cli

# 之後更新用
dotnet tool update -g Volo.Abp.Studio.Cli
```

### 步驟 3：用 abp new 建立方案

下面這行會建立一個包含 Web API、Angular 前端、EF Core 資料庫的完整解決方案：

```bash
abp new Acme.BookStore -t app --ui-framework angular --database-provider ef
```

| 參數 | 作用 | 常見值 | 說明 |
| --- | --- | --- | --- |
| `Acme.BookStore` | 解決方案名稱 | 自訂 | 會成為專案的根命名空間 |
| `-t` / `--template` | 範本類型 | `app`、`app-nolayers`、`microservice` | `app` 是完整的分層應用程式（含身分驗證、使用者管理等預設模組） |
| `-u` / `--ui-framework` | 前端類型 | `mvc`、`angular`、`blazor`、`no-ui` | 不指定時預設是 MVC / Razor Pages |
| `-d` / `--database-provider` | 資料存取技術 | `ef`、`mongodb` | 選 Entity Framework Core 或 MongoDB |
| `-dbms` / `--database-management-system` | 資料庫引擎 | `SqlServer`、`MySQL`、`PostgreSQL`、`SQLite` 等 | 和上一列是不同層級的選擇，見下方說明 |
| `--tiered` | 分層部署 | 無值（開關） | 把 UI、驗證伺服器 (Auth Server)、API 拆成各自獨立執行的應用 |

::: tip 容易搞混的兩點
- `--database-provider` 決定「用什麼技術存取資料」（EF Core 或 MongoDB），`-dbms` 決定「用哪種資料庫引擎」（SQL Server、PostgreSQL 等），兩者要分開下。
- `--tiered` 是把 Web 與 HTTP API 層實體分開部署（並可拆出驗證伺服器），不等於一般說的「前後端分離」。
:::

```bash
abp new MyAwesomeApp -t app --ui-framework angular --database-provider ef -dbms SqlServer
```

參數名稱可能隨 CLI 版本調整，實際以 `abp help new` 的輸出為準。

### 常見範本組合

| 目的 | 指令範例 | 說明 |
| --- | --- | --- |
| 標準 Web 應用 | `abp new MyProject -t app -u mvc` | 傳統 MVC / Razor Pages，前後端不分離 |
| 前後端分離 | `abp new MyProject -t app -u angular` | 產生 Web API 後端（`HttpApi.Host`）加一個 Angular 前端 |
| 純後端（不含 UI） | `abp new MyProject -t app -u no-ui` | 只有後端服務 |
| 可重用模組 | `abp new-module MyModule -t module:ddd` | 沒有完整應用外殼，用來被其他方案引用 |

::: info 舊版寫法
舊版 CLI 用 `abp new MyModule -t module` 建立模組（加 `--no-ui` 代表不含 UI），前端參數寫作 `--ui`。新版 CLI 改用 `new-module` 指令與 `--ui-framework`。
:::

### 用官網引導頁產生指令

不想手打參數，可以到 [ABP 官網 Get Started 頁面](https://abp.io/get-started)，在表單選專案名稱、UI 框架、資料庫類型、是否分層 (Tiered)，頁面下方會即時產生完整的 `abp new` 指令，複製到終端機執行即可。這個機制能避免手動輸入錯誤，對新手特別有幫助。

### 步驟 4：初始化資料庫並執行

ABP 專案由多個專案組成，資料庫遷移與種子資料交給專門的主控台專案處理。

1. **初始化資料庫**：把 `[YourProjectName].DbMigrator` 設為啟動專案並執行（`Ctrl+F5`）。它會用 EF Core 執行遷移、建立資料表，並寫入初始資料，包含預設管理員帳號 `admin`（預設密碼見官方文件）。
2. **啟動服務**：選前後端分離時，把 `[YourProjectName].HttpApi.Host` 設為啟動專案；選 MVC / Razor Pages 時，改用 `[YourProjectName].Web`。
3. **啟動前端**：MVC 先執行 `abp install-libs` 安裝前端套件；Angular 則進入 `angular` 資料夾安裝相依套件後啟動。

### 新手常卡的地方

- **一定要先跑 DbMigrator**，再啟動 Host，否則會因為沒有資料表而出錯。
- **連線字串要一致**：`DbMigrator` 和 `Host` 各有自己的 `appsettings.json`，兩邊的 `ConnectionStrings:Default` 要指向同一個資料庫。
- **預設帳密只供開發**：上線前務必更換預設管理員密碼。
- **CLI 新舊衝突**：遇到 `Command 'abp' conflicts` 的錯誤，就是新舊版同時存在，先解除舊版。

## 專案分層

ABP 範本把方案切成領域層、應用層、基礎設施層、表現層，每層再拆成一到三個專案。核心規則只有一條：==相依方向永遠指向領域層，領域層不依賴任何外層==。以下以 `Acme.BookStore` 為例。

![ABP 範本建立的方案結構（Acme.BookStore）](/img/csharp/01_abp-solution-layers.png)

### 領域層：業務核心

目的：放核心業務邏輯、規則與狀態，是應用程式的心臟，且與特定技術無關。

| 專案 | 作用 |
| --- | --- |
| `Acme.BookStore.Domain` | 實體 (Entities)、值物件 (Value Objects)、領域服務 (Domain Services)、倉儲介面 (Repository Interfaces) |
| `Acme.BookStore.Domain.Shared` | 所有專案（包含用戶端）都會共用的定義，例如常數、列舉 (Enums)、業務例外 |

### 應用層：協調與資料轉換

目的：實作使用案例 (Use Cases)，協調領域物件完成任務，並負責輸入輸出的格式轉換。

| 專案 | 作用 |
| --- | --- |
| `Acme.BookStore.Application` | 應用服務 (Application Services)。它是 UI 的入口：接收 DTO，呼叫領域層執行業務邏輯，再把結果轉成 DTO 回傳 |
| `Acme.BookStore.Application.Contracts` | 應用層的公開介面：應用服務介面加上輸入／輸出 DTO。表現層只依賴這裡，達到鬆耦合 |

::: tip 為什麼要把介面和 DTO 獨立成 Contracts？
這樣用戶端（例如 `HttpApi.Client`）只要引用這個輕量專案，不必拉進整個應用層的實作。
:::

### 基礎設施層：技術實作細節

目的：實作領域層定義的技術抽象（例如倉儲介面），處理資料存取、外部服務呼叫等細節。

| 專案 | 作用 |
| --- | --- |
| `Acme.BookStore.EntityFrameworkCore` | 實作倉儲介面，處理 EF Core 的資料庫操作細節 |
| `Acme.BookStore.DbMigrator` | 專門做資料庫遷移 (Migration) 與初始化種子資料 (Seed Data) 的主控台應用程式 |
| `Acme.BookStore.EntityFrameworkCore.DbMigrations` | 放遷移所需的 `DbContext` 與遷移檔案 |

::: info 版本提醒
`EntityFrameworkCore.DbMigrations` 是較舊版範本才有的專案，較新的版本已把遷移合併進 `EntityFrameworkCore`。如果你建出來的方案沒有它，是正常的。
:::

### 表現層：使用者介面與服務入口

目的：和使用者或外部系統互動，處理請求與回應，並透過應用服務完成工作。

| 專案 | 作用 |
| --- | --- |
| `Acme.BookStore.HttpApi` | 實作 Web API 控制器 (Controllers)。通常直接繼承 ABP 基類，自動把應用服務暴露成 API，作為前後端分離的服務端 |
| `Acme.BookStore.HttpApi.Client` | Web API 的用戶端代理類別 (Client Proxies)，讓桌面或行動應用能輕鬆呼叫 API |
| `Acme.BookStore.Web` | Web UI：Razor Pages / MVC，或整合 Angular、React 等前端框架 |

### 測試層

目的：涵蓋不同層級的單元測試與整合測試。

| 專案 | 作用 |
| --- | --- |
| `Acme.BookStore.Application.Tests` | 對應用服務做整合測試，確認使用案例邏輯正確 |
| `Acme.BookStore.Domain.Tests` | 對領域服務與實體做單元測試，驗證業務規則 |
| `Acme.BookStore.EntityFrameworkCore.Tests` | 測試資料庫實作（倉儲），確認資料操作與映射正確 |
| `Acme.BookStore.TestBase` | 所有測試專案共用的基礎類別與工具，例如 ABP 模組設定與 DI 配置 |

### 我寫的東西該放哪個專案？

這張速查表把專案分層和下一章的 DDD 元件對起來。

| 我要寫的東西 | 放在哪個專案 |
| --- | --- |
| 實體、聚合根、值物件、領域服務、領域事件 | `Domain` |
| 倉儲**介面**（例如 `IBookRepository`） | `Domain` |
| 列舉、常數、業務錯誤碼 | `Domain.Shared` |
| 應用服務**介面**、DTO | `Application.Contracts` |
| 應用服務**實作**、物件映射設定 | `Application` |
| 倉儲**實作**、`DbContext`、實體對應設定 | `EntityFrameworkCore` |
| Web API 控制器（若不用自動產生） | `HttpApi` |
| 畫面、前端頁面 | `Web` 或 Angular 專案 |

這種結構讓程式碼具備高度的模組化、可測試性與可維護性，是開發複雜企業級應用的理想模型。

## 領域驅動設計 (DDD)

DDD 的核心主張是讓「業務領域知識」決定程式結構，而不是讓資料表或框架決定。ABP 用基類、介面與上一章的專案分層，把這套做法變成預設。本章依官方指引《Implementing Domain-Driven Design》整理。

### 什麼是 DDD

領域驅動設計 (Domain-Driven Design) 是一種以業務領域為核心的軟體開發方法論，有兩個目標：

1. **解決複雜的業務邏輯**：焦點放在業務本身，而不是資料表結構、前端框架這些技術細節。
2. **統一語言 (Ubiquitous Language)**：開發人員與業務專家用同一套名詞溝通，而且這套名詞要直接出現在程式碼裡。

::: tip 舉例
如果業務人員說「訂單出貨」，程式裡就該有 `Order.Ship()`，而不是 `UpdateOrderStatus(3)`。名詞一致，需求變動時才找得到要改哪裡。
:::

### ABP 的四層職責

ABP 遵循 DDD 的四層架構，並用依賴注入與模組化確保相依方向單向：表現層依賴應用層，應用層依賴領域層；基礎設施層則是去實作領域層定義的介面（依賴倒置），所以領域層不會反過來依賴它。

```txt
+-------------------------------------------------------+
|                 Presentation Layer (UI)               |
+-------------------------------------------------------+
                           |
                           v
+-------------------------------------------------------+
|                  Application Layer                    |
+-------------------------------------------------------+
                           |
                           v
+-------------------------------------------------------+
|                     Domain Layer                      |
+-------------------------------------------------------+
                           ^
                           | (依賴倒置 / 介面實現)
+-------------------------------------------------------+
|                 Infrastructure Layer                  |
+-------------------------------------------------------+
```

| 層 | 核心責任 | 主要元件 | 不該做的事 |
| --- | --- | --- | --- |
| 領域層 | 表達業務概念、狀況與規則；最核心、最純粹的一層 | 實體／聚合根、數值物件、領域服務、倉儲介面、領域事件 | 依賴 EF Core 等第三方框架或資料庫細節 |
| 應用層 | 協調領域物件執行使用案例；處理授權、交易 (Unit of Work)、DTO 轉換 | 應用服務、DTO | 撰寫業務規則 |
| 表現層 | 向使用者展示資訊、接收輸入；處理 HTTP 請求與路由 | Controllers、Razor Pages、Blazor／Angular 元件 | 直接存取資料庫、寫業務邏輯 |
| 基礎設施層 | 提供技術能力：資料庫存取、外部 API、發送郵件 | `DbContext`、倉儲實作、第三方 SDK 整合 | 決定業務規則 |

### 領域層的積木 (Building Blocks)

#### 實體 (Entity) 與聚合根 (Aggregate Root)

- **實體**：有唯一識別 (Id) 的物件，屬性改變後仍是同一個實體。ABP 基類是 `Entity<TKey>`。
- **聚合根**：聚合是一組彼此關聯的實體與數值物件，聚合根是這個聚合對外唯一的存取入口，負責維護內部資料的一致性與業務規則。基類有 `AggregateRoot<TKey>` 與 `FullAuditedAggregateRoot<TKey>`（後者額外包含建立時間、是否刪除等審計欄位）。
- **充血模型 (Rich Domain Model)**：業務邏輯寫在實體自己的方法裡，不要寫成只有 Getter／Setter 的貧血模型 (Anemic Domain Model)。
- **跨聚合只存 Id**：聚合之間不直接持有對方的物件，用 Id 參照。例如 `Order` 存 `CustomerId`，不存 `Customer` 物件。

下面是一個充血模型的最小範例。注意屬性是 `private set`，要改值只能呼叫方法，規則因此集中在一處：

```cs
public class Book : AggregateRoot<Guid>
{
    public string Name { get; private set; }
    public decimal Price { get; private set; }

    protected Book() { }   // 給 EF Core 使用

    public Book(Guid id, string name, decimal price) : base(id)
    {
        SetName(name);
        SetPrice(price);
    }

    public Book SetName(string name)
    {
        Name = Check.NotNullOrWhiteSpace(name, nameof(name), maxLength: 128);
        return this;
    }

    public Book SetPrice(decimal price)
    {
        if (price < 0)
            throw new BusinessException("BookStore:NegativePrice");  // 業務驗證拋 BusinessException
        Price = price;
        return this;
    }
}
```

#### 數值物件 (Value Object)

- 沒有唯一識別，只由屬性值定義：所有屬性都相同就視為相等，而且不可變 (Immutable)。
- 範例：地址 `Address`、金額 `Money`、顏色 `Color`。ABP 基類是 `ValueObject`。
- 判斷方式：問自己「兩個長得一模一樣的，能不能互換？」能互換就是數值物件（兩張 100 元鈔票），不能互換就是實體（兩位同名的顧客）。

#### 領域服務 (Domain Service)

- **什麼時候用**：業務規則無法歸屬給單一實體或數值物件時，例如需要跨多個聚合根計算；或是需要呼叫 Repository、外部服務，但仍屬核心業務規則。
- **ABP 基類**：繼承 `DomainService`，或實作 `IDomainService`。
- ABP 官方慣例是領域服務名稱以 `Manager` 結尾，例如 `IssueManager`。

#### 倉儲 (Repository)

- **責任**：為聚合根提供持久化與查詢的抽象，用起來像一個放在記憶體裡的集合。
- **原則**：==只有聚合根才有倉儲==，一般實體不要自己設計獨立的 Repository。
- **ABP 提供**：泛型介面 `IRepository<TAggregateRoot, TKey>`，內建 CRUD，不必重複寫。
- 介面放領域層、實作放基礎設施層（見「專案分層」的速查表）。

### 應用層與 DTO 設計

#### 應用服務 (Application Service)

接收 UI 傳入的 DTO，呼叫領域服務或聚合根完成業務目標，最後回傳 DTO。基類是 `ApplicationService`，簡單的增刪改查可用 `CrudAppService`。應用服務像「導演」，只負責安排誰上場，不親自演業務規則。

```cs
public class BookAppService : ApplicationService, IBookAppService
{
    private readonly IRepository<Book, Guid> _bookRepository;

    public BookAppService(IRepository<Book, Guid> bookRepository)
    {
        _bookRepository = bookRepository;
    }

    public async Task<BookDto> CreateAsync(CreateBookDto input)
    {
        // 業務規則在 Book 建構式裡，這裡只負責協調
        var book = new Book(GuidGenerator.Create(), input.Name, input.Price);
        await _bookRepository.InsertAsync(book);
        return ObjectMapper.Map<Book, BookDto>(book);   // 回傳 DTO，不回傳實體
    }
}
```

#### DTO (Data Transfer Objects)

- **目的**：隱藏領域層細節，防止領域實體洩漏到前端，並讓網路傳輸更精簡。
- **分類**：Request DTO，例如 `CreateBookDto`、`BookListFilterDto`；Response DTO，例如 `BookDto`。

### 最佳實踐

| 觀念 | 最佳實踐 | 常見錯誤 |
| --- | --- | --- |
| 業務邏輯位置 | 優先放進實體／聚合根；跨聚合才放領域服務；**絕不**放在應用服務或 UI 層 | 在 `AppService` 裡寫一堆 `if / else` 判斷業務狀態 |
| 聚合邊界 | 聚合盡量精小；主聚合與次要實體維持在同一個一致性邊界內 | 一個聚合塞進整個系統，查詢與鎖定都變慢 |
| 參照方式 | 聚合之間只存 Id，不直接持有實體物件 | `Order` 直接掛一個 `Customer` 導覽屬性 |
| 資料驗證 | 業務驗證放領域層（拋 `BusinessException`）；輸入格式、必填驗證放 DTO（`DataAnnotations` 或 `IValidatableObject`） | 把「價格不可為負」這種業務規則只寫在 DTO |
| 事件驅動 | 聚合狀態改變時發布領域事件（`AddLocalEvent`），讓模組之間解耦 | 在一個方法裡直接呼叫其他模組的服務 |

### 開發流程檢核表

依這個順序做，剛好對應「專案分層」的專案由內往外：

1. **定義業務情境**：與領域專家討論，確立統一語言。
2. **設計領域模型**（`Domain`）：找出聚合根與數值物件，並在聚合根內寫業務邏輯方法，例如 `SetEmail()`、`CalculateTotal()`。
3. **建立倉儲與領域服務**（`Domain` 與 `EntityFrameworkCore`）：只有出現跨聚合的業務時才需要領域服務。
4. **撰寫應用服務**（`Application.Contracts` 與 `Application`）：定義 DTO、處理權限驗證與交易協調。
5. **對外暴露 UI／API**（`HttpApi` 與 `Web`）：讓 ABP 自動產生 API Controller，或手動寫 Controller。

## API 請求機制

參考文章：[ASP.NET Core Filter 介紹](https://blog.johnwu.cc/article/ironman-day14-asp-net-core-filters.html)

一個請求要先過 Middleware，再經過由五種 Filter 組成的管線，才會碰到你寫的 Controller Action。Filter 把「檢查登入、記錄 Log、捕捉錯誤」這類共用邏輯從每支 API 抽出來，統一在管線處理。

::: info 這不是 ABP 專屬
這五種 Filter 是 **ASP.NET Core MVC 的機制**；ABP 在這條管線上疊加了自己的實作，見本章最後一節。
:::

### 用餐廳比喻：五種 Filter 各管什麼

把 API Controller 想成一家高級餐廳，請求就是上門的客人：

| # | Filter | 餐廳角色 | 做什麼 | 餐廳比喻 |
| --- | --- | --- | --- | --- |
| 1 | Authorization Filter（身分驗證） | 門口保安 | 第一道防線，檢查請求有沒有權限進來；沒有就回 `401` 或 `403`，後面的程式碼完全不會執行 | 在門口檢查訂位與服裝，沒有就請你離開 |
| 2 | Resource Filter（資源） | 帶位服務生與快取快遞 | 權限通過後最早執行的加工區，最常用來做快取：之前有人要過同樣的資料，就直接回傳庫存結果 | 你點的是已經做好、放在櫃檯的招待小菜，直接遞給你，不必驚動廚師 |
| 3 | Action Filter（動作） | 上菜前的試吃員 | 緊緊包住 Controller 的 Action：執行前檢查前端傳入的參數（表單驗證），執行後可替回傳資料多加東西 | 炒菜前先嚐有沒有太鹹，上菜後在盤邊擺一朵花 |
| 4 | Exception Filter（例外） | 危機處理公關 | 待命的警報器：Action 執行中發生重大錯誤時接手，把可怕的錯誤訊息包成前端看得懂的格式 | 廚房鍋子炸了，公關出面道歉並遞上抱歉啟事（回傳 `500` 錯誤 JSON），不讓客人看到混亂的廚房 |
| 5 | Result Filter（結果） | 打包外帶的包裝員 | 最後一道關卡：邏輯處理完、資料轉成 HTTP 回應之前，做最後的格式包裝或記錄 | 用紙盒打包、貼上貼紙，再遞到你手上 |

### 執行順序：V 字型

請求像走一個 V 字：往下一路過關，核心邏輯跑完後，Action、Result、Resource 三種 Filter 再依相反順序各加工一次；Exception Filter 只在出錯時登場。

```txt
前端請求 (Request)
   │
   ├──> 1. Authorization Filter (能進來嗎？)
   │       └──> 2. Resource Filter (有快取嗎？)
   │               └──> 3. Action Filter (參數檢查)
   │                       │
   │                       ❌ 這段丟出例外 ──> 4. Exception Filter (抓住錯誤)
   │                       │
   │                   [ 後端 Controller 核心邏輯執行 ]
   │                       │
   │               <─── 3. Action Filter (執行後加工)
   │       <─── 5. Result Filter (結果打包)
   └─── <─── 2. Resource Filter (存入快取)
   │
前端接收 (Response)
```

::: warning Exception Filter 不是什麼都抓
它只處理 Controller 建立、Model Binding、Action Filter 與 Action 丟出的例外。Authorization Filter、Resource Filter、Result Filter 或回應輸出階段的錯誤抓不到，要靠例外處理 Middleware。
:::

### 為什麼要用 Filter？

如果你是前端工程師，可以把它想成 Axios Interceptors（攔截器）或 Vue Router 的 Navigation Guards（路由守衛）。後端把這些功能拆成 Filter，就是不想在每一支 API 裡重複寫「檢查登入了沒」「記錄 Log」「捕捉錯誤」，抽離之後統一在管線處理，程式碼會乾淨很多。

- Authorization Filter 近似路由守衛：沒登入就攔下來。
- Action Filter 的「進」與「出」近似 Axios 的 request 與 response 攔截器。
- Exception Filter 近似全域的錯誤處理，統一把錯誤轉成固定格式。

### ABP 在這條管線上做了什麼

ABP 的許多橫切功能，就是靠這條管線與方法攔截器實作的，所以你寫的應用服務不必自己處理它們。具體的實作類別名稱以官方文件為準，這裡只列你會感受到的效果：

| 功能 | 你得到什麼 | 相關章節 |
| --- | --- | --- |
| 多租戶 | 在 Middleware 階段就解析出目前租戶，後面的查詢才會自動過濾 | interface 介面 |
| 輸入驗證 | 自動驗證輸入 DTO 的 `DataAnnotations`，不合格就拒絕請求 | DDD |
| 工作單元 (Unit of Work) | 一次請求內的資料庫操作一起提交，出現例外就整批回滾 | 簡介、DDD |
| 審計日誌 (Auditing) | 自動記錄誰在什麼時間做了什麼，包含發生的例外 | 簡介 |
| 例外處理 | 未處理的例外轉成統一格式的錯誤回應；`BusinessException` 會帶著錯誤碼與訊息回到前端 | DDD |

## interface 介面

這裡整理框架提供的介面。

### IMultiTenant（多租戶）

ABP Framework 用 `IMultiTenant` 讓實體「具備多租戶能力」，之後查詢會自動依目前租戶過濾，新增時會自動填入 `TenantId`。

::: warning 舊介面已不適用
`IMustHaveTenant` 與 `IMayHaveTenant` 屬於舊的 ASP.NET Boilerplate，ABP Framework 沒有這兩個介面。詳見 [官方多租戶文件](https://abp.io/docs/latest/framework/architecture/multi-tenancy)。
:::

### 多租戶是什麼

租戶 (Tenant) 是共用同一套軟體執行個體、但資料彼此隔離的一群使用者。SaaS 系統有兩個角色：

- **Host（宿主）**：擁有並管理這個 SaaS 系統的公司。
- **Tenant（租戶）**：付費使用服務的客戶。

資料庫架構有三種做法，ABP 都支援：單一資料庫（所有租戶共用）、每個租戶獨立資料庫、混合（部分租戶共用、部分獨立）。範本內建的租戶管理模組可以替個別租戶設定連線字串，所以能達成任何一種。

多租戶在框架層級預設關閉，但用範本建立的方案預設是開啟的。要手動開啟，設定 `AbpMultiTenancyOptions.IsEnabled = true`。

### IMultiTenant 的三個作用

實體實作 `IMultiTenant` 後，框架會替你做三件事：

1. **自動資料隔離**：ABP 內建資料過濾器 (Data Filter) 機制。查詢時會自動加上目前租戶的條件，所以 `_repository.GetListAsync()` 不必手動過濾 `TenantId`，租戶預設無法看到其他租戶的資料。
2. **自動填入 TenantId**：建立實體物件時，由實體基底類別的建構式，依目前租戶 (`CurrentTenant.Id`) 設定 `TenantId`，減少忘記填的風險。
3. **TenantId 可以是 null**：`IMultiTenant.TenantId` 的型別是 `Guid?`。為 null 表示這筆資料屬於 Host，不屬於任何租戶，適合 Host 與租戶都會用到的功能。例如 `IdentityUser`：Host 的使用者 `TenantId` 為 null，租戶的使用者則有各自的 `TenantId`。

### 和舊寫法的對照

| ASP.NET Boilerplate 的寫法 | ABP Framework 的對應 | 差異 |
| --- | --- | --- |
| `IMustHaveTenant`，`TenantId` 不可為 null | `IMultiTenant`，`TenantId` 為 `Guid?` | ABP Framework 沒有「強制非 null」的介面。若實體只屬於租戶、在 Host 端沒有意義，由你在建構式裡確保不設成 null |
| `IMayHaveTenant`，`TenantId` 可為 null | `IMultiTenant` | 同一個介面就涵蓋「屬於租戶」與「屬於 Host」兩種情況 |
| `Disable<IMustHaveTenant>()` | `Disable<IMultiTenant>()` | 停用過濾器的方式相同，只是介面名稱不同 |
| 型別為 `int` 或 `Guid` | 一律 `Guid?` | 租戶 Id 是 `Guid` |

### 定義實體

```cs
using System;
using Volo.Abp.Domain.Entities;
using Volo.Abp.MultiTenancy;

public class Product : AggregateRoot<Guid>, IMultiTenant
{
    // IMultiTenant 要求的屬性；private set 避免之後被誤改（等於把資料搬到別的租戶）
    public Guid? TenantId { get; private set; }

    public string Name { get; private set; }
    public decimal Price { get; private set; }

    protected Product() { }

    public Product(Guid id, string name, decimal price) : base(id)
    {
        Name = name;
        Price = price;
    }
}
```

### 查詢與新增

過濾與填入都是自動的：

```cs
public class ProductAppService : ApplicationService
{
    private readonly IRepository<Product, Guid> _productRepository;

    public ProductAppService(IRepository<Product, Guid> productRepository)
    {
        _productRepository = productRepository;
    }

    // 自動過濾：只會取得目前租戶的商品
    public async Task<List<ProductDto>> GetListAsync()
    {
        var products = await _productRepository.GetListAsync();
        return ObjectMapper.Map<List<Product>, List<ProductDto>>(products);
    }

    // 自動填入：new Product 時，TenantId 會取自 CurrentTenant
    public async Task CreateAsync(CreateProductDto input)
    {
        var product = new Product(GuidGenerator.Create(), input.Name, input.Price);
        await _productRepository.InsertAsync(product);
    }
}
```

### 暫時停用租戶過濾

後台管理員要做跨租戶統計、或背景工作要處理所有租戶資料時，用 `IDataFilter` 暫時關掉過濾器：

```cs
public class AdminAppService : ApplicationService
{
    private readonly IDataFilter _dataFilter;
    private readonly IRepository<Product, Guid> _productRepository;

    public AdminAppService(
        IDataFilter dataFilter,
        IRepository<Product, Guid> productRepository)
    {
        _dataFilter = dataFilter;
        _productRepository = productRepository;
    }

    public async Task<long> GetAllTenantsProductCountAsync()
    {
        using (_dataFilter.Disable<IMultiTenant>())
        {
            // 這個區塊內不套用租戶條件，會算出所有租戶的資料
            return await _productRepository.GetCountAsync();
        }
    }
}
```

### 切換到指定租戶或 Host

`ApplicationService`、`DomainService` 等基類已經預先注入 `CurrentTenant`。用 `Change` 暫時切換身分，離開 `using` 區塊後會自動還原：

```cs
using (CurrentTenant.Change(tenantId))   // 切到指定租戶
{
    var products = await _productRepository.GetListAsync();
}

using (CurrentTenant.Change(null))       // 傳入 null 代表切到 Host
{
    // ...
}
```

兩種做法的差別：`Disable<IMultiTenant>()` 是「完全不過濾」，一次看到所有租戶；`Change(...)` 是「換成另一個租戶的視角」，一次只看一個租戶。

### 系統怎麼知道「目前租戶」是誰？

框架在 ASP.NET Core 管線裡加入多租戶中介軟體 (Middleware)，每個 HTTP 請求進來時先解析租戶，後面的 `CurrentTenant` 才有值。預設會從目前登入使用者、查詢字串、路由、HTTP Header、Cookie 等來源找，參數名稱預設為 `__tenant`；也能設定成用網域區分（例如 `acme.mysite.com`）。這一步發生在「API 請求機制」的五大 Filter 之前。

### 重點整理

- 想讓實體做租戶隔離，就實作 `IMultiTenant`，不是 `IMustHaveTenant`。
- `TenantId` 為 `Guid?`；null 代表屬於 Host。
- 查詢條件與 `TenantId` 的填入都由框架處理，應用程式碼保持「不知道有多租戶」。
- 要跨租戶，用 `Disable<IMultiTenant>()`；要換視角，用 `CurrentTenant.Change(...)`。

## 自我檢測與下一步

先自己回答，再對照右欄。答不出來的題目，回頭看對應章節。

| # | 題目 | 參考答案 | 章節 |
| --- | --- | --- | --- |
| 1 | ABP 範本的四個層是什麼？相依方向為何？ | 領域、應用、基礎設施、表現。表現層依賴應用層，應用層依賴領域層；基礎設施層實作領域層定義的介面，領域層不依賴任何外層 | 專案分層、DDD |
| 2 | `Application.Contracts` 為什麼要獨立成一個專案？ | 只放應用服務介面與 DTO，讓用戶端與表現層只引用輕量契約，不必依賴應用層實作 | 專案分層 |
| 3 | 業務邏輯優先放哪裡？絕對不能放哪裡？ | 優先放實體／聚合根，跨聚合才放領域服務；絕不放應用服務或 UI 層 | DDD |
| 4 | 實體和數值物件差在哪？ | 實體有唯一 Id，屬性改變仍是同一個；數值物件沒有 Id，只由屬性值定義、不可變 | DDD |
| 5 | 為什麼聚合之間只存 Id？ | 保持聚合邊界清楚，避免一次載入一大串關聯物件，也讓聚合彼此獨立、容易演進 | DDD |
| 6 | 哪種物件才能擁有 Repository？ | 只有聚合根 | DDD |
| 7 | 業務驗證和輸入驗證各放哪？ | 業務驗證放領域層，拋 `BusinessException`；輸入格式與必填放 DTO | DDD |
| 8 | 建完方案後，為什麼要先跑 `DbMigrator`？ | 它負責執行遷移、建立資料表並寫入種子資料；沒有它，Host 啟動時沒有資料表可用 | 安裝 |
| 9 | 五大 Filter 依序是哪些？ | Authorization、Resource、Action、Exception、Result；其中 Exception 是出錯時才介入 | API 請求機制 |
| 10 | `IMultiTenant.TenantId` 為什麼是 `Guid?`？ | null 代表資料屬於 Host，讓 Host 與租戶都會用到的功能可以共用同一個實體 | interface 介面 |
| 11 | `Disable<IMultiTenant>()` 和 `CurrentTenant.Change(...)` 有什麼不同？ | 前者完全不過濾，一次看到所有租戶；後者換成指定租戶（或 Host）的視角 | interface 介面 |

### 下一步學習建議

1. **動手做一遍**：用「安裝」的指令建一個方案，把 DDD 章節的 `Book` 範例實際寫進去，跑一次 `DbMigrator`，再用 Swagger 呼叫 API。實作一次會比再讀三遍筆記有效。
2. **對照結構看**：打開自己建出來的方案，逐一對照「專案分層」的專案表，確認每個專案裡真的是那些東西。
3. **延伸主題**：下面這些主題和本頁銜接最緊，建議依序補上：
   - 依賴注入 (DI) 與 ABP 的慣例式註冊
   - 授權與權限系統（`[Authorize]`、Permission）
   - 資料過濾 `IDataFilter` 與軟刪除
   - 領域事件與工作單元 (Unit of Work)
   - 物件映射 `ObjectMapper` 與 DTO 設計
   - 審計日誌 (Auditing)
