# 創建型模式

- [Creational Design Patterns（Refactoring.Guru）](https://refactoring.guru/design-patterns/creational-patterns)

**創建型模式（Creational Pattern）** 處理的是「物件要怎麼被建立出來」：把 `new` 的細節包起來，讓使用物件的程式不必知道太多。

| 模式 | 一句話 | 生活例子 |
| --- | --- | --- |
| 單例 | 全程式只有一個 | 店裡唯一的取號機 |
| 簡單工廠 | 給名字，拿到東西 | 向飲料店點餐 |
| 工廠方法 | 由子類別決定做哪一種 | 不同管道的取餐通知 |
| 抽象工廠 | 一次拿到一整套 | 早餐套餐 |
| 建造者 | 一步一步組出物件 | 客製化手搖飲 |
| 原型 | 複製現有的再修改 | 「老樣子，但加椰果」 |

::: tip 如何執行範例
每個範例都是一支獨立的 .NET 主控台程式（.NET 6 以上）：用 `dotnet new console` 建立專案，把範例整段貼到 `Program.cs`，再執行 `dotnet run`。
:::

## 單例模式 Singleton

**解決什麼問題**：有些東西整個程式只該有一份（例如設定、流水號）。單例模式保證一個類別只會有一個物件，並提供統一的地方讓大家取得它。

**生活化比喻**：店裡只有一台取號機。不管你從哪個櫃檯抽號碼，號碼都是接著往下排；如果每個櫃檯各放一台，就會出現兩個「1 號」。

```cs
// 兩個櫃檯都向「同一台」取號機拿號碼
var a = TicketMachine.Instance;
var b = TicketMachine.Instance;

Console.WriteLine($"櫃檯 A 拿到 {a.Next()} 號");
Console.WriteLine($"櫃檯 B 拿到 {b.Next()} 號");
Console.WriteLine($"是同一台嗎？{ReferenceEquals(a, b)}");

public sealed class TicketMachine
{
    private static TicketMachine? _instance;   // 存放唯一的那一台
    private int _number;

    // 建構子設為 private，外面就不能自己 new
    private TicketMachine() => Console.WriteLine("（取號機開機，只會出現一次）");

    // 唯一的取得入口
    public static TicketMachine Instance
    {
        get
        {
            _instance ??= new TicketMachine();   // 還沒有才建立
            return _instance;
        }
    }

    public int Next() => ++_number;
}
```

執行結果：

```txt
（取號機開機，只會出現一次）
櫃檯 A 拿到 1 號
櫃檯 B 拿到 2 號
是同一台嗎？True
```

::: warning 多執行緒下不安全
上面的寫法，如果兩個執行緒**同時**第一次呼叫 `Instance`，可能都看到 `_instance` 是 `null`，結果建立出兩個物件。實務上建議改用 `Lazy<T>`，它會在第一次使用時才建立，而且保證只建立一次：

```cs
private static readonly Lazy<TicketMachine> _lazy = new(() => new TicketMachine());
public static TicketMachine Instance => _lazy.Value;
```

注意：`Lazy<T>` 只保證「只建立一次」。物件裡的資料若會被多個執行緒修改，仍要自己保護，例如把 `++_number` 改成 `Interlocked.Increment(ref _number)`。
:::

**什麼時候用**

- 整個應用程式共用一份的東西：設定載入器（Config Loader）、快取、事件中心（Event Bus）。
- 前端常見的例子：管理全域狀態的 Store。

**注意事項**

- 單例等於全域變數，用太多會讓類別之間偷偷相依，也不好寫測試。
- 在 ASP.NET Core 中通常不必自己寫，用相依注入的 `AddSingleton` 註冊即可。

## 簡單工廠模式 Simple Factory

**解決什麼問題**：程式要依照條件建立不同的物件，如果到處都寫 `if`／`switch` 和 `new`，改一次要改很多地方。簡單工廠把「建立物件的判斷」集中在一個類別。

**生活化比喻**：到飲料店只要說「我要奶茶」，店員就做好給你。你不需要知道茶怎麼煮、奶怎麼加。

```cs
// 客人只要說想喝什麼
foreach (var order in new[] { "紅茶", "奶茶" })
{
    IDrink drink = DrinkShop.Create(order);
    drink.Serve();
}

// 產品的共同介面
public interface IDrink
{
    void Serve();
}

public class BlackTea : IDrink
{
    public void Serve() => Console.WriteLine("紅茶好了！");
}

public class MilkTea : IDrink
{
    public void Serve() => Console.WriteLine("奶茶好了！");
}

// 簡單工廠：「要 new 哪一個」只寫在這裡
public static class DrinkShop
{
    public static IDrink Create(string name) => name switch
    {
        "紅茶" => new BlackTea(),
        "奶茶" => new MilkTea(),
        _ => throw new ArgumentException($"菜單上沒有「{name}」")
    };
}
```

執行結果：

```txt
紅茶好了！
奶茶好了！
```

**什麼時候用**

- 產品種類不多、也不常增加，只是想把建立邏輯收在一起。
- 前端常見的例子：依後端傳回的 `type`（`text`、`image`、`video`）決定渲染哪個元件；依設定決定使用哪一套圖表庫。TypeScript 可搭配聯合型別或列舉，避免打錯 `type` 字串。

**注意事項**

- 違反開放封閉原則（OCP）：每新增一種產品，都要回頭修改工廠的 `switch`。
- 產品種類很多時，工廠類別會越長越肥。

::: info 它不算 GoF 的 23 種模式
簡單工廠比較像一種常用的寫法，通常當作學習工廠方法與抽象工廠前的入門。
:::

## 工廠方法模式 Factory Method

**解決什麼問題**：父類別知道「流程」，但不知道實際要建立哪一種物件。工廠方法定義一個建立物件的方法，讓**子類別決定**要 `new` 哪個類別。

**生活化比喻**：餐點做好後都要「通知客人」，流程一樣；差別只在 A 櫃檯用 Email、B 櫃檯用簡訊。

```cs
NotificationFactory factory = new EmailFactory();
factory.Notify("您的餐點好了");

// 想改用簡訊，只要換一個工廠
factory = new SmsFactory();
factory.Notify("您的餐點好了");

// 產品的共同介面
public interface INotification
{
    void Send(string message);
}

public class EmailNotification : INotification
{
    public void Send(string message) => Console.WriteLine($"[Email] {message}");
}

public class SmsNotification : INotification
{
    public void Send(string message) => Console.WriteLine($"[簡訊] {message}");
}

public abstract class NotificationFactory
{
    // 這就是「工廠方法」：建立哪一種，交給子類別決定
    public abstract INotification CreateNotification();

    // 共用的流程寫在父類別
    public void Notify(string message) => CreateNotification().Send(message);
}

public class EmailFactory : NotificationFactory
{
    public override INotification CreateNotification() => new EmailNotification();
}

public class SmsFactory : NotificationFactory
{
    public override INotification CreateNotification() => new SmsNotification();
}
```

執行結果：

```txt
[Email] 您的餐點好了
[簡訊] 您的餐點好了
```

**什麼時候用**

- 流程固定，但其中「建立哪個物件」會隨情境改變，例如依主題建立不同樣式的元件、建立不同類型的服務。
- 預期以後會一直增加新種類：要加推播通知，只要新增一個產品類別與一個工廠類別，不必修改原有的 `Notify`。

**注意事項**

- 每多一種產品就多兩個類別，種類少又穩定時，用簡單工廠就夠了。
- 抽象類別與 `override` 的語法，可參考 [C# 物件導向](../csharp/oop)。

| | 簡單工廠 | 工廠方法 |
| --- | --- | --- |
| 誰決定建立什麼 | 工廠裡的 `switch` | 各個子類別 |
| 新增產品 | 修改原有工廠 | 新增類別即可 |

## 抽象工廠模式 Abstract Factory

**解決什麼問題**：有些物件必須「成套」使用，混搭就怪了。抽象工廠提供一個介面，一次建立**一整組相關的產品**，使用者不需要知道具體類別。

**生活化比喻**：早餐店的套餐。點中式就是蛋餅配豆漿，點西式就是三明治配咖啡，不會拿錯成套的組合。

```cs
Serve(new ChineseBreakfast());
Serve(new WesternBreakfast());

// 出餐流程只認得介面，換一家工廠就換一整套
static void Serve(IBreakfastFactory factory)
{
    IFood food = factory.CreateFood();
    IDrink drink = factory.CreateDrink();
    Console.WriteLine($"{food.Name} 配 {drink.Name}");
}

// 兩種產品
public interface IFood { string Name { get; } }
public interface IDrink { string Name { get; } }

public class EggPancake : IFood { public string Name => "蛋餅"; }
public class SoyMilk : IDrink { public string Name => "豆漿"; }
public class Sandwich : IFood { public string Name => "三明治"; }
public class Coffee : IDrink { public string Name => "咖啡"; }

// 抽象工廠：一次負責一整套
public interface IBreakfastFactory
{
    IFood CreateFood();
    IDrink CreateDrink();
}

public class ChineseBreakfast : IBreakfastFactory
{
    public IFood CreateFood() => new EggPancake();
    public IDrink CreateDrink() => new SoyMilk();
}

public class WesternBreakfast : IBreakfastFactory
{
    public IFood CreateFood() => new Sandwich();
    public IDrink CreateDrink() => new Coffee();
}
```

執行結果：

```txt
蛋餅 配 豆漿
三明治 配 咖啡
```

**什麼時候用**

- 多個物件要保持同一種風格或同一個系列。
- 常見例子是多主題介面：`MaterialDesignFactory` 產生一套 Material 風格元件，`CupertinoFactory` 產生一套 Apple 風格元件，按鈕和輸入框不會混到。

**注意事項**

- 新增一個「系列」很容易（多一個工廠類別）。
- 新增一種「產品」很麻煩：例如套餐要加甜點，介面和所有工廠都得一起改。

## 建造者模式 Builder

**解決什麼問題**：物件有很多可選的設定時，建構子會塞滿參數，很難看懂哪個是哪個。建造者模式讓你**一步一步**設定，最後再產生物件。

**生活化比喻**：點手搖飲。先選茶，再選甜度、冰塊、加料，沒特別說的就用預設值，講完店員才開始做。

```cs
var drink = new DrinkBuilder("紅茶")
    .Sugar("半糖")
    .Ice("少冰")
    .Add("珍珠")
    .Add("椰果")
    .Build();

Console.WriteLine(drink);

// 什麼都不選，就用預設值
Console.WriteLine(new DrinkBuilder("綠茶").Build());

// 做好的飲料
public record Drink(string Tea, string Sugar, string Ice, string Toppings)
{
    public override string ToString() => $"{Tea}／{Sugar}／{Ice}／加料：{Toppings}";
}

// 建造者：負責記下每個選擇
public class DrinkBuilder
{
    private readonly string _tea;
    private string _sugar = "全糖";
    private string _ice = "正常冰";
    private readonly List<string> _toppings = new();

    public DrinkBuilder(string tea) => _tea = tea;   // 必填的放建構子

    // 每個方法都回傳自己，才能一路「點」下去
    public DrinkBuilder Sugar(string sugar) { _sugar = sugar; return this; }
    public DrinkBuilder Ice(string ice) { _ice = ice; return this; }
    public DrinkBuilder Add(string topping) { _toppings.Add(topping); return this; }

    public Drink Build() => new(
        _tea, _sugar, _ice,
        _toppings.Count == 0 ? "無" : string.Join("、", _toppings));
}
```

執行結果：

```txt
紅茶／半糖／少冰／加料：珍珠、椰果
綠茶／全糖／正常冰／加料：無
```

**什麼時候用**

- 可選設定很多，或建立過程有多個步驟。
- 想在 `Build()` 時統一檢查設定是否合理（例如熱飲不能加冰）。
- .NET 中常見的類似寫法：`WebApplication.CreateBuilder(args)` 設定完服務後呼叫 `Build()`。

**注意事項**

- 只有兩三個參數時不需要建造者，用建構子、具名參數或物件初始化器就好。
- 建造者會記住之前的設定，要做下一杯不同的飲料，請 `new` 一個新的建造者。

## 原型模式 Prototype

**解決什麼問題**：想要一個和現有物件幾乎一樣的新物件，從頭設定很麻煩。原型模式讓物件**複製自己**，複製後再改不同的地方。

**生活化比喻**：對熟識的店員說「老樣子，不過今天換紅茶、多加椰果」。以原本的訂單為樣本複製一份，原本的「老樣子」不會被改掉。

```cs
var usual = new Order { Drink = "奶茶", Toppings = new() { "珍珠" } };

// 複製「老樣子」，再改一點點
var today = usual.Clone();
today.Drink = "紅茶";
today.Toppings.Add("椰果");

Console.WriteLine($"老樣子：{usual}");
Console.WriteLine($"今天　：{today}");

public class Order
{
    public string Drink { get; set; } = "";
    public List<string> Toppings { get; set; } = new();

    // 自己最清楚該怎麼複製自己
    public Order Clone() => new()
    {
        Drink = Drink,
        Toppings = new List<string>(Toppings)   // 清單也要複製一份新的
    };

    public override string ToString() => $"{Drink}＋{string.Join("、", Toppings)}";
}
```

執行結果：

```txt
老樣子：奶茶＋珍珠
今天　：紅茶＋珍珠、椰果
```

::: warning 淺複製與深複製
- **淺複製（Shallow Copy）**：只複製第一層，裡面的 `List<T>` 等參考型別仍是**同一個**。`MemberwiseClone()` 與 `record` 的 `with` 都是淺複製。
- **深複製（Deep Copy）**：裡面的物件也各自複製一份。

上例若寫成 `Toppings = Toppings`，替今天的訂單加椰果時，「老樣子」也會跟著多出椰果。
:::

**什麼時候用**

- 建立物件的成本高（例如資料要經過查詢或計算），而新物件和舊的很像。
- 有一些「範本」要重複使用，例如預設訂單、文件範本。

**注意事項**

- 物件裡的參考型別層數越多，深複製越要小心。
- .NET 內建的 `ICloneable` 沒有規定要淺複製還是深複製，自己定義意圖清楚的 `Clone()` 或 `DeepCopy()` 較好。
