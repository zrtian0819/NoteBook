# C# 集合、委派與 LINQ

- [C# 集合（Microsoft Learn）](https://learn.microsoft.com/zh-tw/dotnet/csharp/language-reference/builtin-types/collections)
- [C# LINQ 文件（Microsoft Learn）](https://learn.microsoft.com/zh-tw/dotnet/csharp/linq/)

這一頁依序整理三個環環相扣的主題：**集合與泛型**是資料的容器，**委派與 Lambda** 讓「行為」可以當參數傳遞，兩者合起來就是 **LINQ**。

## 陣列與集合

### 陣列 Array

```cs
int[] nums = new int[5];                 // 長度固定，預設值 0
int[] arr = { 3, 1, 2 };
int[,] matrix = new int[2, 3];           // 二維陣列
int[][] jagged = new int[3][];           // 鋸齒陣列

Array.Sort(arr);                         // 1 2 3
Array.Reverse(arr);                      // 3 2 1
int idx = Array.IndexOf(arr, 2);
Console.WriteLine(arr.Length);
```

### 常用集合比較

| 集合 | 特性 | 使用時機 |
| --- | --- | --- |
| `List<T>` | 可變長度、有序、索引存取 | 最常用的預設選擇 |
| `Dictionary<K,V>` | 鍵值對、Key 不重複、查詢快 | 依 Key 查資料 |
| `HashSet<T>` | 不重複、查詢快 | 去重、判斷是否存在、集合運算 |
| `Queue<T>` | 先進先出 (FIFO) | 佇列、工作排程 |
| `Stack<T>` | 後進先出 (LIFO) | 復原、遞迴模擬 |
| `SortedDictionary<K,V>` | 依 Key 排序 | 需要保持排序時 |

### List

```cs
var list = new List<int> { 1, 2, 3 };

list.Add(4);
list.AddRange(new[] { 5, 6 });
list.Insert(0, 0);
list.Remove(3);               // 刪除第一個符合的值
list.RemoveAt(0);             // 依索引刪除
list.RemoveAll(x => x > 4);   // 依條件刪除
bool has = list.Contains(2);
int first = list[0];
list.Sort();
Console.WriteLine(list.Count); // 注意：List 用 Count，陣列用 Length
```

### Dictionary

```cs
var dict = new Dictionary<string, int>
{
    ["apple"] = 10,
    ["banana"] = 20
};

dict["cherry"] = 30;                          // 新增或覆蓋
dict.Add("date", 40);                         // Key 重複會丟例外
dict.TryAdd("apple", 99);                     // 已存在就回傳 false

if (dict.TryGetValue("apple", out int qty))   // 推薦：安全取值
{
    Console.WriteLine(qty);
}

foreach (var (key, value) in dict)
{
    Console.WriteLine($"{key}: {value}");
}

dict.Remove("banana");
bool exists = dict.ContainsKey("apple");
```

### HashSet

```cs
var set = new HashSet<int> { 1, 2, 3 };
set.Add(3);                        // 重複會被忽略，回傳 false
set.UnionWith(new[] { 4, 5 });     // 聯集
set.IntersectWith(new[] { 1, 4 }); // 交集
var unique = new HashSet<string>(new[] { "a", "b", "a" });   // 去重
```

## 泛型 Generics

```cs
// 泛型類別
public class Box<T>
{
    public T Value { get; set; }
    public Box(T value) => Value = value;
}

var intBox = new Box<int>(10);
var strBox = new Box<string>("Hi");

// 泛型方法
public static void Swap<T>(ref T a, ref T b)
{
    (a, b) = (b, a);
}

// 泛型約束
public static T Max<T>(T a, T b) where T : IComparable<T>
    => a.CompareTo(b) >= 0 ? a : b;

public class Repo<T> where T : class, new() { }   // T 必須是參考型別且有無參數建構子
```

| 約束 | 意義 |
| --- | --- |
| `where T : class` | 參考型別 |
| `where T : struct` | 值型別 |
| `where T : new()` | 需有公開無參數建構子 |
| `where T : BaseClass` | 必須繼承自某類別 |
| `where T : IInterface` | 必須實作某介面 |

### IEnumerable 與 yield

```cs
static IEnumerable<int> Evens(int max)
{
    for (int i = 0; i <= max; i += 2)
    {
        yield return i;      // 逐筆產生，延遲執行
    }
}

foreach (var n in Evens(10)) Console.WriteLine(n);
```

::: tip
方法參數盡量用 `IEnumerable<T>` 或 `IReadOnlyList<T>` 等抽象型別，而不是具體的 `List<T>`，彈性更大。
:::

## 委派、Lambda 與事件

### 委派 Delegate

委派是「方法的型別」，可以把方法當成變數傳遞。

**怎麼理解？** `int` 這個型別規定變數能放「哪一種數值」；委派型別則規定變數能放「哪一種簽章（參數 + 回傳型別）的方法」。只要簽章吻合，任何方法或 Lambda 都能放進去，並且可以像呼叫方法一樣呼叫它。

```txt
Calc 委派型別 =「接受兩個 int、回傳 int 的方法」
   ├─ Add(int a, int b)        ✅ 簽章相符
   ├─ (a, b) => a * b          ✅ Lambda 也可以
   └─ Show(string s)           ❌ 簽章不符，編譯失敗
```

::: tip 委派、Lambda、事件的關係
委派是「型別」；Lambda 是建立委派實例的「簡潔語法」；事件是「加了存取限制的委派欄位」。先把這三者的關係釐清，本節其餘內容就只是它們的各種應用。
:::

```cs
public delegate int Calc(int a, int b);

static int Add(int a, int b) => a + b;

Calc calc = Add;
Console.WriteLine(calc(1, 2));          // 3

calc = (a, b) => a * b;                 // 改成 Lambda
Console.WriteLine(calc(3, 4));          // 12
```

**多播委派 (Multicast)**：一個委派變數可以用 `+=` 串接多個方法，呼叫時會依加入順序「依序執行」。這也是事件的底層機制。

```cs
Calc calc = Add;
calc += (a, b) => a * b;              // 串接第二個方法
Console.WriteLine(calc(2, 3));        // 依序執行 Add、乘法；回傳值只會取「最後一個」→ 6

foreach (Calc c in calc.GetInvocationList())
    Console.WriteLine(c(2, 3));       // 想拿到每一個結果，就逐一呼叫：5、6
```

::: warning 委派是不可變的 (immutable)
`+=` 與 `-=` 其實是建立一個「新的」委派再指派回變數。多播委派若有回傳值，只有最後一個會被傳回，所以多播通常用在沒有回傳值的情境（例如事件）。
:::

### 內建泛型委派（實務最常用）

每次都用 `delegate` 關鍵字宣告型別很麻煩，所以 .NET 內建了三組泛型委派，涵蓋絕大多數情境，==實務上幾乎不需要自己宣告委派型別==。記憶口訣：

- `Action`：做一個「動作」，**沒有**回傳值。
- `Func`：「函式」，**有**回傳值，泛型參數的**最後一個**就是回傳型別（`Func<int, int, string>` 代表吃兩個 `int`、吐出一個 `string`）。
- `Predicate<T>`：簽章和 `Func<T, bool>` 相同（但兩者是不同型別，不能直接互相指派）。新程式碼多半直接用 `Func<T, bool>`，只有 `List<T>` 的部分舊 API 還會看到它。

| 委派 | 簽章 | 範例 |
| --- | --- | --- |
| `Action` | 無回傳值，最多 16 個參數 | `Action<string>` |
| `Func` | 有回傳值，最後一個型別是回傳型別 | `Func<int,int,int>` |
| `Predicate` | 回傳 `bool` 的條件判斷 | `Predicate<int>` |

```cs
Action<string> print = s => Console.WriteLine(s);
print("Hello");

Func<int, int, int> add = (a, b) => a + b;
int sum = add(2, 3);

Predicate<int> isEven = n => n % 2 == 0;
bool ok = isEven(4);

// 作為參數傳遞：策略模式的簡化寫法
static List<int> Filter(List<int> src, Func<int, bool> rule)
{
    var result = new List<int>();
    foreach (var x in src)
        if (rule(x)) result.Add(x);
    return result;
}

var big = Filter(new List<int> { 1, 5, 10 }, x => x > 3);   // 5, 10
```

上面 `Filter` 方法的重點是「**把行為當成參數傳進去**」：`Filter` 只負責走訪，「什麼樣的資料要留下」由呼叫端決定。這就是 LINQ 的 `Where` 的運作原理，也是策略模式最輕量的寫法。

**這些委派在 .NET 中隨處可見：**

| 使用位置 | 需要的委派 | 範例 |
| --- | --- | --- |
| LINQ 篩選 | `Func<T, bool>` | `list.Where(x => x > 3)` |
| LINQ 轉換 | `Func<T, TResult>` | `list.Select(x => x * 2)` |
| `List<T>` 逐筆處理 | `Action<T>` | `list.ForEach(x => Console.WriteLine(x))` |
| `List<T>` 搜尋與刪除 | `Predicate<T>` | `list.FindAll(x => x > 3)`、`list.RemoveAll(x => x < 0)` |
| 排序規則 | `Comparison<T>` | `list.Sort((a, b) => a.CompareTo(b))` |
| 延後建立物件 | `Func<T>` | `new Lazy<Foo>(() => new Foo())` |
| 背景執行 | `Action` / `Func<T>` | `Task.Run(() => DoWork())` |

### Lambda 運算式

**Lambda 語法**：`(參數) => 主體`，`=>` 讀作「goes to」。有兩種形式：

- **運算式 Lambda**：主體是單一運算式，運算結果就是回傳值，例如 `x => x * 2`。
- **述句 Lambda**：主體用大括號包住多行述句，需要自己寫 `return`。

另外要特別注意：**Lambda 本身沒有固定的型別**，它的型別取決於「被轉換成什麼」（C# 10 起編譯器在某些情況能推斷出自然型別，見下面的進階篇）。它可以轉成委派（`Func<>`、`Action<>`），也可以轉成運算式樹 `Expression<Func<>>`（EF Core 就是靠這個把 Lambda 翻譯成 SQL）。

```cs
x => x * 2                         // 單一參數
(a, b) => a + b                    // 多個參數
() => Console.WriteLine("Hi")      // 無參數
(a, b) =>                          // 多行述句
{
    var r = a + b;
    return r * 2;
}

static Func<int> Counter()         // 閉包：Lambda 可以捕捉外部變數
{
    int count = 0;
    return () => ++count;
}
```

**閉包 (Closure) 的運作**：`Counter()` 執行結束後，區域變數 `count` 理應消失，但 Lambda 仍然能存取並修改它，這是因為 Lambda「捕捉」了外部變數，並延長了它的生命週期。每呼叫一次 `Counter()` 都會產生一份獨立的 `count`。

```cs
var c1 = Counter();
Console.WriteLine(c1());     // 1
Console.WriteLine(c1());     // 2

var c2 = Counter();          // 全新的閉包，擁有自己的 count
Console.WriteLine(c2());     // 1
```

**常用的 Lambda 新語法**（C# 9 以後）：

```cs
Func<int, int> dbl = static x => x * 2;       // static lambda：禁止捕捉外部變數，違反時編譯器會報錯
Func<int, int, int> zero = (_, _) => 0;       // 捨棄參數：用不到的參數以 _ 表示
var square = (int x) => x * x;                // C# 10：var 可以推斷出 Func<int, int>
```

### 事件 Event

事件實現的是「**發布／訂閱** (Publish / Subscribe)」模式，可以想成訂閱 YouTube 頻道：頻道（發布者）只負責在有新影片時通知，不需要知道有哪些人訂閱；觀眾（訂閱者）自己決定要不要訂閱、何時取消。兩邊互相不需要認識，只靠「事件」溝通，這就是**鬆散耦合**。

事件和直接公開一個委派欄位的差別，在於外部能做的事被限制住了：

| 外部程式碼能不能… | 公開委派欄位 `public Action? X;` | 事件 `public event Action? X;` |
| --- | --- | --- |
| 用 `+=`、`-=` 訂閱與取消 | ✅ | ✅ |
| 用 `=` 覆蓋，一次清掉所有訂閱者 | ✅（危險） | ❌ 編譯錯誤 |
| 直接呼叫、自己觸發事件 | ✅（危險） | ❌ 只有宣告它的類別能觸發 |

.NET 的標準事件簽章是 `void Handler(object? sender, EventArgs e)`：`sender` 代表「誰發出的事件」，`e` 則攜帶「事件的資料」。

事件是委派的封裝：外部只能訂閱 (`+=`) / 取消訂閱 (`-=`)，不能直接觸發或覆蓋。

```cs
public class Button
{
    public event EventHandler? Clicked;

    public void Click()
    {
        Clicked?.Invoke(this, EventArgs.Empty);   // ?. 避免沒有訂閱者時丟 NullReferenceException
    }
}

var btn = new Button();
btn.Clicked += (sender, e) => Console.WriteLine("按鈕被按下");
btn.Clicked += OnClicked;
btn.Click();

static void OnClicked(object? sender, EventArgs e) => Console.WriteLine("第二個處理常式");
```

::: warning
事件處理常式是「依序同步執行」的：任何一個處理常式拋出例外，排在後面的訂閱者就不會被呼叫，而且例外會往發布者的呼叫端冒出去。下面的進階篇會示範如何隔離。
:::

### 自訂事件參數

要傳遞額外資料（訂單編號、舊值與新值…）時，就繼承 `EventArgs`，並改用泛型版的 `EventHandler<TEventArgs>`。下面的 `OrderEventArgs` 使用 `init`，讓資料建立後不能被訂閱者修改。

命名慣例：事件名稱用動詞（`Clicked`、`OrderCreated`）；事件資料類別叫「事件名 + EventArgs」；負責觸發事件的方法叫「`On` + 事件名」（進階篇會用到）。

```cs
public class OrderEventArgs : EventArgs
{
    public int OrderId { get; init; }
}

public class OrderService
{
    public event EventHandler<OrderEventArgs>? OrderCreated;

    public void Create(int id)
    {
        // ... 建立訂單
        OrderCreated?.Invoke(this, new OrderEventArgs { OrderId = id });
    }
}
```

::: tip
記得在不再需要時用 `-=` 取消訂閱，否則發布者會持有訂閱者的參考，造成記憶體洩漏。
:::

## 委派與事件進階

以下內容假設你已經熟悉委派、Lambda、事件的基本用法。建議依序閱讀：先搞懂閉包的底層（最常出 bug 的地方），再看事件的標準寫法與記憶體管理，最後學習把委派當成「積木」組合出更高階的設計。

### 閉包的底層原理

Lambda 能捕捉外部變數，靠的是編譯器在背後幫你產生一個「閉包類別」。理解它，就能解釋閉包所有的奇怪行為。

```cs
// 你寫的
static Func<int> Counter()
{
    int count = 0;
    return () => ++count;
}

// 編譯器大致轉成這樣（概念示意，實際名稱不同）
class DisplayClass
{
    public int count;                       // 被捕捉的變數，從「堆疊」提升到「堆積」上的物件
    public int Lambda() => ++count;
}

static Func<int> Counter2()
{
    var closure = new DisplayClass();
    return closure.Lambda;                  // 委派指向這個物件的方法
}
```

這個轉換帶來三個重要結果：

| 結果 | 說明 |
| --- | --- |
| 變數生命週期被延長 | 只要委派還活著，被捕捉的變數就不會被回收 |
| 多個 Lambda 共用同一份變數 | 同一個作用域內捕捉同一個變數的 Lambda，看到的是同一份資料 |
| 有額外的記憶體配置 | 每次進入作用域都會 `new` 一個閉包物件；效能敏感的地方可用 `static` Lambda 避免誤捕捉 |

**經典陷阱：`for` 迴圈變數**

```cs
var actions = new List<Action>();
for (int i = 0; i < 3; i++)
    actions.Add(() => Console.WriteLine(i));

foreach (var a in actions) a();             // ❌ 3、3、3（三個 Lambda 共用同一個 i，執行時 i 已是 3）

actions.Clear();
for (int i = 0; i < 3; i++)
{
    int copy = i;                           // 每一圈都建立「新的」區域變數
    actions.Add(() => Console.WriteLine(copy));
}
foreach (var a in actions) a();             // ✅ 0、1、2
```

::: tip
`foreach` 的迴圈變數從 C# 5 開始，每一圈都是「全新的變數」，所以不會有上面的問題；只有傳統的 `for` 迴圈變數是整個迴圈共用一份。
:::

**捕捉 `this` 的隱形成本**：在實例方法裡的 Lambda 只要用到任何欄位或實例方法，就等於捕捉了 `this`，整個物件都會被這個委派「抓住」，在事件訂閱中這正是記憶體洩漏的來源（見下面的「記憶體洩漏與取消訂閱」）。

### Lambda 型別推斷與新語法

C# 10 之後，Lambda 與方法群組有了「自然型別」，很多時候不用再手寫 `Func<>`：

```cs
var square = (int x) => x * x;              // 自然型別：Func<int, int>
var greet = () => "Hello";                  // Func<string>
var read = Console.ReadLine;                // 方法群組也能推斷：Func<string?>

// 明確指定回傳型別（Lambda 推斷不出來時使用）
var parse = int (string s) => int.Parse(s);

// C# 12：Lambda 參數可以有預設值與 params
var inc = (int x, int step = 1) => x + step;
Console.WriteLine(inc(5));                  // 6
Console.WriteLine(inc(5, 10));              // 15

var total = (params int[] xs) => xs.Sum();
Console.WriteLine(total(1, 2, 3));          // 6
```

**方法群組轉換 (Method Group Conversion)**：當簽章吻合時，可以直接傳方法名稱，不必再包一層 Lambda。

```cs
var names = new List<string> { "a", "b" };

names.ForEach(s => Console.WriteLine(s));   // Lambda 包一層
names.ForEach(Console.WriteLine);           // ✅ 直接傳方法群組，效果相同

var nums = new[] { "1", "2", "3" }.Select(int.Parse);   // 比 s => int.Parse(s) 簡潔
```

### Lambda 與區域函式 (Local Function)

兩者都能在方法內定義小型邏輯，差別在於用途：

| | Lambda | 區域函式 |
| --- | --- | --- |
| 本質 | 委派（物件） | 一般的方法（編譯期決定） |
| 能否當作值傳遞 | ✅ 可以 | 需要時才轉成委派 |
| 遞迴 | 麻煩，要先宣告變數 | ✅ 直接遞迴 |
| 宣告位置 | 必須先宣告再使用 | 可以寫在使用處的後面 |
| 效能 | 可能產生委派與閉包配置 | 沒有捕捉變數時幾乎沒有額外成本 |
| 搭配 `yield` | ❌ | ✅ |

```cs
// 區域函式：直接遞迴，也不需要宣告委派型別
int Fib(int n)
{
    return Calc(n);
    int Calc(int k) => k < 2 ? k : Calc(k - 1) + Calc(k - 2);
}

// Lambda 遞迴：必須先宣告變數，再指派 Lambda
Func<int, int> fib = null!;
fib = k => k < 2 ? k : fib(k - 1) + fib(k - 2);
```

**經驗法則**：只在方法內使用、需要遞迴或搭配 `yield` 時用區域函式；需要「當成值」傳給別人（LINQ、回呼、事件）時用 Lambda。

### 把委派當成積木

當你能自在地「傳入」與「回傳」方法，就能組合出非常簡潔的設計。

**1. 函式組合 (Pipeline)**：把多個轉換串成一條流水線。

```cs
static Func<T, T> Compose<T>(params Func<T, T>[] steps)
    => input => steps.Aggregate(input, (acc, step) => step(acc));

var clean = Compose<string>(s => s.Trim(), s => s.ToUpper(), s => s + "!");
Console.WriteLine(clean("  hi "));           // HI!
```

**2. 重試機制 (Retry)**：把「要重試的行為」交給呼叫端。

```cs
static T Retry<T>(Func<T> action, int times)
{
    for (int i = 1; ; i++)
    {
        try { return action(); }
        catch when (i < times) { /* 還有機會，吞掉例外後重試 */ }
        // 最後一次失敗時 when 條件不成立，例外會正常往外拋
    }
}

var data = Retry(() => CallUnstableApi(), times: 3);
```

**3. 快取 (Memoization)**：用閉包保存狀態，替函式加上快取。

```cs
static Func<int, int> Memoize(Func<int, int> f)
{
    var cache = new Dictionary<int, int>();           // 被閉包捕捉，生命週期跟著回傳的委派
    return x => cache.TryGetValue(x, out var v) ? v : cache[x] = f(x);
}

var slowSquare = (int x) => { Thread.Sleep(1000); return x * x; };
var fast = Memoize(slowSquare);
fast(5);       // 第一次：花 1 秒
fast(5);       // 第二次：直接取快取
```

::: warning
上面的 `Memoize` 使用的是一般的 `Dictionary`，不是執行緒安全。多執行緒情境請改用 `ConcurrentDictionary` 搭配 `GetOrAdd`。
:::

**4. 柯里化 (Currying)**：把多參數函式拆成「一次吃一個參數」的函式鏈。

```cs
Func<int, Func<int, int>> add = a => b => a + b;
var add10 = add(10);               // 先固定第一個參數
Console.WriteLine(add10(5));       // 15
```

### 協變與逆變 (Variance)

泛型委派可以在「型別有繼承關係」時互相轉換，這是 `Func`、`Action` 宣告中 `in` 與 `out` 的作用：

| 關鍵字 | 名稱 | 意義 | 例子 |
| --- | --- | --- | --- |
| `out` | 協變 (Covariance) | 型別只出現在「回傳」，可以轉成更泛的型別 | `Func<string>` → `Func<object>` |
| `in` | 逆變 (Contravariance) | 型別只出現在「參數」，可以轉成更特定的型別 | `Action<object>` → `Action<string>` |

```cs
Func<string> getString = () => "abc";
Func<object> getObject = getString;          // ✅ 協變：會回傳 string 的方法，一定能當作回傳 object 的方法

Action<object> printObject = o => Console.WriteLine(o);
Action<string> printString = printObject;    // ✅ 逆變：能處理任何 object 的方法，當然能處理 string
```

直覺的記法：**「回傳」可以放寬**（給出更具體的東西沒問題），**「參數」可以收窄**（能處理更廣的東西，當然也能處理更具體的）。

### 事件的標準寫法

實務上，觸發事件的邏輯會包成 `protected virtual void OnXxx` 方法，讓子類別可以覆寫或擴充：

```cs
public class OrderService
{
    public event EventHandler<OrderEventArgs>? OrderCreated;

    public void Create(int id)
    {
        // ... 建立訂單
        OnOrderCreated(new OrderEventArgs { OrderId = id });
    }

    protected virtual void OnOrderCreated(OrderEventArgs e)
        => OrderCreated?.Invoke(this, e);
}

// 使用
var service = new OrderService();
service.OrderCreated += (s, e) => Console.WriteLine($"收到訂單 {e.OrderId}");
service.Create(1001);                         // 收到訂單 1001
```

**可取消的事件**：用 `CancelEventArgs` 讓訂閱者可以「否決」某個動作。

```cs
using System.ComponentModel;

public class Window
{
    public event CancelEventHandler? Closing;

    public bool TryClose()
    {
        var e = new CancelEventArgs();
        Closing?.Invoke(this, e);             // 任何一個訂閱者把 e.Cancel 設為 true 就會取消
        return !e.Cancel;
    }
}

var w = new Window();
w.Closing += (s, e) => e.Cancel = true;       // 訂閱者：不讓視窗關閉
Console.WriteLine(w.TryClose());              // False
```

**自訂 `add` / `remove` 存取子**：預設的 `event` 由編譯器自動產生背後欄位；需要加鎖、記錄、或轉送給別的物件時，可以自己寫：

```cs
private EventHandler? _clicked;

public event EventHandler Clicked
{
    add
    {
        Console.WriteLine("有人訂閱了");
        _clicked += value;
    }
    remove => _clicked -= value;
}
```

**隔離例外**：預設一個處理常式拋例外，後面的訂閱者就不會被執行。如果每個訂閱者都該被通知，就自己走訪呼叫清單：

```cs
protected virtual void OnClicked()
{
    foreach (var d in Clicked?.GetInvocationList() ?? Array.Empty<Delegate>())
    {
        try { ((EventHandler)d)(this, EventArgs.Empty); }
        catch (Exception ex) { Console.WriteLine($"處理常式失敗：{ex.Message}"); }
    }
}
```

### 記憶體洩漏與取消訂閱

事件的底層是「發布者持有訂閱者的委派」，也就是發布者對訂閱者有一條強參考：

```txt
發布者 (OrderService) ──持有──▶ 委派 ──指向──▶ 訂閱者 (Logger)
```

只要發布者還活著，訂閱者就無法被垃圾回收，即使你早就不再使用它。**最危險的情況是發布者的壽命比訂閱者長**，例如 `static` 事件、單例 (Singleton) 服務、全域的事件匯流排。

**陷阱：匿名 Lambda 無法被取消訂閱**

```cs
btn.Clicked += (s, e) => Console.WriteLine("A");
btn.Clicked -= (s, e) => Console.WriteLine("A");     // ❌ 無效！這是另一個「新的」委派物件

// ✅ 想取消訂閱，就必須保留同一個委派的參考
EventHandler handler = (s, e) => Console.WriteLine("A");
btn.Clicked += handler;
btn.Clicked -= handler;
```

**標準解法：讓訂閱者實作 `IDisposable`，在 `Dispose` 中取消訂閱**

```cs
public class OrderLogger : IDisposable
{
    private readonly OrderService _service;

    public OrderLogger(OrderService service)
    {
        _service = service;
        _service.OrderCreated += OnOrderCreated;       // 訂閱：用具名方法，方便取消
    }

    private void OnOrderCreated(object? sender, OrderEventArgs e)
        => Console.WriteLine($"Log: 訂單 {e.OrderId}");

    public void Dispose()
        => _service.OrderCreated -= OnOrderCreated;    // 取消訂閱
}

using var logger = new OrderLogger(service);           // 離開作用域時自動取消訂閱
```

| 檢查清單 | 說明 |
| --- | --- |
| 發布者壽命 ≤ 訂閱者？ | 是的話通常不用擔心 |
| 是否有 `static` 事件？ | 一定要確保有對應的 `-=` |
| 是否用匿名 Lambda 訂閱？ | 若之後需要取消，改用具名方法或保存變數 |
| UI 框架（WPF、MAUI） | 可考慮框架提供的弱事件 (Weak Event) 機制 |

### 非同步與事件

**`async` Lambda 與 `async void` 的風險**

```cs
// async Lambda：對應 Func<..., Task>
Func<int, Task<string>> fetch = async id =>
{
    await Task.Delay(100);
    return $"Item {id}";
};
string item = await fetch(1);

// ⚠️ 傳給 Action 的 async Lambda 會變成 async void：例外無法被呼叫端捕捉，可能讓程式直接崩潰
list.ForEach(async x => await ProcessAsync(x));        // ❌ 不會等待完成，例外也抓不到

foreach (var x in list)                                 // ✅ 改用 foreach 或 Task.WhenAll
    await ProcessAsync(x);
```

`async void` **只應該用在事件處理常式**（因為事件簽章要求回傳 `void`），並且在內部自己用 `try/catch` 處理例外：

```cs
btn.Clicked += async (s, e) =>
{
    try { await SaveAsync(); }
    catch (Exception ex) { Console.WriteLine(ex.Message); }
};
```

**非同步事件**：標準的 `EventHandler` 無法等待訂閱者完成。若需要「等所有訂閱者處理完」，可以改用回傳 `Task` 的委派：

```cs
public event Func<OrderEventArgs, Task>? OrderCreatedAsync;

protected async Task OnOrderCreatedAsync(OrderEventArgs e)
{
    var handlers = OrderCreatedAsync;
    if (handlers is null) return;

    foreach (Func<OrderEventArgs, Task> h in handlers.GetInvocationList())
        await h(e);                                     // 依序等待每個訂閱者
}
```

### 委派、事件與其他通知機制的選擇

| 需求 | 建議 |
| --- | --- |
| 呼叫端傳入「一段行為」，只執行一次 | 委派參數（`Func` / `Action`），如 LINQ、`Retry` |
| 一個發布者通知多個訂閱者，雙方互不認識 | 事件 (`event`) |
| 事件需要「等待」訂閱者非同步完成 | `Func<T, Task>` 事件，或改用 Channel |
| 資料「串流」式的推送，需要組合、過濾、節流 | `IObservable<T>`（Reactive Extensions） |
| 生產者與消費者在不同執行緒、需要排隊 | `System.Threading.Channels` |
| 只通知「一次」某件事完成 | `Task` / `TaskCompletionSource` |

### 常見錯誤總整理

| 錯誤 | 症狀 | 解法 |
| --- | --- | --- |
| `for` 迴圈 Lambda 捕捉 `i` | 所有 Lambda 讀到最後的值 | 在迴圈內複製成區域變數 |
| 忘記用 `?.Invoke` 觸發事件 | 沒有訂閱者時 `NullReferenceException` | 一律用 `Handler?.Invoke(...)` |
| 用匿名 Lambda 訂閱再 `-=` | 取消訂閱無效，造成洩漏 | 改用具名方法或保存委派變數 |
| 發布者壽命比訂閱者長 | 記憶體持續增長 | 訂閱者實作 `IDisposable` 取消訂閱 |
| `async` Lambda 傳給 `Action` | 例外消失、不會等待完成 | 改用 `Func<Task>` 或 `foreach` 加 `await` |
| 多播委派取回傳值 | 只拿到最後一個 | 走訪 `GetInvocationList()` |
| 處理常式拋例外 | 後面的訂閱者不會被執行 | 在處理常式內 `try/catch`，或自行走訪呼叫清單 |
| 公開 `Action` 欄位而非 `event` | 外部可覆蓋、可直接觸發 | 改成 `event` |

### 綜合練習

建議先自己思考與撰寫，再展開對照解答。

::: details 練習 1：撰寫 `Measure(Action work)`，執行傳入的工作並回傳花費時間 (TimeSpan)

```cs
static TimeSpan Measure(Action work)
{
    var sw = Stopwatch.StartNew();      // 需要 using System.Diagnostics;
    work();
    sw.Stop();
    return sw.Elapsed;
}

var time = Measure(() => Thread.Sleep(500));
Console.WriteLine($"花費 {time.TotalMilliseconds:F0} ms");
```

:::

::: details 練習 2：預測輸出，並說明原因

```cs
var funcs = new List<Func<int>>();
for (int i = 0; i < 3; i++)
    funcs.Add(() => i * 10);

foreach (var f in funcs)
    Console.WriteLine(f());
```

**答案：** 輸出 `30`、`30`、`30`。

三個 Lambda 捕捉的是「同一個變數 `i`」，不是當下的值。迴圈結束時 `i` 變成 3，而 Lambda 是在迴圈之後才執行，所以都算出 `3 * 10`。修正方式是在迴圈內加上 `int copy = i;` 並改捕捉 `copy`。
:::

::: details 練習 3：設計 `Stock` 類別，當 `Price` 改變（新舊值不同）時觸發 `PriceChanged` 事件，並帶出舊價格與新價格

```cs
public class PriceChangedEventArgs(decimal oldPrice, decimal newPrice) : EventArgs
{
    public decimal OldPrice { get; } = oldPrice;
    public decimal NewPrice { get; } = newPrice;
}

public class Stock
{
    private decimal _price;

    public event EventHandler<PriceChangedEventArgs>? PriceChanged;

    public decimal Price
    {
        get => _price;
        set
        {
            if (_price == value) return;                 // 沒變就不觸發
            var old = _price;
            _price = value;
            OnPriceChanged(new PriceChangedEventArgs(old, value));
        }
    }

    protected virtual void OnPriceChanged(PriceChangedEventArgs e)
        => PriceChanged?.Invoke(this, e);
}

var stock = new Stock();
stock.PriceChanged += (s, e) => Console.WriteLine($"{e.OldPrice} → {e.NewPrice}");
stock.Price = 100;     // 0 → 100
stock.Price = 100;     // （沒有輸出）
stock.Price = 120;     // 100 → 120
```

:::

::: details 練習 4：把基礎篇的 `Filter` 改寫成泛型、延遲執行的版本（就像 LINQ 的 `Where`）

```cs
static IEnumerable<T> Filter<T>(IEnumerable<T> source, Func<T, bool> rule)
{
    foreach (var x in source)
        if (rule(x))
            yield return x;               // 每次被走訪才處理一筆，達成延遲執行
}

var big = Filter(new[] { 1, 5, 10 }, x => x > 3);   // 此時還沒執行
foreach (var n in big)                               // 走訪時才執行：5、10
    Console.WriteLine(n);
```

這就是 LINQ `Where` 的核心：一個接收 `Func<T, bool>` 的迭代器。
:::

### 速查：委派與事件

| 我想要… | 使用 |
| --- | --- |
| 把「一段行為」傳給方法 | `Func<>` / `Action<>` 參數 |
| 傳條件判斷 | `Func<T, bool>` |
| 讓 Lambda 不要意外捕捉外部變數 | `static` Lambda |
| 在迴圈裡建立多個 Lambda | 先複製成區域變數 |
| 遞迴的小函式 | 區域函式 |
| 通知多個互不認識的訂閱者 | `event` + `EventHandler<T>` |
| 讓訂閱者可以否決動作 | `CancelEventArgs` |
| 訂閱者壽命較短 | 實作 `IDisposable` 並在 `Dispose` 中 `-=` |
| 事件處理需要 `await` | `async` 處理常式加 `try/catch`，或 `Func<T, Task>` 事件 |
| 加上快取、重試、計時等橫切行為 | 高階函式：接收並回傳委派 |

## LINQ 查詢

### 什麼是 LINQ？

LINQ (Language Integrated Query，語言整合查詢) 讓你用統一的語法查詢集合、資料庫（EF Core）、XML 等資料來源。它不是一門全新的語言，而是 C# 的一部分：無論資料來自陣列、List、資料庫或 XML，都可以用相似的寫法過濾、排序與分組。使用前需要 `using System.Linq;`（新專案預設已隱含）。

依資料來源不同，有幾種主要類型：

| 類型 | 查詢對象 |
| --- | --- |
| **LINQ to Objects** | 陣列、List 等記憶體中的集合，最基礎也最常用 |
| **LINQ to Entities** | 透過 ORM（如 EF Core）查詢資料庫 |
| **LINQ to SQL** | 早期專門查詢 SQL Server 的技術，新專案多改用 EF Core |
| **LINQ to XML** | XML 文件 |

本節大部分範例使用這份資料：

```cs
public record Person(string Name, int Age, string City);

var people = new List<Person>
{
    new("Tom", 25, "Taipei"),
    new("Amy", 17, "Taipei"),
    new("Bob", 30, "Taichung"),
    new("Cathy", 22, "Kaohsiung"),
};
```

### 運作原理

在學各種方法之前，先建立下面的心智模型，後面的內容會更容易理解。

::: tip 工廠流水線
LINQ 就像一條「工廠流水線」：資料（原料）從 `IEnumerable<T>` 進來，每呼叫一個 LINQ 方法就多加一個「加工站」。直到呼叫 `ToList()`、`Count()`、`foreach` 這類「出貨動作」時，整條流水線才真正開始運轉。
:::

**LINQ 由三個零件組成：**

1. **擴充方法 (Extension Methods)**：`Where`、`Select` 等方法其實都定義在靜態類別 `System.Linq.Enumerable` 中，第一個參數是 `this IEnumerable<T> source`，所以才能像「集合自己的方法」一樣用點號串接。
2. **Lambda 運算式**：`p => p.Age >= 18` 是一個匿名函式，用來告訴 LINQ「條件是什麼」、「要取哪個欄位」。
3. **`IEnumerable<T>` 介面**：所有能被 `foreach` 走訪的集合（List、Array、Dictionary…）都實作了它，這就是 LINQ 能「統一查詢各種資料來源」的原因。

```cs
// 你寫的
var a = people.Where(p => p.Age >= 18);

// 編譯器看到的（完全等價）：其實就是呼叫靜態方法
var b = Enumerable.Where(people, p => p.Age >= 18);

// Lambda 的真實身分是委派 (delegate)，可以先存成變數再重複使用
Func<Person, bool> isAdult = p => p.Age >= 18;
var c = people.Where(isAdult);
```

看 LINQ 方法的簽章時，只要認得下面三種 Lambda 型態，就能讀懂大部分方法：

| Lambda 型態 | 意義 | 常出現在 |
| --- | --- | --- |
| `Func<T, bool>` | 條件判斷（述詞 predicate） | `Where`、`Any`、`All`、`First`、`Count` |
| `Func<T, TResult>` | 轉換或取欄位（selector） | `Select`、`SelectMany` |
| `Func<T, TKey>` | 取出「鍵」（keySelector） | `OrderBy`、`GroupBy`、`ToDictionary`、`Join` |

### 篩選、投影、排序

三個最基本的加工站，各有分工：**Where** 決定「留下哪些資料」（筆數可能變少）；**Select** 決定「資料長什麼樣子」（筆數不變、形狀改變）；**OrderBy** 決定「順序」。每一站的輸出就是下一站的輸入，可以任意串接。

```cs
// Where：篩選
var adults = people.Where(p => p.Age >= 18);

// Select：投影（轉成別的形狀，可以是匿名型別）
var names = people.Select(p => p.Name);
var dto = people.Select(p => new { p.Name, IsAdult = p.Age >= 18 });

// OrderBy / ThenBy / Descending：排序
var sorted = people
    .OrderBy(p => p.City)
    .ThenByDescending(p => p.Age);

// 準備好結果要用 ToList / ToArray / ToDictionary 立即執行
List<string> result = people
    .Where(p => p.Age >= 18)
    .OrderBy(p => p.Name)
    .Select(p => p.Name)
    .ToList();
```

| 方法 | 轉換後的型態 | 資料結構特性 | 適用場景 | 鍵值重複處理 |
| --- | --- | --- | --- | --- |
| `ToList()` | `List<T>` | 動態陣列（長度可變） | 需要頻繁新增、刪除元素，或進行動態集合操作時 | 允許重複元素 |
| `ToArray()` | `T[]` | 固定長度陣列 | 效能導向、僅供讀取、或需呼叫接收陣列的第三方 API | 允許重複元素 |
| `ToDictionary()` | `Dictionary<TKey, TValue>` | 鍵值對（Key-Value Pair） | 需要透過 Key 進行 O(1) 高速搜尋時 | **Key 不可重複**（否則拋出例外） |

::: warning
多重排序只有「第一個」用 `OrderBy`，之後的排序鍵都要用 `ThenBy`。若連續寫 `OrderBy(...).OrderBy(...)`，第二次排序會被當成「全新的排序」，第一次的排序條件就被覆蓋了。
:::

**實務建議：先 Where、再 OrderBy、最後 Select。** 先篩掉不需要的資料，後面的排序與轉換要處理的筆數就會變少。

```cs
// ✅ 先篩選再排序：只需要排序 3 筆
people.Where(p => p.Age >= 18).OrderBy(p => p.Name);

// ❌ 先排序再篩選：白白排序了全部資料
people.OrderBy(p => p.Name).Where(p => p.Age >= 18);
```

**ToDictionary 的 Key 不可重複**，這是新手最常踩到的錯誤。下面的資料中 Taipei 出現了兩次：

```cs
// ❌ 拋出 ArgumentException：已經加入相同的索引鍵
// var bad = people.ToDictionary(p => p.City);

// ✅ 解法 1：改用 ToLookup（允許一個 Key 對應多筆資料）
var lookup = people.ToLookup(p => p.City);
foreach (var p in lookup["Taipei"])
    Console.WriteLine(p.Name);              // Tom、Amy

// ✅ 解法 2：先 GroupBy，再轉成 Dictionary<string, List<Person>>
var dict = people
    .GroupBy(p => p.City)
    .ToDictionary(g => g.Key, g => g.ToList());

// 只需要「不重複的集合」並且常常判斷是否存在時，用 ToHashSet
var citySet = people.Select(p => p.City).ToHashSet();
bool hasTaipei = citySet.Contains("Taipei");   // O(1) 查詢
```

### ToDictionary 與 ToHashSet 的差異

一句話區分：**`ToDictionary` 是「用 Key 找 Value」**；**`ToHashSet` 是「只問某個值在不在裡面」**。兩者底層都是雜湊表 (Hash Table)，所以查詢速度都是 O(1)，差別在於「存什麼」以及「遇到重複時怎麼辦」。可以把 `HashSet` 想成「只有 Key、沒有 Value 的 Dictionary」。

| | `ToDictionary` | `ToHashSet` |
| --- | --- | --- |
| 轉換後的型態 | `Dictionary<TKey, TValue>` | `HashSet<T>` |
| 儲存內容 | Key 與 Value 成對儲存 | 只儲存單一值，沒有 Value |
| Key 選擇器 | **必須指定** | 不需要（以元素本身比較，可傳入 `IEqualityComparer`） |
| 主要用途 | 用 Key 取回對應的資料（查表、建立索引） | 判斷「是否存在」、去重、集合運算 |
| 查詢方式 | `dict[key]`、`TryGetValue` | `set.Contains(item)` |
| 遇到重複 | Key 重複會**拋出 `ArgumentException`** | 重複的值會**靜默忽略**，只留第一個，不會拋例外 |
| 找不到時 | 用 `dict[key]` 會拋 `KeyNotFoundException`，`TryGetValue` 則不會 | `Contains` 回傳 `false` |
| 集合運算 | 沒有 | 有：`UnionWith`、`IntersectWith`、`ExceptWith`、`IsSubsetOf`、`Overlaps` 等 |
| 順序 | 不保證，不要依賴 | 不保證，不要依賴 |

`ToHashSet` 是 .NET Core 2.0 / .NET Framework 4.7.2 才加入的方法。

```cs
// ToDictionary：用 Name 當 Key，取回整個 Person（像查電話簿）
var byName = people.ToDictionary(p => p.Name);          // Dictionary<string, Person>
Console.WriteLine(byName["Tom"].Age);                   // 25

if (byName.TryGetValue("Zoe", out var zoe))             // 找不到也不會拋例外
    Console.WriteLine(zoe.City);

// ToHashSet：只記住「有哪些城市」，重複的自動只留一份（像點名簿）
var cities = people.Select(p => p.City).ToHashSet();    // HashSet<string>
Console.WriteLine(cities.Count);                        // 3（Taipei 出現兩次，但不會拋例外）
Console.WriteLine(cities.Contains("Taipei"));           // True
```

**遇到重複資料時，兩者的行為最不一樣：**

```cs
var nums = new[] { 1, 2, 2, 3 };

var set = nums.ToHashSet();                          // ✅ {1, 2, 3}：重複的 2 被忽略

// var dict = nums.ToDictionary(n => n);             // ❌ ArgumentException：Key 2 重複
var dict = nums.Distinct().ToDictionary(n => n);     // ✅ 先 Distinct 去重，就不會重複
```

如果不確定資料中有沒有重複的 Key，可以先 `DistinctBy` 再 `ToDictionary`，或改用 `GroupBy`。

**HashSet 獨有的集合運算**：適合用來比較兩份名單。注意 `IntersectWith`、`UnionWith`、`ExceptWith` 會「直接修改」原本的集合。

```cs
var a = new[] { 1, 2, 3 }.ToHashSet();
var b = new[] { 2, 3, 4 }.ToHashSet();

bool overlap = a.Overlaps(b);            // True：有沒有任何共同元素
bool subset = new[] { 2, 3 }.ToHashSet().IsSubsetOf(a);   // True：是否為 a 的子集合
a.IntersectWith(b);                      // a 變成 {2, 3}（原地取交集）
```

**自訂比較規則**：兩者預設都用 `Equals` 與 `GetHashCode` 判斷「是否相同」。字串預設區分大小寫，一般 `class` 則是比較參考（`record` 是比較所有欄位）。需要不分大小寫等規則時，可以傳入 comparer：

```cs
var names = new[] { "tom", "TOM", "Amy" }.ToHashSet(StringComparer.OrdinalIgnoreCase);
Console.WriteLine(names.Count);                       // 2：tom 與 TOM 視為同一個

var lookup = people.ToDictionary(p => p.Name, StringComparer.OrdinalIgnoreCase);
Console.WriteLine(lookup["tom"].City);                // Taipei：用小寫也找得到
```

**實務例子**：搭配資料庫查詢時，常用這兩個方法先把資料整理成「好查」的形狀。

```cs
// 把 Id 對應到名稱，方便快速查找並填入 DTO（EF Core 的非同步版本）
var categoryNames = await db.Categories
    .Where(c => categoryIds.Contains(c.Id))
    .ToDictionaryAsync(c => c.Id, c => c.Name);

// 提取不重複的 Id 集合，用於後續比對
HashSet<long> targetIds = orderItems.Select(i => i.ProductId).ToHashSet();

// 這裡的 Contains 查詢是 O(1)
var filteredProducts = allProducts.Where(p => targetIds.Contains(p.Id)).ToList();
```

**和 JavaScript / TypeScript 的對應概念：**

| C# | 前端對應 |
| --- | --- |
| `ToDictionary` | 把陣列轉成以 id 為 key 的物件：`Object.fromEntries(list.map(x => [x.id, x]))`，或用 `Map` |
| `ToHashSet` | 把陣列轉成不重複的 `Set`：`const set = new Set(list)` |

**該選哪一個？**

| 你的需求 | 選擇 |
| --- | --- |
| 「我要用 A 找 B」：用 Id、Name 等 Key 快速取回「完整的物件」 | `ToDictionary` |
| 「我只想知道 A 在不在清單裡」（白名單、已處理過的 Id） | `ToHashSet` |
| 一個 Key 對應多筆資料 | `ToLookup`，或 `GroupBy` + `ToDictionary` |
| 只需要「去重」，結果只走訪一次 | `Distinct()`（不需要特地建立 HashSet） |
| 需要反覆判斷「是否存在」 | `ToHashSet`，比對 `List` 反覆呼叫 `Contains`（O(n)）快得多 |
| 比較兩份名單的交集、差集、子集 | `ToHashSet` + `IntersectWith`、`ExceptWith`、`IsSubsetOf` |

::: tip
兩者都是「立即執行」的方法，呼叫當下就會走訪整個序列並建立雜湊表，建立成本是 O(n)。所以只有在「之後會查詢很多次」時，轉換才划算；如果只查一次，直接用 `Any` 或 `Contains` 就好。
:::

### 取值與判斷

這一類方法會「結束」LINQ 流水線，回傳的是單一值而不是集合。挑選 `First` 還是 `Single` 的關鍵，是你對「資料筆數」有什麼預期：

| 你的預期 | 使用方法 | 找不到時 | 超過一筆時 |
| --- | --- | --- | --- |
| 可能有多筆，只要第一筆 | `FirstOrDefault` | 回傳預設值 | 回傳第一筆 |
| 一定至少有一筆 | `First` | 拋出 `InvalidOperationException` | 回傳第一筆 |
| 最多只有一筆（如用 Id 查詢） | `SingleOrDefault` | 回傳預設值 | 拋出例外 |
| 一定剛好一筆 | `Single` | 拋出例外 | 拋出例外 |

`Single` 的價值在於「幫你驗證資料的唯一性」：如果資料不唯一，代表程式或資料出了問題，讓它立刻拋例外比默默回傳第一筆更安全。

| 方法 | 說明 |
| --- | --- |
| `First()` / `FirstOrDefault()` | 第一筆；找不到時前者丟例外、後者回傳預設值 |
| `Single()` / `SingleOrDefault()` | 確定只有一筆；多筆時兩者都丟例外，沒有資料時前者丟例外、後者回傳預設值 |
| `Last()` / `LastOrDefault()` | 最後一筆 |
| `Any()` | 是否至少一筆符合（判斷是否有資料建議用它，不要用 `Count() > 0`） |
| `All()` | 是否全部符合 |
| `Contains()` | 是否包含某值 |
| `Count()` / `Sum()` / `Average()` / `Min()` / `Max()` | 統計 |
| `MinBy()` / `MaxBy()` | 依某欄位找出最小 / 最大的物件 (.NET 6) |

```cs
var tom = people.FirstOrDefault(p => p.Name == "Tom");
bool anyMinor = people.Any(p => p.Age < 18);
int totalCount = people.Count();
int totalAge = people.Sum(p => p.Age);
double avg = people.Average(p => p.Age);
var oldest = people.MaxBy(p => p.Age);
```

::: warning
`FirstOrDefault` 找不到時回傳的是 `default(T)`：參考型別（class、record）是 `null`，`int` 是 `0`，結構是全部欄位歸零。取到結果後要先確認是否為 `null`，不然會出現 `NullReferenceException`。
:::

```cs
var tom = people.FirstOrDefault(p => p.Name == "Tom");
Console.WriteLine(tom?.Age);                 // 用 ?. 避免 NullReferenceException

// .NET 6+：可以自訂「找不到」時的預設值
var who = people.FirstOrDefault(
    p => p.Age > 100,
    new Person("Nobody", 0, "-"));

// 空集合呼叫 Max / Min / Average 會拋出 InvalidOperationException
var empty = new List<int>();
// int bad = empty.Max();                    // ❌
int max = empty.DefaultIfEmpty(0).Max();     // ✅ 回傳 0
// 註：Sum() 與 Count() 對空集合是安全的，會回傳 0
```

### 分組 GroupBy

GroupBy 會依「鍵」把資料分成好幾堆，每一堆的型態是 `IGrouping<TKey, TElement>`：它本身就是一個集合（可以繼續用 LINQ 處理），同時多了一個 `.Key` 屬性。以範例資料來看，分組後長這樣：

```txt
Taipei    → [ Tom, Amy ]
Taichung  → [ Bob ]
Kaohsiung → [ Cathy ]
```

因此在 `.Select(g => ...)` 裡面，`g` 就是「一整堆」，可以呼叫 `g.Count()`、`g.Average(...)`、`g.Max(...)`，這也是 GroupBy 能做統計報表的原因。

```cs
var byCity = people
    .GroupBy(p => p.City)
    .Select(g => new
    {
        City = g.Key,
        Count = g.Count(),
        AvgAge = g.Average(p => p.Age)
    });

foreach (var g in byCity)
{
    Console.WriteLine($"{g.City}: {g.Count} 人，平均 {g.AvgAge:F1} 歲");
}
```

執行結果：

```txt
Taipei: 2 人，平均 21.0 歲
Taichung: 1 人，平均 30.0 歲
Kaohsiung: 1 人，平均 22.0 歲
```

**用多個欄位分組**：把鍵改成匿名型別即可（匿名型別會逐一比較每個屬性）。

```cs
var byCityAndAdult = people
    .GroupBy(p => new { p.City, IsAdult = p.Age >= 18 })
    .Select(g => new { g.Key.City, g.Key.IsAdult, Count = g.Count() });
```

### 分頁與去重

分頁就是「跳過前面幾筆，再取固定幾筆」，公式為 `Skip((page - 1) * size).Take(size)`。

::: warning
分頁前一定要先 `OrderBy`。沒有排序的話，資料來源不保證每次回傳的順序一致（資料庫尤其如此），翻頁時就可能出現資料重複或遺漏。
:::

```cs
int page = 2, size = 10;
var pageData = people.OrderBy(p => p.Name).Skip((page - 1) * size).Take(size);

var cities = people.Select(p => p.City).Distinct();
var topTwo = people.OrderByDescending(p => p.Age).Take(2);
```

`Distinct()` 預設比較「相等性」：`record` 有內建的值相等（所有欄位都相同才算重複），但一般 `class` 預設是比較「參考」，結果常常不如預期。這時改用 .NET 6 的 `DistinctBy` 指定要比較的欄位：

```cs
// 依 City 去重：每個城市只留下第一筆
var onePerCity = people.DistinctBy(p => p.City);
```

### 展平、合併、關聯

這一節的範例需要用到下面的資料（後面的進階篇與練習也會使用）：

```cs
public record Article(string Title, List<string> Tags);
public record Customer(int Id, string Name);
public record Order(int Id, int CustomerId, decimal Total);

var articles = new List<Article>
{
    new("LINQ 入門", new() { "C#", "LINQ" }),
    new("EF Core 筆記", new() { "C#", "資料庫" }),
};
var customers = new List<Customer> { new(1, "Tom"), new(2, "Amy"), new(3, "Bob") };
var orders = new List<Order> { new(100, 1, 500m), new(101, 1, 300m), new(102, 2, 200m) };
```

**Select 與 SelectMany 的差別**：`Select` 是「一對一」，每篇文章對應一個 `List<string>`，結果是巢狀的；`SelectMany` 是「一對多再攤平」，把所有 List 的內容倒進同一個序列。

```cs
var nested = articles.Select(a => a.Tags);       // IEnumerable<List<string>>：[[C#, LINQ], [C#, 資料庫]]
var flat   = articles.SelectMany(a => a.Tags);   // IEnumerable<string>：C#, LINQ, C#, 資料庫
```

```cs
// SelectMany：展平巢狀集合
var allTags = articles.SelectMany(a => a.Tags);

// Join：內部關聯
var joined = orders.Join(
    customers,
    o => o.CustomerId,
    c => c.Id,
    (o, c) => new { c.Name, o.Total });

// ToDictionary / Zip / Concat / Union / Except / Intersect
var dict = people.ToDictionary(p => p.Name, p => p.Age);
```

**Join 是「內部關聯」(Inner Join)**：兩邊的 Key 都對得上才會出現在結果。上面的範例結果是 Tom 500、Tom 300、Amy 200；Bob 沒有任何訂單，所以不會出現。想保留 Bob 要用「左外部關聯」，見進階篇。

### 集合運算

以 `{1, 2}` 與 `{2, 3}` 為例：

| 方法 | 意義 | 結果 |
| --- | --- | --- |
| `Concat` | 串接，保留重複 | 1, 2, 2, 3 |
| `Union` | 聯集，自動去重 | 1, 2, 3 |
| `Intersect` | 交集 | 2 |
| `Except` | 差集：前者有、後者沒有 | 1 |
| `Zip` | 兩個序列一對一配對成 tuple | (1, 2), (2, 3) |

**交集範例**：找出同時喜歡蘋果和香蕉的人。

```cs
// 喜歡蘋果的人
List<string> appleLovers = new List<string> { "Alice", "Bob", "Charlie", "David" };

// 喜歡香蕉的人
List<string> bananaLovers = new List<string> { "Bob", "David", "Eve", "Frank" };

// 找出兩個集合的交集
var commonLovers = appleLovers.Intersect(bananaLovers);

Console.WriteLine("同時喜歡蘋果和香蕉的人：");
foreach (var person in commonLovers)
{
    Console.WriteLine(person);
}
// Bob
// David
```

**自訂比較器**：兩個員工清單是不同的物件實例，想找出「姓名和部門都相同」的員工時，可以實作 `IEqualityComparer<T>`：

```cs
public class Employee
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Department { get; set; }
}

// 實作 IEqualityComparer 來定義比較邏輯
public class EmployeeComparer : IEqualityComparer<Employee>
{
    public bool Equals(Employee x, Employee y)
    {
        // 比較 Name 和 Department 是否相同
        return x.Name == y.Name && x.Department == y.Department;
    }

    public int GetHashCode(Employee obj)
    {
        // 為了確保一致性，GetHashCode 應該基於 Equals 使用的屬性
        return obj.Name.GetHashCode() ^ obj.Department.GetHashCode();
    }
}

// 第一個員工清單
List<Employee> list1 = new List<Employee>
{
    new Employee { Id = 1, Name = "Alice", Department = "IT" },
    new Employee { Id = 2, Name = "Bob", Department = "HR" }
};

// 第二個員工清單
List<Employee> list2 = new List<Employee>
{
    new Employee { Id = 3, Name = "Bob", Department = "HR" }, // Bob 是共同的員工
    new Employee { Id = 4, Name = "Charlie", Department = "IT" }
};

// 使用 Intersect() 並提供自訂的比較器
var commonEmployees = list1.Intersect(list2, new EmployeeComparer());

Console.WriteLine("同時存在於兩個清單中的員工：");
foreach (var emp in commonEmployees)
{
    Console.WriteLine($"姓名：{emp.Name}, 部門：{emp.Department}");
}
// 姓名：Bob, 部門：HR
```

如果不想額外寫一個比較器類別，也可以組合 `Where` 與 `Any` 達到同樣的效果：

```cs
// 找出 list1 中，其「Name」和「Department」同時存在於 list2 的員工
var commonByAny = list1.Where(emp1 =>
    list2.Any(emp2 => emp2.Name == emp1.Name && emp2.Department == emp1.Department));
// 姓名：Bob, 部門：HR
```

### 查詢語法 (Query Syntax)

LINQ 有兩種寫法：**查詢語法**和 SQL 很像，熟悉 SQL 的人容易上手；**方法語法 (Method Syntax)** 使用擴充方法加 Lambda，功能更完整也最常用（並非所有操作都有對應的查詢關鍵字）。建議以方法語法為主。

```cs
// 查詢語法
var q = from p in people
        where p.Age >= 18
        orderby p.Name
        select p.Name;

// 方法語法（等價）
var m = people
    .Where(p => p.Age >= 18)
    .OrderBy(p => p.Name)
    .Select(p => p.Name);
```

Query Syntax 最後會被編譯器轉換成 Method Syntax，兩者效能相同。它的優勢在於遇到 `let`（保存中間結果）、多重 `from`、複雜 `join` 時可讀性較好：

```cs
var q2 = from p in people
         let isAdult = p.Age >= 18           // let：保存中間結果，後面可重複使用
         where isAdult
         group p by p.City into g
         select new { City = g.Key, Count = g.Count() };
```

`Skip`、`Take`、`Distinct`、`FirstOrDefault` 等方法沒有對應的查詢關鍵字，必須用括號包起來再接方法，因此實務上兩種語法常常混用，或乾脆全部用 Method Syntax。

### 查詢資料庫與 XML

**資料庫**：需要透過 ORM（例如 Entity Framework Core）。假設有一個代表資料庫連線的 `MyDbContext`，其中有 `DbSet<Employee>` 屬性：

```cs
using (var context = new MyDbContext())
{
    // LINQ 會把這個查詢轉成 SQL，再送到資料庫執行
    var itEmployees = context.Employees
        .Where(e => e.Department == "IT")
        .OrderBy(e => e.Name)
        .ToList(); // 呼叫 ToList() 才會真正執行查詢

    foreach (var employee in itEmployees)
    {
        Console.WriteLine($"姓名：{employee.Name}, 部門：{employee.Department}");
    }
}
```

::: tip
程式碼看起來和查詢 List 很像，但 **LINQ to Entities** 實際上會把 C# 程式碼翻譯成 SQL 指令送給資料庫，讓開發者不必撰寫複雜的 SQL。
:::

**XML**：使用 `System.Xml.Linq` 命名空間。假設 `employees.xml` 內容如下：

```xml
<Employees>
  <Employee Id="1">
    <Name>Alice</Name>
    <Department>IT</Department>
  </Employee>
  <Employee Id="2">
    <Name>Bob</Name>
    <Department>HR</Department>
  </Employee>
</Employees>
```

```cs
using System.Xml.Linq;

// 載入 XML 文件
XDocument doc = XDocument.Load("employees.xml");

// 查詢所有部門為 IT 的員工姓名
var itEmployeeNames = doc.Descendants("Employee")
    .Where(e => e.Element("Department").Value == "IT")
    .Select(e => e.Element("Name").Value);

foreach (var name in itEmployeeNames)
{
    Console.WriteLine($"IT 部門員工：{name}");
}
// IT 部門員工：Alice
```

用 `Descendants()` 取得所有 `<Employee>` 節點，接著用 `Where()` 過濾，最後用 `Select()` 取得需要的資料。

LINQ 也能拿來查詢檔案與字串，可以參考官方文件：

- [如何查詢檔案和目錄](https://learn.microsoft.com/zh-tw/dotnet/csharp/linq/how-to-query-files-and-directories)
- [如何查詢字串](https://learn.microsoft.com/zh-tw/dotnet/csharp/linq/how-to-query-strings)

### 延遲執行 (Deferred Execution)

這是 LINQ 最重要、也最容易出錯的觀念：==宣告查詢時，查詢變數存的只是「食譜」，不是「料理」==。只有在 `foreach`、`ToList()`、`Count()` 這類動作觸發走訪時，才會真正去執行。這也是為什麼下方範例中，在宣告查詢之後才加入的 Zoe 也會出現在結果裡。

```cs
var query = people.Where(p => p.Age >= 18);   // 這裡還沒執行
people.Add(new("Zoe", 40, "Taipei"));
var list = query.ToList();                    // 到這裡才執行，會包含 Zoe
```

::: warning
同一個延遲查詢重複走訪會重複執行；若資料來自資料庫，要留意何時為 `IQueryable`（轉成 SQL）、何時會變成記憶體內的 `IEnumerable`。
:::

#### 哪些方法是延遲執行？哪些是立即執行？

| 類型 | 方法 | 判斷方式 |
| --- | --- | --- |
| 延遲執行（串流） | `Where`、`Select`、`SelectMany`、`Skip`、`Take`、`Concat`、`Zip` | 走訪時「一筆進、一筆出」，不需要先讀完全部資料 |
| 延遲執行（需緩衝） | `OrderBy`、`GroupBy`、`Reverse`、`Join` | 吐出第一筆之前，必須先讀完資料（`Join` 是先讀完第二個序列） |
| 立即執行 | `ToList`、`ToArray`、`ToDictionary`、`ToHashSet`、`Count`、`Sum`、`Max`、`First`、`Any`、`All`、`Contains`、`foreach` | 回傳的不是 `IEnumerable<T>`，而是具體集合或單一值 |

一個快速判斷的方法：**回傳型態是 `IEnumerable<T>`（或 `IOrderedEnumerable<T>`）的通常是延遲執行**；回傳具體集合或單一值的就是立即執行。

#### 陷阱 1：多重列舉 (Multiple Enumeration)

同一個延遲查詢被走訪幾次，就會「重新執行」幾次，如果查詢背後是資料庫或耗時運算，會造成嚴重的效能問題。

```cs
var query = people.Where(p =>
{
    Console.WriteLine($"檢查 {p.Name}");
    return p.Age >= 18;
});

int count = query.Count();     // 走訪一次：印出 4 次「檢查」
var first = query.First();     // 又重新走訪一次（找到第一筆符合者就停止）

// ✅ 需要重複使用結果時，先「實體化」成 List，只執行一次
var adults = query.ToList();
int count2 = adults.Count;
var first2 = adults.First();
```

#### 陷阱 2：捕獲變數 (Captured Variable)

Lambda 捕獲的是「變數本身」，不是當下的「值」。由於查詢是延遲執行，執行時會讀到變數最新的值。

```cs
int minAge = 18;
var q = people.Where(p => p.Age >= minAge);

minAge = 25;                       // 在查詢「執行前」修改了被捕獲的變數
Console.WriteLine(q.Count());      // 以 25 計算：Tom(25)、Bob(30) → 2
```

## LINQ 進階

以下內容假設你已經熟悉上面的基礎用法。建議依序閱讀：先理解 `IQueryable` 與 EF Core 的差異（實務上最重要），再學習各種進階運算子與效能技巧。

### IEnumerable 與 IQueryable（運算式樹）

這是 LINQ 最核心的進階觀念，也是 LINQ to Objects 與 EF Core 行為差異的根源。

| | `IEnumerable<T>` | `IQueryable<T>` |
| --- | --- | --- |
| Lambda 型態 | `Func<T, bool>`（已編譯的委派） | `Expression<Func<T, bool>>`（運算式樹） |
| 本質 | 一段「可以直接執行的程式」 | 一棵「描述程式的資料結構」 |
| 執行位置 | 記憶體內（C# 程式） | 由 Provider 翻譯後執行（如 EF Core 翻成 SQL） |
| 命名空間 | `System.Collections.Generic` | `System.Linq` |

```cs
using System.Linq.Expressions;

Func<Person, bool> f = p => p.Age >= 18;                  // 委派：只能執行，看不到內容
Expression<Func<Person, bool>> e = p => p.Age >= 18;      // 運算式樹：可以被「讀取、分析、翻譯」

Console.WriteLine(e.Body);     // 輸出：(p.Age >= 18)
```

正因為 `IQueryable` 保留了「你想做什麼」的完整描述，EF Core 才能把它翻成 `WHERE Age >= 18` 的 SQL。一旦轉成 `IEnumerable`（例如呼叫了 `ToList()` 或 `AsEnumerable()`），之後的條件就都在記憶體內執行了。

```cs
// ✅ 在資料庫端篩選：SQL 只撈出需要的資料
var good = db.People.Where(p => p.Age >= 18).ToList();

// ❌ 過早 ToList()：先把整張資料表載入記憶體，才在 C# 篩選
var bad = db.People.ToList().Where(p => p.Age >= 18).ToList();

// ❌ 自訂方法無法翻譯成 SQL：EF Core 會在執行時拋出 InvalidOperationException
var bad2 = db.People.Where(p => MyCustomCheck(p)).ToList();
```

**動態組合查詢**：利用 `IQueryable` 延遲執行的特性，可以依條件逐步加上篩選，最後只送出一次 SQL。這是做「搜尋表單」的標準寫法。

```cs
IQueryable<Person> query = db.People;

if (!string.IsNullOrEmpty(city))
    query = query.Where(p => p.City == city);

if (minAge.HasValue)
    query = query.Where(p => p.Age >= minAge.Value);

var result = await query.OrderBy(p => p.Name).ToListAsync();   // 到這裡才送出 SQL
```

::: warning
記憶體內的字串比較 `==` 預設區分大小寫；但資料庫（例如 SQL Server）是否區分大小寫，取決於欄位的定序 (Collation)。同樣一段 LINQ，在兩種環境下結果可能不同，要特別留意。
:::

### EF Core 常見的效能陷阱

```cs
// ❌ N+1 問題：1 次查詢客戶 + 每位客戶再各查 1 次訂單
foreach (var c in db.Customers.ToList())
    Console.WriteLine(c.Orders.Count);        // 若啟用延遲載入，每一圈都會打一次資料庫

// ✅ 用 Include 一次帶出關聯資料；唯讀查詢加上 AsNoTracking 可省下追蹤變更的成本
var customers = db.Customers
    .Include(c => c.Orders)
    .AsNoTracking()
    .ToList();

// ✅✅ 只需要統計結果時，直接在資料庫端投影，不要把整個物件撈回來
var summary = db.Customers
    .Select(c => new
    {
        c.Name,
        OrderCount = c.Orders.Count,
        Total = c.Orders.Sum(o => o.Total)
    })
    .ToList();
```

| 原則 | 說明 |
| --- | --- |
| 盡早 `Where`、盡晚 `ToList` | 讓資料庫完成篩選，不要先載入再過濾 |
| 用 `Select` 只取需要的欄位 | 少傳輸資料，也不會觸發不必要的追蹤 |
| 唯讀查詢加 `AsNoTracking()` | 避免 `DbContext` 追蹤每個實體的開銷 |
| 避免在迴圈內查詢資料庫 | 改用 `Include`、`Contains` 或一次性查詢 |

### 左外部關聯 (Left Join)

前面的 `Join` 是內部關聯，Bob 沒有訂單就會消失。要保留所有客戶，需要 `GroupJoin` 搭配 `DefaultIfEmpty`：

```cs
var leftJoin = customers
    .GroupJoin(
        orders,
        c => c.Id,
        o => o.CustomerId,
        (c, os) => new { c, os })                 // 每位客戶對應「一組」訂單（可能是空的）
    .SelectMany(
        x => x.os.DefaultIfEmpty(),               // 空的就補一筆 null，才不會被丟掉
        (x, o) => new { x.c.Name, Total = o?.Total ?? 0m });

// 結果：Tom 500、Tom 300、Amy 200、Bob 0
```

同樣的邏輯用 Query Syntax 會更直覺：

```cs
var leftJoin2 =
    from c in customers
    join o in orders on c.Id equals o.CustomerId into g
    from sub in g.DefaultIfEmpty()
    select new { c.Name, Total = sub?.Total ?? 0m };
```

在 .NET 10 之後，可以直接使用內建的 `LeftJoin` 與 `RightJoin`，不用再寫上面那一長串：

```cs
var leftJoin3 = customers.LeftJoin(
    orders,
    c => c.Id,
    o => o.CustomerId,
    (c, o) => new { c.Name, Total = o?.Total ?? 0m });
```

### 近年新增的實用方法

| 方法 | 版本 | 用途 |
| --- | --- | --- |
| `MinBy` / `MaxBy` | .NET 6 | 依欄位找出最小／最大的「物件」 |
| `DistinctBy` / `UnionBy` / `IntersectBy` / `ExceptBy` | .NET 6 | 指定欄位做去重與集合運算 |
| `Chunk` | .NET 6 | 切成固定大小的批次 |
| `Take(Range)` | .NET 6 | 搭配 `^` 與 `..` 取範圍 |
| `CountBy` / `AggregateBy` / `Index` | .NET 9 | 簡化分組統計與取得索引 |
| `LeftJoin` / `RightJoin` | .NET 10 | 內建左／右外部關聯 |

```cs
// Chunk：批次處理（批次寫入資料庫、API 有筆數上限時很好用）
foreach (var batch in Enumerable.Range(1, 10).Chunk(4))
    Console.WriteLine(string.Join(",", batch));    // 1,2,3,4 / 5,6,7,8 / 9,10

// Take 搭配 Range：取最後 2 筆
var last2 = people.Take(^2..);

// CountBy (.NET 9)：一行完成「分組 + 計數」
foreach (var (city, count) in people.CountBy(p => p.City))
    Console.WriteLine($"{city}: {count}");

// AggregateBy (.NET 9)：分組後自訂累計（這裡是各城市的年齡總和）
var ageSum = people.AggregateBy(p => p.City, seed: 0, (sum, p) => sum + p.Age);

// Index (.NET 9)：同時取得索引與元素
foreach (var (index, p) in people.Index())
    Console.WriteLine($"{index}: {p.Name}");
```

**`Aggregate`：自訂累計 (reduce / fold)**。其他統計方法（`Sum`、`Max`…）都可以視為它的特例：

```cs
// 第一個參數是初始值，Lambda 的 acc 是「目前累計的結果」，x 是「目前這一筆」
int sum = new[] { 1, 2, 3, 4 }.Aggregate(0, (acc, x) => acc + x);      // 10

// 串接字串其實用 string.Join 更有效率，這裡僅示範 Aggregate 的運作
string csv = people.Select(p => p.Name).Aggregate((a, b) => $"{a},{b}");   // Tom,Amy,Bob,Cathy
```

### 自訂 LINQ 擴充方法與 yield return

LINQ 的延遲執行，底層就是靠 `yield return` 實作的。編譯器會把含有 `yield` 的方法轉成「狀態機」，每次要資料時才執行到下一個 `yield return`。

```cs
public static class MyLinqExtensions
{
    // 自訂運算子：每 n 筆取 1 筆
    public static IEnumerable<T> EveryNth<T>(this IEnumerable<T> source, int n)
    {
        // 參數檢查放在「外層」：呼叫時就立刻驗證
        ArgumentNullException.ThrowIfNull(source);
        ArgumentOutOfRangeException.ThrowIfLessThanOrEqual(n, 0);
        return Iterator(source, n);

        // 真正的迭代邏輯放在含 yield 的區域函式
        static IEnumerable<T> Iterator(IEnumerable<T> src, int step)
        {
            int i = 0;
            foreach (var item in src)
                if (i++ % step == 0)
                    yield return item;
        }
    }
}

// 使用：和內建的 LINQ 方法完全一樣，可以任意串接
var result = people.EveryNth(2).Select(p => p.Name);    // Tom、Bob
```

**為什麼要拆成兩個方法？** 含 `yield` 的方法在被走訪之前「一行程式碼都不會執行」，如果參數檢查寫在同一個方法內，傳入 `null` 時不會立刻出錯，要等到 `foreach` 才爆炸，除錯會非常困難。內建的 LINQ 方法也是用這個手法。

### 效能與記憶體技巧

| 情境 | 較差的寫法 | 建議寫法 | 原因 |
| --- | --- | --- | --- |
| 判斷是否有資料 | `query.Count() > 0` | `query.Any()` | `Any` 找到第一筆就停止，`Count` 要走完全部 |
| 找最大值的物件 | `OrderByDescending(...).First()` | `MaxBy(...)` | 排序是 O(n log n)，`MaxBy` 只需 O(n) |
| 重複判斷是否包含 | 對 `List` 反覆呼叫 `Contains` | 先 `ToHashSet()` 再查 | `List.Contains` 是 O(n)，`HashSet` 是 O(1) |
| 重複使用查詢結果 | 同一個查詢走訪多次 | 先 `ToList()` 實體化 | 避免重複執行（多重列舉） |
| 取得筆數 | 一律 `Count()` | 先試 `TryGetNonEnumeratedCount` | 能直接取得筆數時，可避免走訪整個序列 |

```cs
// 用 HashSet 當「白名單」：比對 N 筆資料只需 N 次 O(1) 查詢
var vip = new[] { "Tom", "Bob" }.ToHashSet();
var vipPeople = people.Where(p => vip.Contains(p.Name));

// 不走訪就能取得筆數的情況（例如 List、Array）
if (people.TryGetNonEnumeratedCount(out int n))
    Console.WriteLine($"共 {n} 筆（沒有走訪）");
```

::: tip
LINQ 為了可讀性，會產生額外的委派與迭代器物件，在每秒執行數百萬次的「熱點程式」中，改用 `for` 迴圈或 `Span<T>` 可能更快。但請不要過早最佳化：先用 BenchmarkDotNet 等工具量測，確認 LINQ 真的是瓶頸再改。
:::

### 非同步與平行處理

**EF Core 的非同步方法**：需要 `using Microsoft.EntityFrameworkCore;`，凡是「立即執行」的結尾方法都有對應的 Async 版本。記憶體內的 LINQ（LINQ to Objects）沒有這些方法，也不需要。

```cs
var adults = await db.People.Where(p => p.Age >= 18).ToListAsync();
bool exists = await db.People.AnyAsync(p => p.City == "Taipei");
var first = await db.People.FirstOrDefaultAsync(p => p.Name == "Tom");

// 以串流方式一筆一筆處理，不用一次把全部資料載入記憶體
await foreach (var p in db.People.AsNoTracking().AsAsyncEnumerable())
    Console.WriteLine(p.Name);
```

`IAsyncEnumerable<T>` 搭配 `await foreach` 是非同步資料流的標準寫法。對它使用 `Where`、`Select` 等運算子，.NET 10 起已內建；更早的版本需要安裝 NuGet 套件 `System.Linq.Async`。

**PLINQ（平行 LINQ）**：只要加上 `AsParallel()`，就能用多核心平行處理。

```cs
var primes = Enumerable.Range(1, 1_000_000)
    .AsParallel()
    .Where(IsPrime)           // 每一筆的運算量要夠大，平行才划算
    .ToList();
```

| 使用 PLINQ 的注意事項 | 說明 |
| --- | --- |
| 預設不保證順序 | 需要保持原順序時加上 `AsOrdered()`，但會犧牲部分效能 |
| 只適合 CPU 密集運算 | I/O 密集（網路、資料庫）請用 `async/await`，不要用 PLINQ |
| 工作量太小反而更慢 | 分配與合併工作本身有成本 |
| 小心執行緒安全 | Lambda 內不要寫入非 thread-safe 的共用集合（例如 `List<T>`） |

### 常見陷阱總整理

**1. 走訪時修改來源集合**

```cs
// ❌ 拋出 InvalidOperationException：Collection was modified
foreach (var p in people.Where(p => p.Age < 18))
    people.Remove(p);

// ✅ 直接用 RemoveAll
people.RemoveAll(p => p.Age < 18);

// ✅ 或先實體化，再逐筆刪除
foreach (var p in people.Where(p => p.Age < 18).ToList())
    people.Remove(p);
```

**2. `for` 迴圈變數被所有 Lambda 共用**

```cs
var queries = new List<IEnumerable<Person>>();
for (int i = 0; i < 3; i++)
    queries.Add(people.Where(p => p.Age > i * 10));    // ❌ 執行時 i 已經是 3，三個查詢條件全都是 > 30

for (int i = 0; i < 3; i++)
{
    int threshold = i * 10;                              // ✅ 每一圈都建立「新的」區域變數
    queries.Add(people.Where(p => p.Age > threshold));
}
```

**3. 在 `Select` 內寫有副作用的程式**

```cs
// ❌ 沒有呼叫 ToList() 或 foreach，這段程式永遠不會執行，也沒有任何錯誤訊息
people.Select(p => { Save(p); return p; });

// ✅ 有副作用的動作（存檔、寫入、送出）請用 foreach
foreach (var p in people)
    Save(p);
```

**4. 排序的穩定性**：`OrderBy` / `ThenBy` 是「穩定排序」，排序鍵相同的元素會保持原本的相對順序；但 `List<T>.Sort()` 不是穩定排序。需要保留原順序時，請用 `OrderBy`。

### 綜合練習

下列題目都使用本頁的 `people`、`customers`、`orders`、`articles` 資料。建議先自己寫寫看，再展開對照解答。

::: details 練習 1：找出每個城市中年紀最大的人

```cs
// GroupBy + MaxBy
var q1 = people
    .GroupBy(p => p.City)
    .Select(g => new { City = g.Key, Oldest = g.MaxBy(p => p.Age)!.Name });
// Taipei: Tom、Taichung: Bob、Kaohsiung: Cathy
```

:::

::: details 練習 2：計算每位客戶的訂單總額（沒有訂單顯示 0），依總額由高到低排序

```cs
// GroupJoin 保留沒有訂單的客戶；空集合的 Sum 會回傳 0
var q2 = customers
    .GroupJoin(orders, c => c.Id, o => o.CustomerId,
        (c, os) => new { c.Name, Total = os.Sum(o => o.Total) })
    .OrderByDescending(x => x.Total);
// Tom 800、Amy 200、Bob 0
```

:::

::: details 練習 3：統計所有文章標籤的出現次數，由多到少排序

```cs
// SelectMany 展平 → GroupBy 統計 → 排序
var q3 = articles
    .SelectMany(a => a.Tags)
    .GroupBy(t => t)
    .Select(g => new { Tag = g.Key, Count = g.Count() })
    .OrderByDescending(x => x.Count);
// C# 2、LINQ 1、資料庫 1

// .NET 9 可以簡化成：
// articles.SelectMany(a => a.Tags).CountBy(t => t).OrderByDescending(kv => kv.Value)
```

:::

::: details 練習 4：依年齡由大到小排序，取第 2 頁（每頁 2 筆）

```cs
// 分頁一定要先排序
var q4 = people.OrderByDescending(p => p.Age).Skip(2).Take(2);
// Cathy(22)、Amy(17)
```

:::

## LINQ 速查表

| 我想要… | 使用 |
| --- | --- |
| 篩選符合條件的資料 | `Where` |
| 轉換資料的形狀、只取部分欄位 | `Select` |
| 把巢狀集合展平 | `SelectMany` |
| 排序（多重排序） | `OrderBy` + `ThenBy` |
| 分組統計 | `GroupBy`（簡單計數用 `CountBy`） |
| 取第一筆／確認唯一一筆 | `FirstOrDefault`／`SingleOrDefault` |
| 判斷是否有、是否全部符合 | `Any`／`All` |
| 找出最大（小）值的那一筆物件 | `MaxBy`／`MinBy` |
| 分頁 | `OrderBy` + `Skip` + `Take` |
| 依欄位去重 | `DistinctBy` |
| 兩個集合做關聯 | `Join`（內部）／`GroupJoin` + `DefaultIfEmpty`（左外部） |
| 批次處理 | `Chunk` |
| 需要 Key 對應多筆資料 | `ToLookup` |
| 只需要快速判斷「是否存在」 | `ToHashSet` |
