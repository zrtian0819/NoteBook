# C# 非同步與進階語法

- [C# 非同步程式設計（官方文件）](https://learn.microsoft.com/zh-tw/dotnet/csharp/asynchronous-programming/)

## 非同步程式設計 (async / await)

### 基本觀念

非同步程式設計讓程式在等待 I/O（網路、檔案、資料庫）時不卡住執行緒。

**用餐廳來比喻**：同步就像服務生點完餐後「站在廚房門口等菜」，這段時間哪裡都不能去；非同步則是點完餐就先去服務其他桌，餐點好了再回來送。服務生（執行緒）並沒有變多，只是不再把時間浪費在「等待」上。

::: info 重要觀念：async 不等於多執行緒
等待網路、檔案、資料庫回應時，根本沒有任何執行緒在「做事」（是網卡與作業系統在處理），非同步的價值是在這段空檔把執行緒還回去給別人用。這在網站（ASP.NET Core）特別重要：執行緒被釋放，伺服器才能同時服務更多請求。
:::

`async` 與 `await` 各自負責什麼：

| 關鍵字 | 作用 |
| --- | --- |
| `async` | 標記這個方法「裡面可以使用 `await`」，編譯器會把方法改寫成狀態機。它本身不會讓方法變成非同步，也不會開新執行緒 |
| `await` | 「等這個工作完成並取出結果；等待期間先把執行緒還回去，完成後再從這裡繼續往下執行」 |

```cs
public async Task<string> GetHtmlAsync(string url)
{
    using var client = new HttpClient();
    string html = await client.GetStringAsync(url);   // 等待時釋放執行緒
    return html;
}

// 呼叫端
string result = await GetHtmlAsync("https://example.com");
```

逐步看 `GetHtmlAsync` 發生了什麼事：

1. 呼叫 `GetHtmlAsync`，方法開始「同步」執行，一直到遇到第一個 `await` 為止。
2. `client.GetStringAsync(url)` 送出網路請求，並**立刻**回傳一個「尚未完成」的 `Task<string>`。
3. `await` 發現這個 Task 還沒完成，就把「後半段程式」登記成延續 (continuation)，然後**方法直接回到呼叫端**，執行緒被釋放。
4. 網路回應抵達、Task 完成，延續被排程執行：`html` 取得結果，繼續執行 `return html;`。
5. 呼叫端的 `await` 拿到最終的字串。

```txt
執行緒：  ──[呼叫 GetHtmlAsync]──┐                          ┌──[繼續：return html]──
                                │ 釋放，可以去處理別的工作  │
網路：                          └──────── 等待回應 ─────────┘
```

**「一路 async 到底」**：只要呼叫了非同步方法並使用 `await`，呼叫它的方法也必須是 `async`，再往上一層也是，最後一直到程式進入點（`async Task Main` 或頂層陳述式）。這是非同步程式的「傳染性」，也是正確的用法，不要中途用 `.Result` 或 `.Wait()` 強制轉回同步（原因見 [地雷詳解](#地雷詳解)）。

::: warning HttpClient 應該重複使用
上面範例每次呼叫都 `new HttpClient()`，只是為了讓範例自成一體。實務上 `HttpClient` 應該**重複使用**（宣告成 `static readonly` 欄位，或透過依賴注入的 `IHttpClientFactory`），每次都建立新的會耗盡系統的連線埠 (socket exhaustion)。
:::

### 回傳型別

`Task` 可以想成一張「取餐單」：它代表一件正在進行（或已經完成）的工作，之後可以憑它取得結果或錯誤。非同步方法的回傳型別，就是在決定這張取餐單上「有沒有結果可以領」。

| 回傳型別 | 用途 |
| --- | --- |
| `Task` | 非同步、無回傳值 |
| `Task<T>` | 非同步、回傳 `T` |
| `ValueTask<T>` | 常同步完成的熱路徑，減少配置 |
| `void` | 只用在事件處理常式，其他情況避免 |

幾個容易混淆的重點：

```cs
// Task：沒有回傳值（像 void 的非同步版本）
public async Task SaveAsync()
{
    await Task.Delay(100);
}

// Task<int>：有回傳值。注意 return 後面寫的是 int，不是 Task<int>，編譯器會自動包裝
public async Task<int> CountAsync()
{
    await Task.Delay(100);
    return 42;
}

// 結果其實已經有了（例如快取），不需要 async，直接回傳「已完成的 Task」
public Task<int> GetCachedAsync() => Task.FromResult(42);
public Task DoNothingAsync() => Task.CompletedTask;
```

**Task 的狀態**：`Task` 物件會記錄工作目前的進度，可以用屬性查詢：

| 狀態 | 屬性 | 意義 |
| --- | --- | --- |
| 執行中 | `IsCompleted == false` | 尚未完成 |
| 成功完成 | `IsCompletedSuccessfully` | 正常結束 |
| 失敗 | `IsFaulted` | 發生未處理的例外 |
| 已取消 | `IsCanceled` | 被取消 |

**為什麼用 `Task` 而不是 `void`？** 因為 `void` 沒有「取餐單」：呼叫端無法等待它完成，也無法接到它拋出的例外。唯一的例外是事件處理常式（事件的簽章規定回傳 `void`）。

**`ValueTask<T>` 的使用守則**：它是一個結構，目的是在「經常同步完成」的情況下省下建立 `Task` 物件的記憶體配置。但它的限制比 `Task` 多，**預設請先用 `Task`**，只有量測後確認是效能熱點才改用：

```cs
private int? _cache;

public ValueTask<int> GetValueAsync()
{
    if (_cache is int v)
        return new ValueTask<int>(v);              // 同步完成：不需要配置 Task 物件

    return new ValueTask<int>(LoadAsync());        // 需要真的非同步時，才包裝一個 Task
}

private async Task<int> LoadAsync()
{
    await Task.Delay(100);
    _cache = 42;
    return 42;
}
```

| `ValueTask` 的限制 | 說明 |
| --- | --- |
| 只能 `await` 一次 | 不可重複 `await` 同一個 `ValueTask` |
| 不可同時被多處等待 | 需要多處使用時，先呼叫 `.AsTask()` 轉成 `Task` |
| 未完成時不可用 `.Result` | 行為未定義 |

### 同時執行多個任務

**先釐清一個關鍵觀念**：呼叫非同步方法的那一刻，工作就已經「開始執行」了；`await` 只是「等待它完成並取出結果」。因此要平行，就要**先全部啟動，再一起等**。如果每一個都是「啟動後立刻 `await`」，就會變成一個做完才做下一個（循序）。

```cs
// 循序執行：總時間 = t1 + t2
var a = await GetAsync("url1");
var b = await GetAsync("url2");

// 平行執行：總時間 = max(t1, t2)
var t1 = GetAsync("url1");
var t2 = GetAsync("url2");
string[] results = await Task.WhenAll(t1, t2);

// 其中一個完成就繼續
var first = await Task.WhenAny(t1, t2);

await Task.Delay(1000);    // 非阻塞的等待（不要用 Thread.Sleep）
```

```txt
循序：  |---- t1 (2 秒) ----|---- t2 (3 秒) ----|              總共 5 秒
平行：  |---- t1 (2 秒) ----|
        |-------- t2 (3 秒) --------|                         總共 3 秒
```

（上面的 `GetAsync` 是示意用的非同步方法。）

**搭配 LINQ，一次啟動一整批：**

```cs
var urls = new[] { "url1", "url2", "url3" };

// Select 會為每個網址呼叫一次 GetAsync，回傳 3 個 Task；WhenAll 等全部完成後，依「原本的順序」給出結果
string[] pages = await Task.WhenAll(urls.Select(u => GetAsync(u)));
```

::: warning LINQ 的延遲執行
LINQ 的 `Select` 是延遲執行的，每次被走訪就會重新呼叫一次 `GetAsync`。如果要把這批 Task 存起來、之後走訪多次，請先 `.ToList()` 固定下來，否則會重複啟動工作。
:::

**`Task.WhenAll` 的例外處理**：只要有任何一個任務失敗，`await` 只會重新拋出「第一個」例外；想看到全部失敗原因，要從 `WhenAll` 回傳的 Task 取出：

```cs
var all = Task.WhenAll(t1, t2);
try
{
    await all;
}
catch
{
    // await 只會拋出第一個例外；完整清單放在 all.Exception 裡
    foreach (var ex in all.Exception!.InnerExceptions)
        Console.WriteLine(ex.Message);
}
```

**`Task.WhenAny` 回傳的是「第一個完成的 Task」，不是結果**，要再 `await` 一次才拿得到值：

```cs
var winner = await Task.WhenAny(t1, t2);   // winner 是 Task<string>
string html = await winner;                // 再 await 一次取出結果（失敗的話例外在這裡拋出）
```

**逾時處理**：.NET 6 之後可以用 `WaitAsync` 設定最長等待時間：

```cs
try
{
    var html = await GetAsync("url1").WaitAsync(TimeSpan.FromSeconds(3));
}
catch (TimeoutException)
{
    Console.WriteLine("逾時");
}
```

注意：`WaitAsync` 逾時只是「呼叫端不再等了」，底層的工作仍然在背景繼續執行。想真正中止它，要搭配下面的 `CancellationToken`。

**`Task.Delay` 與 `Thread.Sleep` 的差別**：`Thread.Sleep` 會讓執行緒睡著、什麼事都不能做（阻塞）；`Task.Delay` 只是回傳一個「幾秒後完成」的 Task，等待期間執行緒可以去做別的事。非同步程式中一律用 `Task.Delay`。

### CPU 密集工作：Task.Run

```cs
int result = await Task.Run(() => HeavyCompute());   // 丟到執行緒集區執行
```

什麼時候該用 `Task.Run`？先分清楚兩種「慢」：

| | I/O 密集 (I/O-bound) | CPU 密集 (CPU-bound) |
| --- | --- | --- |
| 慢在哪裡 | 等待外部資源回應 | 處理器在忙著運算 |
| 例子 | HTTP 請求、讀寫檔案、資料庫查詢 | 影像處理、壓縮、加密、大量計算 |
| 等待期間 | 沒有任何執行緒被佔用 | 一定有執行緒在忙 |
| 解法 | `async` / `await` | `Task.Run`、`Parallel` |

`Task.Run` 的作用是「把這段工作丟給執行緒集區 (ThreadPool) 的另一個執行緒去算」。在桌面或手機 App 中，這可以避免計算卡住畫面（UI 執行緒）。

```cs
// ❌ 假非同步：只是把「阻塞」搬到另一個執行緒，並沒有省下執行緒
await Task.Run(() => File.ReadAllText(path));

// ✅ I/O 工作請直接使用真正的非同步 API
await File.ReadAllTextAsync(path);
```

::: warning 在網站中不要濫用 Task.Run
在 ASP.NET Core 網站中，用 `Task.Run` 包住計算並不會讓請求變快，只是換一個執行緒做同樣的事，還多了切換成本。`Task.Run` 主要用在「不想卡住 UI 執行緒」的場合。
:::

### 取消 CancellationToken

.NET 的取消是「**合作式 (Cooperative)**」的：沒有人能強制中止一個正在執行的工作，只能「發出取消的請求」，由工作本身定期檢查並主動結束。兩個角色分工如下：

| 角色 | 比喻 | 負責什麼 |
| --- | --- | --- |
| `CancellationTokenSource` | 遙控器 | 持有者呼叫 `Cancel()` 或 `CancelAfter()` 發出取消訊號 |
| `CancellationToken` | 接收器 | 傳給被呼叫的方法，由它檢查「有沒有收到取消訊號」 |

```cs
public async Task WorkAsync(CancellationToken ct = default)
{
    for (int i = 0; i < 10; i++)
    {
        ct.ThrowIfCancellationRequested();
        await Task.Delay(500, ct);
    }
}

var cts = new CancellationTokenSource();
cts.CancelAfter(TimeSpan.FromSeconds(2));

try
{
    await WorkAsync(cts.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("已取消");
}
```

逐步說明上面的範例：

- `ct.ThrowIfCancellationRequested()`：在自己的迴圈中**手動檢查**，收到取消訊號就拋出 `OperationCanceledException`。
- `Task.Delay(500, ct)`：.NET 內建的非同步 API（`HttpClient`、`File.ReadAllTextAsync`、EF Core 的 `ToListAsync` 等）都接受 `CancellationToken`，傳進去就會自動響應取消。
- `cts.CancelAfter(...)`：設定「多久之後自動取消」，同時是實作逾時的標準做法。
- 被取消時拋出的是 `OperationCanceledException`（`TaskCanceledException` 是它的子類別），所以只要 `catch (OperationCanceledException)` 就能涵蓋。**取消是預期中的流程，不是錯誤**，不要把它當成錯誤寫進錯誤記錄。

實務上的幾個慣例：

```cs
// 1. 有 await 的公開方法，最後加上 CancellationToken ct = default 參數，並一路往下傳
public async Task<List<User>> GetUsersAsync(CancellationToken ct = default)
    => await _db.Users.ToListAsync(ct);

// 2. CancellationTokenSource 要釋放，建議用 using
using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));

// 3. 想同時支援「使用者取消」與「逾時」，用 Linked Token 合併兩個來源
using var linked = CancellationTokenSource.CreateLinkedTokenSource(userToken);
linked.CancelAfter(TimeSpan.FromSeconds(5));
await WorkAsync(linked.Token);

// 4. ASP.NET Core：宣告 CancellationToken 參數，使用者關閉瀏覽器時會自動被取消
app.MapGet("/users", async (AppDbContext db, CancellationToken ct) =>
    await db.Users.ToListAsync(ct));
```

### 非同步串流 IAsyncEnumerable

如果一個方法要回傳「很多筆資料」，有兩種做法，差別就像「下載完整部影片再看」與「邊下載邊看」：

| | `Task<List<T>>` | `IAsyncEnumerable<T>` |
| --- | --- | --- |
| 回傳時機 | 全部資料都準備好才一次回傳 | 每準備好一筆就先交給呼叫端 |
| 記憶體 | 必須同時把全部資料放進記憶體 | 一次只需要處理一筆 |
| 第一筆資料的等待時間 | 要等到全部完成 | 很快 |
| 適用情境 | 資料量小、需要整批處理 | 資料量大、分頁 API、資料庫大量讀取、即時推送 |

```cs
static async IAsyncEnumerable<int> ProduceAsync()
{
    for (int i = 0; i < 3; i++)
    {
        await Task.Delay(100);
        yield return i;
    }
}

await foreach (var n in ProduceAsync())
{
    Console.WriteLine(n);
}
```

**讓非同步串流支援取消**：在參數加上 `[EnumeratorCancellation]`，呼叫端就可以用 `WithCancellation` 傳入 token：

```cs
static async IAsyncEnumerable<int> ProduceAsync(
    [EnumeratorCancellation] CancellationToken ct = default)
{
    for (int i = 0; i < 3; i++)
    {
        await Task.Delay(100, ct);
        yield return i;
    }
}

using var cts = new CancellationTokenSource(250);     // 250 毫秒後取消
try
{
    await foreach (var n in ProduceAsync().WithCancellation(cts.Token))
        Console.WriteLine(n);                          // 只會印出 0、1，第三筆之前就被取消了
}
catch (OperationCanceledException)
{
    Console.WriteLine("已取消");
}
```

（`[EnumeratorCancellation]` 需要 `using System.Runtime.CompilerServices;`。）

### 常見地雷

下表是「症狀 → 建議」的速查，每一項的原因與正確寫法，整理在下方的 [地雷詳解](#地雷詳解)。

| 問題 | 建議 |
| --- | --- |
| 使用 `.Result` / `.Wait()` 阻塞等待 | 容易死鎖，改用 `await`，一路 `async` 到底 |
| `async void` | 例外無法被捕捉，改回傳 `Task` |
| 忘了 `await` | 任務在背景執行、例外被吞掉 |
| 在迴圈中逐筆 `await` 可平行的工作 | 改用 `Task.WhenAll` |
| 非同步方法命名 | 統一加上 `Async` 結尾 |

::: tip 等待與計算是兩回事
`async/await` 解決的是「等待」問題，不是「計算」問題；純計算要加速請用 `Parallel.ForEach` 等平行處理，`Task.Run` 則用來避免計算卡住 UI。
:::

### 地雷詳解

#### 1. 為什麼 .Result / .Wait() 會死鎖？

在有 `SynchronizationContext` 的環境（桌面 UI 程式、舊版 ASP.NET）中，`await` 完成之後，預設會「回到原本的 UI 執行緒」繼續執行後半段。但如果 UI 執行緒正被 `.Result` 卡住、在等 Task 完成，雙方就變成互相等待：

```txt
UI 執行緒：  呼叫 .Result ──▶ 卡住，等 Task 完成 ─────────────▶ （永遠等不到）
                                                     ▲
Task：       網路回應完成 ──▶ 想回到 UI 執行緒執行後半段 ──┘   （UI 執行緒被占住，進不去）
```

```cs
// ❌ UI 執行緒卡在 .Result，而 GetHtmlAsync 完成後又需要 UI 執行緒 → 死鎖
private void Button_Click(object sender, EventArgs e)
{
    string html = GetHtmlAsync("https://example.com").Result;
}

// ✅ 一路 async 到底（事件處理常式是 async void 唯一合理的場合）
private async void Button_Click(object sender, EventArgs e)
{
    string html = await GetHtmlAsync("https://example.com");
}
```

ASP.NET Core 沒有 `SynchronizationContext`，通常不會死鎖，但阻塞等待仍然會「占住一個執行緒」。當同時有大量請求時，執行緒集區被耗盡 (thread pool starvation)，整個網站就會變慢甚至卡死。

#### 2. async void 的例外為什麼抓不到？

```cs
static async void Bad()
{
    await Task.Delay(10);
    throw new Exception("boom");
}

try
{
    Bad();                       // 呼叫端拿不到 Task，無從等待
}
catch (Exception)
{
    // ❌ 永遠抓不到：例外是在 await 之後才拋出，此時 try 區塊早就結束了
}
// 這個例外會被丟到執行緒集區或 UI 執行緒，通常導致整個程式崩潰
```

改成回傳 `Task`，呼叫端 `await` 之後，就能用一般的 `try/catch` 捕捉。

#### 3. 忘了 await

```cs
async Task DemoAsync()
{
    SaveAsync();                          // ⚠️ 忘了 await（編譯器警告 CS4014）
    Console.WriteLine("存檔完成？");        // 此時可能根本還沒存完；若 SaveAsync 失敗，也不會有人知道

    await SaveAsync();                    // ✅ 正確
    _ = SaveAsync();                      // 若「刻意」不等待（fire-and-forget），用 _ = 明確表示是故意的
}
```

#### 4. 在迴圈中逐筆 await 本來可以平行的工作

```cs
// ❌ 循序：10 個請求 × 每個 1 秒 = 10 秒
var results = new List<string>();
foreach (var u in urls)
    results.Add(await GetAsync(u));

// ✅ 平行：總時間約等於最慢的那一個
string[] results2 = await Task.WhenAll(urls.Select(GetAsync));
```

只有在「下一筆需要上一筆的結果」或「需要限制速率」時，才需要循序執行。

## async / await 進階篇

::: info 閱讀前提
以下內容假設你已經理解基礎的 `async` / `await`。重點是理解「編譯器做了什麼」「await 之後在哪個執行緒」，以及實務上最常遇到的併發控制、逾時與例外處理。
:::

### 進階 1：await 背後的狀態機

編譯器會把每一個 `async` 方法改寫成一個「狀態機」物件：它記錄「目前執行到第幾個 `await`」以及所有區域變數。每次 `await` 的 Task 完成時，就呼叫一次狀態機的 `MoveNext()`，從上次停下來的地方繼續。

```cs
// 你寫的
async Task<int> CalcAsync()
{
    Console.WriteLine("A");
    await Task.Delay(100);
    Console.WriteLine("B");
    return 42;
}

// 編譯器概念上改寫成（極度簡化的示意）
Task<int> CalcAsync()
{
    var sm = new CalcStateMachine();   // 儲存「執行到哪一步」與區域變數
    sm.MoveNext();                     // 第一次呼叫：一路執行到第一個 await，印出 A
    return sm.Task;                    // Task 還沒完成，先把它還給呼叫端
}
// Task.Delay 完成後，會再呼叫 sm.MoveNext()：從上次的位置繼續，印出 B，並設定結果 42
```

這解釋了兩個常見現象：

| 現象 | 原因 |
| --- | --- |
| 第一個 `await` 之前的程式碼是「同步」執行的 | 狀態機的第一次 `MoveNext()` 就在呼叫端的執行緒上執行 |
| `await` 前後可能在不同的執行緒 | 延續 (continuation) 由完成工作的執行緒或執行緒集區執行，不能假設前後是同一個執行緒 |

### 進階 2：ConfigureAwait(false)

預設情況下，`await` 會捕捉目前的 `SynchronizationContext`，完成後再回到那個環境繼續。`ConfigureAwait(false)` 的意思是「我不在乎回到哪裡，任何執行緒都可以繼續」。

```cs
public async Task<string> LoadAsync(string path)      // 通用程式庫
{
    var text = await File.ReadAllTextAsync(path).ConfigureAwait(false);
    return text.ToUpper();                            // 這裡可能在任意執行緒
}
```

| 環境 | 建議 |
| --- | --- |
| 通用程式庫（NuGet 套件、共用類別庫） | 加上 `ConfigureAwait(false)`，避免呼叫端用 `.Result` 時死鎖，也省去切換成本 |
| 桌面 UI 程式的事件處理與畫面邏輯 | **不要加**，因為之後需要回到 UI 執行緒更新畫面 |
| ASP.NET Core 應用程式 | 沒有 `SynchronizationContext`，加不加都一樣，通常不用特地加 |

::: warning 注意
使用 `ConfigureAwait(false)` 之後，同一個方法後面的程式碼不能再直接操作 UI 控制項，因為已經不保證在 UI 執行緒上了。
:::

### 進階 3：非同步中的例外處理

`await` 讓例外處理跟同步程式幾乎一樣：用 `try/catch` 包住 `await` 就能捕捉。

```cs
try
{
    await WorkAsync(ct);
}
catch (OperationCanceledException) when (ct.IsCancellationRequested)
{
    Console.WriteLine("使用者取消了，這是正常流程");     // 取消不是錯誤
}
catch (HttpRequestException ex)
{
    Console.WriteLine($"網路錯誤：{ex.Message}");
}
finally
{
    await CleanupAsync();                                // C# 允許在 catch / finally 中使用 await
}
```

| 情況 | 行為 |
| --- | --- |
| 沒有被 `await` 的 Task 失敗 | 例外不會立即出現，也不會被看見 |
| `await` 一個失敗的 Task | 重新拋出原本的例外 |
| `.Wait()` / `.Result` 一個失敗的 Task | 例外會被包成 `AggregateException`，要看 `InnerException` |
| `Task.WhenAll` 有多個失敗 | `await` 只拋出第一個，完整清單在 `Task.Exception.InnerExceptions` |

### 進階 4：控制並行數量

`Task.WhenAll` 會「一次全部啟動」。如果有 1000 個請求，同時送出可能會壓垮對方的伺服器、耗盡連線，或觸發限流。需要限制同時執行的數量時：

```cs
// 方法 1：SemaphoreSlim 當作「閘門」，最多允許 5 個同時通過
var gate = new SemaphoreSlim(5);

var tasks = urls.Select(async u =>
{
    await gate.WaitAsync();                  // 超過 5 個時，在這裡非同步地排隊
    try
    {
        return await GetAsync(u);
    }
    finally
    {
        gate.Release();                      // 一定要在 finally 釋放，否則會永遠卡住
    }
});
string[] results = await Task.WhenAll(tasks);

// 方法 2：.NET 6 以後的 Parallel.ForEachAsync，更簡潔
await Parallel.ForEachAsync(
    urls,
    new ParallelOptions { MaxDegreeOfParallelism = 5 },
    async (u, ct) =>
    {
        var html = await GetAsync(u);
        Console.WriteLine($"{u}: {html.Length}");
    });
```

**非同步的鎖**：`lock` 區塊裡面**不能使用 `await`**（編譯錯誤），需要保護非同步工作時，改用 `SemaphoreSlim(1, 1)`：

```cs
private readonly SemaphoreSlim _lock = new(1, 1);

public async Task UpdateAsync()
{
    await _lock.WaitAsync();
    try
    {
        await SaveAsync();                   // 同一時間只有一個呼叫者能進到這裡
    }
    finally
    {
        _lock.Release();
    }
}
```

### 進階 5：逾時與進度回報

**逾時 + 使用者取消，兩者任一發生就中止：**

```cs
private static readonly HttpClient Http = new();

public async Task<string> GetWithTimeoutAsync(string url, CancellationToken userCt)
{
    using var cts = CancellationTokenSource.CreateLinkedTokenSource(userCt);
    cts.CancelAfter(TimeSpan.FromSeconds(5));          // 5 秒逾時
    return await Http.GetStringAsync(url, cts.Token);  // 使用者取消或逾時，哪個先發生就中止
}
```

**進度回報**：用 `IProgress<T>` 讓非同步工作「回報進度」，而不需要讓工作本身知道 UI 的存在。

```cs
var progress = new Progress<int>(p => Console.WriteLine($"進度 {p}%"));
await DownloadAsync(progress);

static async Task DownloadAsync(IProgress<int> progress)
{
    for (int i = 1; i <= 5; i++)
    {
        await Task.Delay(200);
        progress.Report(i * 20);
    }
}
```

`Progress<T>` 會在建立時捕捉 `SynchronizationContext`，所以在 UI 程式中建立它，回呼就會自動回到 UI 執行緒，可以安全地更新進度條。

### 進階 6：Task 的使用技巧

**1. 只是「轉手」時，不需要 `async` / `await`**：少一個狀態機，效能更好。

```cs
// ✅ 只是把 Task 轉交給呼叫端，不需要 async / await
public Task<string> GetAsync(string url) => Http.GetStringAsync(url);

// ⚠️ 若方法內有 using、try/catch 或多個 await，就必須保留 async / await
public async Task<string> GetSafeAsync(string url)
{
    using var client = new HttpClient();
    return await client.GetStringAsync(url);     // 若這裡省略 await，using 結束時 client 被釋放，請求還沒完成！
}
```

**2. `Task.WhenEach`（.NET 9）：依「完成的順序」處理**，不用等全部完成，也不用在意啟動順序：

```cs
var tasks = urls.Select(GetAsync).ToList();

await foreach (var t in Task.WhenEach(tasks))
    Console.WriteLine((await t).Length);          // 誰先完成就先處理誰
```

**3. 程式進入點也可以是 `async`**：

```cs
// 傳統寫法
static async Task Main(string[] args)
{
    await RunAsync();
}

// 最上層陳述式 (Top-level statements)：整個檔案本身就是 async 環境，可直接使用 await
await RunAsync();
```

### 進階 7：與 EF Core 的搭配

EF Core 對每一個「立即執行」的 LINQ 結尾方法，都提供了對應的非同步版本（需要 `using Microsoft.EntityFrameworkCore;`）：

| 同步版本 | 非同步版本 |
| --- | --- |
| `ToList()` | `ToListAsync()` |
| `FirstOrDefault()` | `FirstOrDefaultAsync()` |
| `Any()` | `AnyAsync()` |
| `Count()` | `CountAsync()` |
| `SaveChanges()` | `SaveChangesAsync()` |

::: danger DbContext 不是執行緒安全的
不能用同一個 `DbContext` 同時執行多個查詢。以下寫法會拋出例外：`await Task.WhenAll(db.Users.ToListAsync(), db.Orders.ToListAsync());`。需要平行查詢時，請為每個查詢建立各自的 `DbContext`，或改成循序 `await`。
:::

### 進階 8：綜合練習

建議先自己思考與撰寫，再展開對照解答。

::: details 練習 1：把下面的循序程式改成平行，並說明耗時的差異
```cs
static async Task<int> FetchAsync(int id)
{
    await Task.Delay(1000);
    return id;
}

var a = await FetchAsync(1);
var b = await FetchAsync(2);
var c = await FetchAsync(3);
```

**答案：**

```cs
int[] results = await Task.WhenAll(FetchAsync(1), FetchAsync(2), FetchAsync(3));
```

原本是循序執行，總共約 3 秒；改成先啟動三個 Task 再一起等待，總共約 1 秒。
:::

::: details 練習 2：預測輸出順序，並說明原因
```cs
static async Task Main()
{
    Console.WriteLine("1");
    var t = DoAsync();
    Console.WriteLine("2");
    await t;
    Console.WriteLine("4");
}

static async Task DoAsync()
{
    Console.WriteLine("A");
    await Task.Delay(100);
    Console.WriteLine("3");
}
```

**答案：** 依序輸出 `1`、`A`、`2`、`3`、`4`。

`DoAsync()` 在遇到第一個 `await` 之前是「同步」執行的，所以 `A` 會在方法還給呼叫端之前就印出來；遇到 `await Task.Delay` 後，控制權回到 `Main`，所以接著印 `2`；等 100 毫秒過後才印 `3`；最後 `Main` 的 `await t` 完成，印出 `4`。
:::

::: details 練習 3：撰寫 RetryAsync，失敗時等待一段時間後重試，最多嘗試指定次數
```cs
static async Task<T> RetryAsync<T>(Func<Task<T>> action, int times, TimeSpan delay)
{
    for (int i = 1; ; i++)
    {
        try
        {
            return await action();
        }
        catch when (i < times)                // 還有機會：吞掉例外，等待後重試
        {
            await Task.Delay(delay);
        }
        // 最後一次仍失敗時，when 條件不成立，例外會正常往外拋
    }
}

var data = await RetryAsync(() => GetAsync("url1"), times: 3, delay: TimeSpan.FromSeconds(1));
```

這是 LINQ 與 Lambda 學到的「把行為當成參數」，搭配非同步的實際應用。
:::

::: details 練習 4：下載 10 個網址，但同一時間最多只能有 3 個請求
```cs
var urls = Enumerable.Range(1, 10).Select(i => $"url{i}").ToList();
var gate = new SemaphoreSlim(3);

var tasks = urls.Select(async u =>
{
    await gate.WaitAsync();
    try
    {
        return await GetAsync(u);
    }
    finally
    {
        gate.Release();
    }
});

string[] results = await Task.WhenAll(tasks);
```

也可以改用 `Parallel.ForEachAsync` 並設定 `MaxDegreeOfParallelism = 3`。
:::

### 速查：我想做 X，該用哪個？

| 我想要… | 使用 |
| --- | --- |
| 等待網路、檔案、資料庫 | `await` 對應的 `XxxAsync` 方法 |
| 讓幾個工作同時進行並等全部完成 | 先啟動全部，再 `await Task.WhenAll(...)` |
| 誰先完成就先處理 | `Task.WhenAny`，或 .NET 9 的 `Task.WhenEach` |
| 限制同時執行的數量 | `SemaphoreSlim` 或 `Parallel.ForEachAsync` |
| 等待一段時間 | `await Task.Delay(...)`（不要用 `Thread.Sleep`） |
| 執行 CPU 密集的計算（不想卡住 UI） | `Task.Run` |
| 設定逾時或讓使用者可以取消 | `CancellationTokenSource`、`CancellationToken` |
| 一筆一筆、邊產生邊處理大量資料 | `IAsyncEnumerable<T>`、`await foreach` |
| 在非同步程式中保護共用資源 | `SemaphoreSlim(1, 1)`（`lock` 內不能 `await`） |
| 回報進度 | `IProgress<T>` / `Progress<T>` |
| 已經有結果，不需要真的非同步 | `Task.FromResult` / `Task.CompletedTask` |

## 例外處理與資源管理

### try / catch / finally

```cs
try
{
    int n = int.Parse(input);
    int r = 100 / n;
}
catch (FormatException ex)
{
    Console.WriteLine($"格式錯誤：{ex.Message}");
}
catch (DivideByZeroException)
{
    Console.WriteLine("不能除以 0");
}
catch (Exception ex) when (ex is ArgumentException or InvalidOperationException)
{
    // 例外篩選器 when
}
catch (Exception ex)
{
    Console.WriteLine(ex);   // 最後才抓最廣泛的 Exception
}
finally
{
    Console.WriteLine("不管有沒有例外都會執行");
}
```

::: danger catch 的順序
catch 的順序要「具體 → 廣泛」，把 `Exception` 放前面會編譯錯誤。
:::

### throw 的正確用法

```cs
try
{
    Process();
}
catch (Exception ex)
{
    Log(ex);
    throw;           // ✅ 保留原本的 Stack Trace
    // throw ex;     // ❌ 會重置 Stack Trace，不要這樣寫
}

// 丟出例外
if (age < 0) throw new ArgumentOutOfRangeException(nameof(age), "年齡不可為負");

// 包裝例外，保留原始原因（寫在 catch (Exception ex) 區塊中）
throw new InvalidOperationException("訂單處理失敗", ex);
```

### 常見例外型別

| 例外 | 情境 |
| --- | --- |
| `ArgumentNullException` | 參數為 null |
| `ArgumentException` / `ArgumentOutOfRangeException` | 參數不合法 / 超出範圍 |
| `InvalidOperationException` | 目前狀態不允許此操作 |
| `NullReferenceException` | 存取 null 的成員 |
| `IndexOutOfRangeException` | 陣列索引超界 |
| `KeyNotFoundException` | Dictionary 找不到 Key |
| `FormatException` | 字串格式錯誤 |
| `InvalidCastException` | 強制轉型失敗 |
| `FileNotFoundException` / `IOException` | 檔案不存在 / I/O 錯誤 |
| `NotImplementedException` | 尚未實作的方法 |

### 參數驗證的簡潔寫法

```cs
public void SetName(string name)
{
    ArgumentNullException.ThrowIfNull(name);                // .NET 6+
    ArgumentException.ThrowIfNullOrEmpty(name);             // .NET 7+
    Name = name;
}
```

### 自訂例外

```cs
public class BusinessException : Exception
{
    public int Code { get; }

    public BusinessException(string message, int code = 0) : base(message)
    {
        Code = code;
    }

    public BusinessException(string message, Exception inner) : base(message, inner) { }
}

throw new BusinessException("庫存不足", 1001);
```

### 資源釋放：using 與 IDisposable

```cs
// using 宣告（C# 8）：離開作用域自動呼叫 Dispose()
using var reader = new StreamReader("data.txt");
string text = reader.ReadToEnd();

// using 區塊：可精確控制釋放時機
using (var conn = new SqlConnection(connStr))
{
    conn.Open();
}   // 區塊結束即 Dispose

// 自己實作 IDisposable
public class MyResource : IDisposable
{
    private bool _disposed;

    public void Dispose()
    {
        if (_disposed) return;
        // 釋放資源
        _disposed = true;
    }
}

// 非同步版本
await using var stream = new FileStream("a.bin", FileMode.Open);
```

::: tip 例外不要當流程控制
例外不要當流程控制使用（例如用 try/catch 來判斷字串能不能轉數字），能預先檢查的就用 `TryParse`、`TryGetValue` 等 `Try` 系列。
:::

## 現代 C# 語法（C# 8 ~ 12）

::: info 版本需求
以下語法多半在 C# 8 ~ 12 加入，用來讓程式碼更簡潔，需要對應的 .NET 版本。
:::

### 版本速查

| 語法 | C# 版本 |
| --- | --- |
| 可空參考型別 `string?`、switch 運算式、Index / Range | 8 |
| `record`、`init`、Top-level statements、Target-typed `new()` | 9 |
| File-scoped namespace、`global using`、record struct | 10 |
| 原始字串 `"""`、`required`、List pattern | 11 |
| 主要建構子 (Primary Constructor)、集合運算式 `[1, 2, 3]` | 12 |

### 模式比對 Pattern Matching

```cs
object obj = 42;

// 型別模式
if (obj is int n && n > 10) Console.WriteLine(n);

// 屬性模式
if (person is { Age: >= 18, City: "Taipei" }) { }

// 關係模式 + 邏輯模式
string size = n switch
{
    < 0            => "負數",
    0              => "零",
    > 0 and < 100  => "小",
    _              => "大"
};

// null 判斷
if (obj is not null) { }
if (obj is null) { }

// List pattern (C# 11)
int[] arr = { 1, 2, 3 };
if (arr is [1, _, 3]) { }
if (arr is [var first, .., var last]) Console.WriteLine($"{first}-{last}");
```

### Tuple 與解構

```cs
var point = (X: 10, Y: 20);
Console.WriteLine(point.X);

var (x, y) = point;                   // 解構
(x, y) = (y, x);                      // 交換變數

public class Point
{
    public int X { get; }
    public int Y { get; }
    public Point(int x, int y) => (X, Y) = (x, y);
    public void Deconstruct(out int x, out int y) => (x, y) = (X, Y);   // 自訂解構
}
```

### Index 與 Range

```cs
int[] a = { 10, 20, 30, 40, 50 };

Console.WriteLine(a[^1]);      // 50  倒數第一個
Console.WriteLine(a[^2]);      // 40
var mid = a[1..4];             // 20 30 40（不含結尾）
var head = a[..2];             // 10 20
var tail = a[3..];             // 40 50

string s = "HelloWorld";
Console.WriteLine(s[..5]);     // Hello
```

### 簡化宣告

```cs
// Target-typed new
List<int> list = new();
Person p = new("Tom", 20);

// global using（放在任一檔案，全專案生效）
global using System.Text;

// Top-level statements（Program.cs 直接寫程式，不需 Main）
Console.WriteLine("Hello");

// required：建立物件時必須設定 (C# 11)
public class User
{
    public required string Name { get; init; }
}
```

### 主要建構子 (C# 12)

```cs
public class OrderService(ILogger logger, IRepository repo)
{
    public void Create() => logger.Log("建立訂單");   // 參數可直接在類別內使用
}
```

### 集合運算式 (C# 12)

```cs
int[] a = [1, 2, 3];
List<string> names = ["A", "B"];
int[] merged = [..a, 4, 5];       // 展開運算子 .. 合併集合
```

### 可空參考型別 (Nullable Reference Types)

```xml
<!-- .csproj，新專案預設已開啟 -->
<Nullable>enable</Nullable>
```

```cs
string name = null;       // ⚠️ 編譯器警告：不可為 null
string? nick = null;      // ✅ 明確表示可為 null

int len = nick!.Length;   // ! 告訴編譯器「我確定不是 null」（謹慎使用：這裡 nick 其實是 null，執行時會丟例外）
int len2 = nick?.Length ?? 0;   // 安全寫法
```

## 字串、日期、檔案 I/O 與 JSON

### 字串常用方法

```cs
string s = "  Hello, C# World  ";

s.Trim();                         // 去首尾空白（TrimStart / TrimEnd）
s.ToUpper();  s.ToLower();
s.Length;
s.Contains("C#");                 // true
s.StartsWith("He");  s.EndsWith("d");
s.IndexOf("C#");                  // 找不到回傳 -1
s.Replace("World", "Dev");
s.Substring(2, 5);                // 從索引 2 取 5 個字元
s.Trim()[..5];                    // 用 Range 取前 5 個

string[] parts = "a,b,c".Split(',');
string joined = string.Join("-", parts);   // a-b-c
string padded = "7".PadLeft(3, '0');       // 007
```

### 空值判斷

| 方法 | `null` | `""` | `"   "` |
| --- | --- | --- | --- |
| `string.IsNullOrEmpty(s)` | true | true | false |
| `string.IsNullOrWhiteSpace(s)` | true | true | true |

### 字串比較

```cs
string.Equals(a, b, StringComparison.OrdinalIgnoreCase);   // 不區分大小寫比較（推薦）
a.Equals(b, StringComparison.Ordinal);

// 不要用 a.ToLower() == b.ToLower()，效能較差且在某些語系有問題
```

### StringBuilder

字串不可變，迴圈中大量串接請用 `StringBuilder`。

```cs
var sb = new StringBuilder();
for (int i = 0; i < 1000; i++)
{
    sb.Append(i).Append(',');
}
sb.AppendLine("結束");
string result = sb.ToString();
```

### 日期與時間

```cs
DateTime now = DateTime.Now;               // 本地時間
DateTime utc = DateTime.UtcNow;
DateTime d = new DateTime(2026, 11, 11);
DateOnly date = new DateOnly(2026, 11, 11);   // .NET 6+
TimeOnly time = new TimeOnly(14, 30);

var tomorrow = now.AddDays(1);
TimeSpan diff = tomorrow - now;            // TimeSpan
Console.WriteLine(diff.TotalHours);

string text = now.ToString("yyyy-MM-dd HH:mm:ss");
DateTime parsed = DateTime.Parse("2026-11-11");
bool ok = DateTime.TryParse("abc", out var dt);

// 跨時區場景建議用 DateTimeOffset
DateTimeOffset dto = DateTimeOffset.UtcNow;
```

### 檔案與路徑

```cs
string path = Path.Combine("data", "log.txt");   // 自動處理路徑分隔符
Directory.CreateDirectory("data");               // 資料夾不存在時，寫檔會丟例外

File.WriteAllText(path, "Hello");
File.AppendAllText(path, "\nWorld");
string all = File.ReadAllText(path);
string[] lines = File.ReadAllLines(path);
bool exists = File.Exists(path);

foreach (var f in Directory.GetFiles("data", "*.txt"))
{
    Console.WriteLine(Path.GetFileName(f));
}

// 大檔案逐行讀取（不一次載入記憶體）
using (var reader = new StreamReader(path))
{
    while (reader.ReadLine() is { } line)
    {
        Console.WriteLine(line);
    }
}

// 非同步
string text2 = await File.ReadAllTextAsync(path);
await File.WriteAllTextAsync(path, "data");

File.Delete(path);
```

### JSON 序列化 (System.Text.Json)

```cs
using System.Text.Json;

var person = new Person("Tom", 25, "Taipei");

string json = JsonSerializer.Serialize(person);
Person? back = JsonSerializer.Deserialize<Person>(json);

var options = new JsonSerializerOptions
{
    WriteIndented = true,
    PropertyNamingPolicy = JsonNamingPolicy.CamelCase
};
string pretty = JsonSerializer.Serialize(person, options);
```

### 常用工具類別速查

| 類別 | 用途 |
| --- | --- |
| `Math` | `Math.Round`、`Math.Floor`、`Math.Ceiling`、`Math.Abs`、`Math.Pow` |
| `Random` | `Random.Shared.Next(1, 10)` |
| `Guid` | `Guid.NewGuid()` 產生唯一識別碼 |
| `Environment` | 作業系統、環境變數 |
| `Regex` | 規則運算式比對 |
| `HttpClient` | 呼叫 Web API |
| `Stopwatch` | 量測程式執行時間 |
