# C# 物件導向

- [C# 物件導向程式設計（官方文件）](https://learn.microsoft.com/zh-tw/dotnet/csharp/fundamentals/tutorials/oop)

## 類別與物件

### 類別基本結構

**類別（Class）** 是藍圖，**物件（Object）** 是照著藍圖建立出來的實體。

```cs
public class Person
{
    // 欄位 (field)：通常 private，底線開頭
    private int _age;

    // 自動屬性
    public string Name { get; set; } = "";

    // 完整屬性：封裝私有欄位，可加驗證邏輯
    public int Age
    {
        get => _age;
        set
        {
            if (value < 0) throw new ArgumentOutOfRangeException(nameof(value));
            _age = value;
        }
    }

    // init-only：只能在建構或初始化時設定，之後不可再改 (C# 9)
    public string Id { get; init; } = "";

    // 唯讀屬性
    public bool IsAdult => Age >= 18;

    // 建構子多載與串接
    public Person() { }
    public Person(string name, int age)
    {
        Name = name;
        Age = age;
    }
    public Person(string name) : this(name, 0) { }

    // 方法
    public void SayHi() => Console.WriteLine($"我是 {Name}");
    public void CelebrateBirthday() => Age++;
}
```

建立物件：

```cs
var p = new Person("Tom", 20) { Id = "A01" };   // 物件初始化器
var p2 = new Person { Name = "Amy", Age = 18 };
```

存取修飾詞（`public`、`private`、`protected` 等）的可存取範圍，請看 [C# 基礎概念的存取修飾詞](./basics#存取修飾詞)。

### `static` 靜態成員

```cs
public class Counter
{
    public static int Total;              // 屬於類別，所有物件共用
    public static void Reset() => Total = 0;

    static Counter() { }                  // 靜態建構子，只執行一次
}

Counter.Total++;                          // 不需要 new

public static class MathHelper { }        // 靜態類別：不能 new，只放工具方法
```

### `readonly` 與 `const`

| | `const` | `readonly` |
| --- | --- | --- |
| 賦值時機 | 宣告時（編譯期） | 宣告或建構子內（執行期） |
| 可用型別 | 內建基本型別、`string`、`enum` | 任何型別 |
| 隱含 `static` | 是 | 否 |

### `record`（資料型別，C# 9）

```cs
public record PersonDto(string Name, int Age);

var a = new PersonDto("Tom", 20);
var b = new PersonDto("Tom", 20);
Console.WriteLine(a == b);              // True：以「值」比較

var c = a with { Age = 21 };            // 複製並修改部分屬性
Console.WriteLine(a);                   // PersonDto { Name = Tom, Age = 20 }
```

### `struct` vs `class`

| | `class` | `struct` |
| --- | --- | --- |
| 型別 | 參考型別 | 值型別 |
| 繼承 | 可以 | 不行（可實作 `interface`） |
| 預設值 | `null` | 欄位全為預設值 |
| 適用情境 | 一般物件、有行為的實體 | 小型、不可變的資料（如座標） |

### `partial` 與 `this`

```cs
public partial class Order { }    // 同一個類別可拆成多個檔案（常見於自動產生程式碼）

public class Point
{
    public int X { get; }
    public Point(int x) { this.X = x; }          // this 指向目前物件
    public Point() : this(0) { }                 // 呼叫另一個建構子
}
```

## 物件導向的四大核心概念

在 C# 中進行物件導向程式設計（Object-Oriented Programming，OOP）主要圍繞著四個核心概念：

| 概念 | 說明 |
| --- | --- |
| 封裝（Encapsulation） | 把狀態與操作包在類別中，並透過存取修飾詞控制可見性；避免外部直接改壞狀態 |
| 繼承（Inheritance） | 用 `:` 從基底類別擴充共用行為，重複利用程式碼 |
| 多型（Polymorphism） | 以「基底型別」使用「子型別」實例；藉由 `virtual`／`override` 或介面達成「用同一介面，做不同事」 |
| 抽象（Abstraction） | 只公開「需要知道的」介面與行為；細節留在內部或子類實作，透過 `abstract` 類別／方法或 `interface` |

### 1. 封裝 Encapsulation

封裝是將資料（欄位）和操作資料的方法綁定在一個單一的單元，也就是**類別（Class）** 中。它能隱藏物件內部的實作細節，只透過公共介面暴露功能。

**實踐方法：**

- 使用 `private` 存取修飾詞來保護類別的內部欄位。
- 透過 `public` 的**屬性（Properties）** 來提供受控的讀取或寫入方式。

```cs
public class Employee
{
    // 私有欄位，外部無法直接存取
    private string _name = "";

    // 公有屬性，提供受控的存取
    public string Name
    {
        get { return _name; }
        set { _name = value; }
    }

    public void DisplayInfo()
    {
        Console.WriteLine($"員工姓名: {Name}");
    }
}
```

需要驗證輸入值時，可以在 `set` 裡加上檢查，如上面 `Person` 的 `Age` 屬性。

### 2. 繼承 Inheritance

繼承允許一個類別（**子類別**或衍生類別）繼承另一個類別（**父類別**或基底類別）的欄位和方法。這有助於程式碼的重用，並建立 ==「is-a」（是一種）== 的關係。

**實踐方法：**

- 使用冒號 `:` 來表示繼承關係。
- `base` 關鍵字可以用來呼叫父類別的建構子或方法。

```cs
// 衍生類別，繼承自前面的 Person
public class Manager : Person
{
    public string Department { get; set; } = "";
}
```

::: tip 單一繼承
C# 的類別只能繼承**一個**類別，但可以實作**多個**介面。
:::

### 3. 多型 Polymorphism

多型意指「多種形式」，它允許不同的類別使用相同的介面或方法名稱，但其內部實作可以不同。這讓你可以將子類別的物件視為其父類別的物件來處理。

#### 方法覆寫 Overriding

在父類別用 `virtual`（或 `abstract`）定義可被覆寫的方法，子類別用 `override` 提供新的實作。

```cs
public abstract class Animal
{
    public string Name { get; }

    protected Animal(string name) => Name = name;

    public abstract void Speak();                       // 子類別「必須」實作
    public virtual void Eat() => Console.WriteLine($"{Name} 在吃東西");   // 子類別「可以」覆寫
}

public class Dog : Animal
{
    public Dog(string name) : base(name) { }            // 呼叫父類別建構子

    public override void Speak() => Console.WriteLine("汪汪！");

    public override void Eat()
    {
        base.Eat();                                     // 呼叫父類別原本的實作
        Console.WriteLine("還在搖尾巴");
    }
}

public class Cat : Animal
{
    public Cat(string name) : base(name) { }
    public override void Speak() => Console.WriteLine("喵喵！");
}
```

```cs
// 多型：父類別變數可以裝子類別物件
Animal[] zoo = { new Dog("阿黃"), new Cat("小花") };
foreach (var a in zoo)
{
    a.Speak();      // 各自執行自己的實作
}
```

#### 方法多載 Overloading

在同一個類別中定義多個同名但參數列表不同的方法。

```cs
public class AreaCalculator
{
    // 1. 計算正方形面積（只有 1 個參數）
    public int GetArea(int side)
    {
        return side * side;
    }

    // 2. 計算長方形面積（有 2 個整數參數）
    public int GetArea(int length, int width)
    {
        return length * width;
    }

    // 3. 計算長方形面積（支援小數，型態不同）
    public double GetArea(double length, double width)
    {
        return length * width;
    }
}
```

#### 關鍵字整理

| 關鍵字 | 意義 |
| --- | --- |
| `virtual` | 父類別方法允許被覆寫 |
| `override` | 子類別覆寫 `virtual`／`abstract` 方法 |
| `abstract` | 抽象成員沒有實作；抽象類別不能被 `new` |
| `sealed` | 類別不能再被繼承，或方法不能再被覆寫 |
| `base` | 存取父類別成員 |
| `new`（成員修飾） | 隱藏父類別同名成員（不是覆寫，少用） |

### 4. 抽象 Abstraction

抽象是只顯示使用者需要的相關資訊，並隱藏其餘複雜的細節。在 C# 中，這通常透過**抽象類別（Abstract Class）** 和**介面（Interface）** 來實現。

**抽象類別**使用 `abstract` 關鍵字宣告，不能被直接實例化，可以同時包含抽象方法（無實作）和非抽象方法。

```cs
// 抽象類別
public abstract class Shape
{
    public abstract double GetArea(); // 抽象方法，沒有實作

    public void Display()
    {
        Console.WriteLine($"此形狀的面積為: {GetArea()}");
    }
}

public class Circle : Shape
{
    public double Radius { get; set; }

    // 必須實作抽象方法
    public override double GetArea()
    {
        return Math.PI * Radius * Radius;
    }
}
```

## 介面與抽象類別

### 介面 interface

**介面**使用 `interface` 關鍵字宣告，用來定義「必須提供哪些成員」的契約，通常只有簽名、不含實作。一個類別可以實作多個介面。

```cs
public interface IRepository<T>
{
    T? GetById(int id);
    IEnumerable<T> GetAll();
    void Add(T item);
}

public interface ILogger
{
    void Log(string msg);
    void Warn(string msg) => Log("[WARN] " + msg);   // 預設實作 (C# 8)
}

public class ConsoleLogger : ILogger
{
    public void Log(string msg) => Console.WriteLine(msg);
}

public class FileLogger : ILogger
{
    // 示意：實際上應該把訊息寫進檔案
    public void Log(string msg) => Console.WriteLine($"將訊息 '{msg}' 寫入檔案。");
}

// 一個類別只能繼承一個類別，但可以實作多個介面
public class Service : BaseService, ILogger, IDisposable { /* ... */ }
```

::: info 預設實作
C# 8 起，介面的成員可以附帶預設實作。這種成員要透過**介面型別的變數**呼叫，例如 `ILogger logger = new ConsoleLogger();` 之後才能呼叫 `logger.Warn(...)`。
:::

### 抽象類別 vs 介面

| | 抽象類別 | 介面 |
| --- | --- | --- |
| 多重繼承 | 不行 | 可以實作多個 |
| 實例欄位／建構子 | 可以有 | 不能有 |
| 語意 | is-a（是一種） | can-do（具備能力） |
| 適用 | 共用實作程式碼 | 定義契約、方便測試與相依注入 |

### 型別判斷與轉型

```cs
Animal a = new Dog("阿黃");

if (a is Dog d)                   // 型別判斷 + 轉型一次完成
{
    Console.WriteLine(d.Name);
}

var cat = a as Cat;               // 轉型失敗回傳 null，不丟例外
var dog = (Dog)a;                 // 強制轉型，失敗丟 InvalidCastException

string desc = a switch
{
    Dog  => "狗",
    Cat  => "貓",
    _    => "未知"
};
```

### 介面：相依注入的基礎

```cs
public class OrderService
{
    private readonly ILogger _logger;

    public OrderService(ILogger logger)    // 依賴介面，不依賴具體類別
    {
        _logger = logger;
    }

    public void Create() => _logger.Log("訂單建立");
}

var service = new OrderService(new ConsoleLogger());
```

## 設計原則（SOLID）速記

1. **S – 單一職責**：每個類別只做一件事。
   - 若 `OrderService` 同時做付款、寄信、庫存，請拆分。
2. **O – 開放封閉**：對擴充開放、對修改封閉。
   - 用 `interface`／`virtual` 支援未來新增，不要改舊碼。
3. **L – 里氏替換**：子類別可替代父類別而不破壞邏輯。
   - 子類別不可縮限父類別的行為契約。
4. **I – 介面隔離**：多個小介面勝過一個大而全的介面。
   - `IReadable`、`IWritable` 分開，而不是 `IBigFatInterface`。
5. **D – 依賴反轉**：高層模組依賴抽象而非細節。
   - 建構子注入 `IRenderer`、`IRepository<T>` 等。

## 常見設計模式在 C#

| 模式 | 做法 |
| --- | --- |
| Strategy（策略） | 用介面封裝可替換的演算法 |
| Factory／Abstract Factory（工廠／抽象工廠） | 集中建立物件，隱藏相依細節 |
| Repository（儲存庫） | 以介面抽象資料存取（搭配泛型） |
| Observer（觀察者） | C# 的事件／委派天生支援 |
