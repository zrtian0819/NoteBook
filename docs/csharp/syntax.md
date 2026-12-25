# C# 語法基礎

- [C# 官方文件](https://learn.microsoft.com/zh-tw/dotnet/csharp/)

## 基礎語法與資料型別

### 程式基本結構

```cs
using System;

namespace MyApp;   // file-scoped namespace (C# 10)

class Program
{
    static void Main(string[] args)
    {
        Console.WriteLine("Hello, C#!");
    }
}
```

### 內建資料型別

| 分類 | 型別 | 說明 |
| --- | --- | --- |
| 整數 | `byte`、`short`、`int`、`long` | `int` 最常用，32 位元 |
| 浮點數 | `float`、`double`、`decimal` | 金額計算請用 `decimal` |
| 布林 | `bool` | `true` / `false` |
| 字元 | `char` | 單一字元，用單引號 |
| 字串 | `string` | 參考型別，不可變 (immutable) |
| 萬用 | `object` | 所有型別的基底 |

### 變數與常數

```cs
int age = 20;
double height = 175.5;
decimal money = 100.25m;     // decimal 要加 m
float f = 1.5f;              // float 要加 f
long big = 10000000000L;     // long 要加 L
bool isOk = true;
char c = 'A';
string name = "Tom";

var count = 10;              // 編譯器推斷為 int（仍是強型別）
const double Pi = 3.14159;   // 編譯期常數，不可修改
```

### 字串操作

```cs
string name = "Tom";
int age = 20;

// 字串插值（最常用）
string s1 = $"我是 {name}，今年 {age} 歲";

// 格式化
string s2 = $"價格：{1234.5:N2}";     // 1,234.50

// 逐字字串（反斜線不用跳脫）
string path = @"C:\Users\Tom";

// 原始字串常值 (C# 11)
string json = """
    { "name": "Tom" }
    """;
```

### 型別轉換

```cs
// 隱含轉換（小 → 大，安全）
int n = 10;
long l = n;

// 明確轉換（大 → 小，可能遺失資料）
double d = 3.9;
int i = (int)d;               // 3，小數直接捨去

// 字串轉數字
int a = int.Parse("123");                 // 格式錯誤會丟例外
bool ok = int.TryParse("abc", out int b); // 推薦，失敗回傳 false
int c = Convert.ToInt32("456");

// 轉字串
string s = 123.ToString();
```

### Nullable 與 Null 運算子

```cs
int? x = null;                // Nullable 值型別
string? name = null;          // Nullable 參考型別 (C# 8+)

int y = x ?? 0;               // null 合併：x 為 null 就用 0
name ??= "Guest";             // 為 null 才指派
int? len = name?.Length;      // null 條件：name 為 null 就回傳 null
int real = x.GetValueOrDefault();
```

### 列舉 enum

```cs
enum Status { Pending = 0, Running = 1, Done = 2 }

Status st = Status.Running;
int v = (int)st;                          // 1
Status s2 = (Status)2;                    // Done
Status s3 = Enum.Parse<Status>("Done");
```

### 值型別 vs 參考型別

| | 值型別 | 參考型別 |
| --- | --- | --- |
| 例子 | `int`、`bool`、`struct`、`enum` | `class`、`string`、`array`、`delegate` |
| 儲存 | 變數直接存值 | 變數存記憶體位址 |
| 指派 | 複製一份值 | 複製參考（指向同一物件） |
| 預設值 | `0` / `false` | `null` |

## 運算子與流程控制

### 常用運算子

| 類型 | 運算子 | 備註 |
| --- | --- | --- |
| 算術 | `+` `-` `*` `/` `%` `++` `--` | 整數相除會捨去小數：`7 / 2 = 3` |
| 比較 | `==` `!=` `>` `<` `>=` `<=` | 回傳 `bool` |
| 邏輯 | `&&` `\|\|` `!` | `&&`、`\|\|` 有短路求值 |
| 位元 | `&` `\|` `^` `~` `<<` `>>` | 權限旗標常用 |
| 指派 | `=` `+=` `-=` `*=` `/=` `??=` | |
| 三元 | `條件 ? 值A : 值B` | |
| Null 相關 | `??` `?.` `?[]` | 見 [Nullable 與 Null 運算子](#nullable-與-null-運算子) |

```cs
int a = 7, b = 2;
Console.WriteLine(a / b);          // 3
Console.WriteLine(a / (double)b);  // 3.5
Console.WriteLine(a % b);          // 1

string result = a > b ? "大" : "小";
```

### if / else

```cs
int score = 85;

if (score >= 90)
{
    Console.WriteLine("A");
}
else if (score >= 80)
{
    Console.WriteLine("B");
}
else
{
    Console.WriteLine("C");
}
```

### switch 陳述式

```cs
switch (day)
{
    case DayOfWeek.Saturday:
    case DayOfWeek.Sunday:
        Console.WriteLine("假日");
        break;               // 每個 case 都要 break / return
    default:
        Console.WriteLine("上班日");
        break;
}
```

### switch 運算式 (C# 8+)

```cs
string level = score switch
{
    >= 90 => "A",
    >= 80 => "B",
    >= 60 => "C",
    _     => "F"        // _ 代表其他所有情況
};
```

### 迴圈

```cs
// for
for (int i = 0; i < 5; i++)
{
    Console.WriteLine(i);
}

// foreach：走訪集合（最常用）
var names = new List<string> { "A", "B", "C" };
foreach (var n in names)
{
    Console.WriteLine(n);
}

// while：先判斷再執行
int k = 0;
while (k < 3)
{
    k++;
}

// do-while：至少執行一次
do
{
    k--;
} while (k > 0);
```

### 跳出控制

| 關鍵字 | 作用 |
| --- | --- |
| `break` | 跳出整個迴圈 / switch |
| `continue` | 略過本次，進入下一圈 |
| `return` | 結束整個方法 |
| `goto` | 跳到標籤（幾乎不用） |

```cs
foreach (var n in Enumerable.Range(1, 10))
{
    if (n % 2 == 0) continue;   // 跳過偶數
    if (n > 7) break;           // 大於 7 就停
    Console.WriteLine(n);       // 1 3 5 7
}
```

::: tip 走訪時不要修改集合
`foreach` 迴圈中不能修改正在走訪的集合（新增 / 刪除元素會丟 `InvalidOperationException`），需要時改用 `for` 倒著跑，或先 `ToList()` 複製一份。
:::

## 方法與參數

### 方法基本寫法

```cs
// 存取修飾詞 + 回傳型別 + 方法名稱 + 參數
public static int Add(int a, int b)
{
    return a + b;
}

// 運算式主體 (expression-bodied)
public static int Multiply(int a, int b) => a * b;

// 無回傳值
public static void Hello(string name) => Console.WriteLine($"Hello {name}");
```

### 可選參數與具名參數

```cs
static void Greet(string name, string greeting = "Hello")
{
    Console.WriteLine($"{greeting}, {name}");
}

Greet("Tom");                          // Hello, Tom
Greet("Tom", "Hi");                    // Hi, Tom
Greet(greeting: "Yo", name: "Tom");    // 具名參數，順序可自由調換
```

### params 可變參數

```cs
static int Sum(params int[] nums)
{
    int total = 0;
    foreach (var n in nums) total += n;
    return total;
}

Sum(1, 2, 3, 4);    // 10
```

### ref / out / in

| 關鍵字 | 傳入前需初始化 | 方法內要賦值 | 用途 |
| --- | --- | --- | --- |
| `ref` | 是 | 否 | 以參考傳遞，可讀可寫 |
| `out` | 否 | 是 | 多個回傳值，如 `TryParse` |
| `in` | 是 | 不可修改 | 大型 struct 避免複製，唯讀 |

```cs
static void Swap(ref int a, ref int b)
{
    (a, b) = (b, a);
}

static bool TryDivide(int a, int b, out int result)
{
    if (b == 0) { result = 0; return false; }
    result = a / b;
    return true;
}

int x = 1, y = 2;
Swap(ref x, ref y);                          // x=2, y=1
if (TryDivide(10, 2, out var r)) Console.WriteLine(r);   // 5
```

### 方法多載 (Overload)

同名方法，參數「型別或數量」不同（只有回傳型別不同不算）。

```cs
static int Max(int a, int b) => a > b ? a : b;
static double Max(double a, double b) => a > b ? a : b;
static int Max(int a, int b, int c) => Max(Max(a, b), c);
```

### 回傳多個值：Tuple

```cs
static (int Min, int Max) GetRange(int[] arr)
{
    return (arr.Min(), arr.Max());
}

var (min, max) = GetRange(new[] { 3, 1, 9 });   // 解構
var range = GetRange(new[] { 3, 1, 9 });
Console.WriteLine(range.Min);                   // 1
```

### 區域函式 (Local Function)

```cs
static int Factorial(int n)
{
    return Calc(n);

    int Calc(int x) => x <= 1 ? 1 : x * Calc(x - 1);   // 只在此方法內可見
}
```

### 擴充方法 (Extension Method)

不修改原類別，替既有型別「加方法」。必須在 static class 中、第一個參數加 `this`。

```cs
public static class StringExtensions
{
    public static bool IsEmail(this string s) => s.Contains('@');

    public static string Truncate(this string s, int max)
        => s.Length <= max ? s : s[..max] + "...";
}

bool ok = "a@b.com".IsEmail();       // 像內建方法一樣呼叫
string t = "HelloWorld".Truncate(5); // Hello...
```

::: tip LINQ 也是擴充方法
LINQ 的 `Where`、`Select` 等方法本質上都是 `IEnumerable<T>` 的擴充方法。
:::
