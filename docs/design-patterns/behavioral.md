# 行為型模式

行為型模式（Behavioral Patterns）處理的是**物件之間怎麼溝通**，以及**工作該分配給誰**。

| 模式 | 一句話記憶 |
| --- | --- |
| 策略 Strategy | 做法可以隨時抽換 |
| 樣版方法 Template Method | 流程固定，細節交給子類別 |
| 觀察者 Observer | 一有變化，通知所有訂閱的人 |
| 命令 Command | 把「要做的事」包成物件，可以排隊、可以復原 |
| 狀態 State | 狀態不同，行為就不同 |
| 走訪器 Iterator | 不用知道內部結構，也能一個一個看 |
| 責任鏈 Chain of Responsibility | 我處理不了，就交給下一位 |
| 解譯器 Interpreter | 替一套小語法寫「翻譯機」 |
| 中介者 Mediator | 大家不直接講話，透過中間人 |
| 備忘錄 Memento | 先存檔，之後可以讀檔 |
| 拜訪者 Visitor | 資料結構不動，新增操作就好 |

::: tip 範例怎麼執行
每段程式碼都是完整的。用 .NET 6 以上建立主控台專案（`dotnet new console`），把整段貼進 `Program.cs`，再執行 `dotnet run` 即可。
:::

## 策略模式 Strategy

**解決什麼問題**

同一件事有很多種做法（例如付款方式），如果全部用 `if`／`switch` 寫在一起，每多一種就要回頭改舊程式。策略模式把每種做法各自包成一個類別，需要哪個就換哪個。

**生活化比喻**

去同一個目的地，可以走路、搭公車或叫車。目的地不變，換的只是「怎麼去」。

**關鍵角色**

- **策略介面（Strategy）**：所有做法共同遵守的規格。
- **具體策略（Concrete Strategy）**：每一種實際的做法。
- **環境類別（Context）**：持有目前的策略，把工作交給它執行。

**C# 範例**

```cs
var cart = new ShoppingCart(new CreditCardPayment());
cart.Checkout(1500);

cart.SetPayment(new LinePayment());           // 執行中隨時換策略
cart.Checkout(850);

cart.SetPayment(new CashOnDelivery());
cart.Checkout(320);

// 策略介面：所有付款方式都要會 Pay
public interface IPaymentStrategy
{
    void Pay(decimal amount);
}

// 具體策略：一種付款方式一個類別
public class CreditCardPayment : IPaymentStrategy
{
    public void Pay(decimal amount) => Console.WriteLine($"信用卡支付 NT$ {amount}");
}

public class LinePayment : IPaymentStrategy
{
    public void Pay(decimal amount) => Console.WriteLine($"LINE Pay 支付 NT$ {amount}");
}

public class CashOnDelivery : IPaymentStrategy
{
    public void Pay(decimal amount) => Console.WriteLine($"貨到付款，送達時收現 NT$ {amount}");
}

// 環境類別：只認得介面，不管實際是哪一種付款
public class ShoppingCart
{
    private IPaymentStrategy _payment;

    public ShoppingCart(IPaymentStrategy payment) => _payment = payment;

    public void SetPayment(IPaymentStrategy payment) => _payment = payment;

    public void Checkout(decimal amount) => _payment.Pay(amount);
}
```

執行結果：

```txt
信用卡支付 NT$ 1500
LINE Pay 支付 NT$ 850
貨到付款，送達時收現 NT$ 320
```

**什麼時候用／注意事項**

- 多種付款方式、折扣計算、表單驗證規則（Email 驗證、密碼強度驗證）。
- 依使用者權限或訂閱方案，切換不同的計算或顯示邏輯。
- 新增一種做法只要新增一個類別，符合開放封閉原則。
- 做法只有一兩種而且不太會變時，直接 `if` 就好；很簡單的策略也可以只傳 `Func<T, TResult>` 委派，不必開類別。

## 樣版方法 Template Method

**解決什麼問題**

好幾個類別的流程一模一樣，只有其中幾步不同。樣版方法在父類別把**流程順序**寫死，不同的步驟留給子類別實作。

**生活化比喻**

手搖飲店的作業流程固定是「拿杯 → 加料 → 封口」，每種飲料只有「加料」那一步不一樣。

**關鍵角色**

- **樣版方法**：抽象類別中定義步驟順序的方法，不讓子類別覆寫（C# 中不加 `virtual` 即可）。
- **抽象步驟**：子類別**必須**實作（`abstract`）。
- **鉤子（Hook）**：有預設行為的步驟，子類別**可以**覆寫（`virtual`）。
- **好萊塢原則**：「不要打給我們，我們會打給你」，由父類別控制流程、呼叫子類別。

**C# 範例**

```cs
new CsvExporter().Export();
Console.WriteLine("---");
new ExcelExporter().Export();

public abstract class DataExporter
{
    // 樣版方法：固定流程（沒有 virtual，子類別不能覆寫）
    public void Export()
    {
        ReadData();
        FormatData();                  // 子類別實作
        SaveFile();                    // 子類別實作
        if (NeedNotify()) Notify();    // 鉤子決定要不要做
    }

    private void ReadData() => Console.WriteLine("讀取資料");
    protected abstract void FormatData();
    protected abstract void SaveFile();
    protected virtual bool NeedNotify() => false;   // 預設不通知
    private void Notify() => Console.WriteLine("通知完成");
}

public class CsvExporter : DataExporter
{
    protected override void FormatData() => Console.WriteLine("轉成 CSV 格式");
    protected override void SaveFile() => Console.WriteLine("存成 .csv");
}

public class ExcelExporter : DataExporter
{
    protected override void FormatData() => Console.WriteLine("轉成 Excel 格式");
    protected override void SaveFile() => Console.WriteLine("存成 .xlsx");
    protected override bool NeedNotify() => true;   // 覆寫鉤子
}
```

執行結果：

```txt
讀取資料
轉成 CSV 格式
存成 .csv
---
讀取資料
轉成 Excel 格式
存成 .xlsx
通知完成
```

**什麼時候用／注意事項**

- 多個類別流程相同、只有少數步驟不同，把共用流程抽到父類別避免重複。
- 需要固定步驟的先後順序，或設計框架時只開放指定的擴充點。
- 前端例子：元件的生命週期（React Class Component 的 `componentDidMount`、Vue 的 `mounted`）由框架決定流程，開發者填入內容；表單送出的「驗證 → 送出 → 處理結果」。
- 它依賴**繼承**，彈性較低，子類別太多會難維護；流程差異很大時，改用策略模式（組合）比較適合。

## 觀察者模式 Observer

**解決什麼問題**

一個物件的狀態改變時，有很多物件需要跟著知道，但你不想讓它一個一個寫死要通知誰。觀察者模式建立「一對多」的訂閱關係。

**生活化比喻**

訂閱 YouTube 頻道：頻道一上新片，所有訂閱者都收到通知；不想看了就取消訂閱。

**關鍵角色**

- **主題（Subject）**：保管觀察者清單，提供訂閱（Attach）、取消訂閱（Detach），狀態改變時通知大家。
- **觀察者（Observer）**：實作統一的 `Update()`，收到通知後做自己的事。
- **鬆耦合**：Subject 只認得介面，新增觀察者不必修改 Subject。
- **推（Push）與拉（Pull）**：可以直接把資料傳給觀察者，或讓觀察者自己回頭向 Subject 拿。

**C# 範例**

```cs
var channel = new Subject();
var email = new EmailObserver();
var phone = new PhoneObserver();

channel.Attach(email);
channel.Attach(phone);
channel.Notify("新影片上架");

channel.Detach(email);                 // 取消訂閱
channel.Notify("直播開始");

// 觀察者介面
public interface IObserver
{
    void Update(string message);
}

// 主題
public class Subject
{
    private readonly List<IObserver> _observers = new();

    public void Attach(IObserver observer) => _observers.Add(observer);
    public void Detach(IObserver observer) => _observers.Remove(observer);

    public void Notify(string message)
    {
        // 走訪副本：就算有人在收到通知時取消訂閱也不會出錯
        foreach (var observer in _observers.ToArray())
            observer.Update(message);
    }
}

// 具體觀察者
public class EmailObserver : IObserver
{
    public void Update(string message) => Console.WriteLine($"Email 通知：{message}");
}

public class PhoneObserver : IObserver
{
    public void Update(string message) => Console.WriteLine($"手機推播：{message}");
}
```

執行結果：

```txt
Email 通知：新影片上架
手機推播：新影片上架
手機推播：直播開始
```

**什麼時候用／注意事項**

- 一個狀態改變要通知多個物件，而且事先不知道有幾個；觀察者可在執行期間隨時加入或離開。
- 資料與畫面同步（MVC／MVVM）、訊息通知、狀態改變後觸發寄信或寫日誌。
- 前端例子：`addEventListener`、Vue 的響應式系統、Redux 的 `store.subscribe`、RxJS 的 Observable、Node.js 的 `EventEmitter`。
- C# 內建的 `event` 就是觀察者模式，實務上多半直接用它。
- 觀察者很多會影響效能；不要依賴通知的先後順序；觀察者互相觸發更新容易造成**循環更新**；不用時記得取消訂閱，否則可能**記憶體洩漏**。

## 命令模式 Command

**解決什麼問題**

「按下按鈕的人」和「真正做事的人」綁在一起時，很難做復原、排隊或紀錄。命令模式把一個請求封裝成物件，物件就能存起來、排隊、倒帶。

**生活化比喻**

餐廳點餐單：服務生只負責把單子交出去，不需要會煮菜；單子可以排隊，也可以取消。

**關鍵角色**

- **命令（Command）**：統一介面 `Execute()`，需要復原時加上 `Undo()`。
- **具體命令**：持有接收者，在 `Execute()` 中呼叫它的方法。
- **接收者（Receiver）**：真正做事的物件。
- **調用者（Invoker）**：負責觸發命令，不需要知道命令內容。

**C# 範例**

```cs
var light = new Light();
var remote = new RemoteControl();

remote.Press(new LightOnCommand(light));   // 開燈
remote.UndoLast();                         // 復原

// 命令介面
public interface ICommand
{
    void Execute();
    void Undo();
}

// 接收者：真正做事的物件
public class Light
{
    public void On() => Console.WriteLine("燈亮了");
    public void Off() => Console.WriteLine("燈滅了");
}

// 具體命令
public class LightOnCommand : ICommand
{
    private readonly Light _light;
    public LightOnCommand(Light light) => _light = light;

    public void Execute() => _light.On();
    public void Undo() => _light.Off();
}

// 調用者：只管按下去，並記住按過什麼
public class RemoteControl
{
    private readonly Stack<ICommand> _history = new();

    public void Press(ICommand command)
    {
        command.Execute();
        _history.Push(command);
    }

    public void UndoLast()
    {
        if (_history.Count > 0) _history.Pop().Undo();
    }
}
```

執行結果：

```txt
燈亮了
燈滅了
```

**什麼時候用／注意事項**

- 需要復原／重做（文字編輯器、繪圖軟體）：把每次操作存進歷史堆疊。
- 操作要排隊、排程、延後執行，或需要留下紀錄、重新播放。
- 按鈕、選單、快捷鍵可以共用同一個命令；也能把多個命令組成「巨集命令」一鍵執行。
- 前端例子：編輯器的 Undo／Redo、工具列與快捷鍵綁定；Redux 的 Action 也是「用物件描述操作」的相近概念。
- 實際做 Undo 時，要還原成**執行前的狀態**（例如燈原本就亮著，復原後不該把它關掉）。
- 操作很簡單、不需要復原或紀錄時，硬用只會讓類別暴增。

## 狀態模式 State

**解決什麼問題**

物件在不同狀態下，同一個操作要有不同反應。如果到處寫 `if (狀態 == ...)`，狀態一多就很難維護。狀態模式讓每個狀態各自成為一個類別，自己決定怎麼反應、接下來換成哪個狀態。

**生活化比喻**

捷運閘門：沒刷卡時推不動；刷卡後推得過，通過後又自動鎖起來。

**關鍵角色**

- **環境類別（Context）**：記住目前的狀態，把操作轉交給它。
- **狀態介面與具體狀態**：每個狀態一個類別，負責自己的行為與狀態切換。

**C# 範例**

```cs
var gate = new Gate();
gate.Push();    // 還沒刷卡
gate.Tap();     // 刷卡
gate.Push();    // 通過
gate.Push();    // 又鎖上了

public interface IGateState
{
    void Tap(Gate gate);    // 刷卡
    void Push(Gate gate);   // 推閘門
}

// 環境類別：自己不判斷狀態，全部交給目前的狀態物件
public class Gate
{
    public IGateState State { get; set; } = new Locked();
    public void Tap() => State.Tap(this);
    public void Push() => State.Push(this);
}

public class Locked : IGateState
{
    public void Tap(Gate gate)
    {
        Console.WriteLine("嗶！閘門解鎖");
        gate.State = new Unlocked();   // 切換狀態
    }

    public void Push(Gate gate) => Console.WriteLine("推不動，請先刷卡");
}

public class Unlocked : IGateState
{
    public void Tap(Gate gate) => Console.WriteLine("已經解鎖，不用再刷");

    public void Push(Gate gate)
    {
        Console.WriteLine("通過閘門，重新上鎖");
        gate.State = new Locked();
    }
}
```

執行結果：

```txt
推不動，請先刷卡
嗶！閘門解鎖
通過閘門，重新上鎖
推不動，請先刷卡
```

**什麼時候用／注意事項**

- 訂單流程（待付款 → 已付款 → 已出貨）、播放器（播放／暫停／停止）、遊戲角色狀態。
- 和策略模式的結構很像：**策略**通常由使用者挑選，**狀態**則會依情況自己切換。
- 只有兩三個狀態、規則簡單時，用 `enum` 加 `switch` 就夠了。
- 狀態切換的規則分散在各類別中，狀態多時建議另外畫一張狀態圖。

## 走訪器模式 Iterator

**解決什麼問題**

想把集合裡的東西一個一個拿出來看，但不想讓外部知道它內部是用陣列、清單還是樹在存。

**生活化比喻**

音樂播放器的「下一首」按鈕：你不用知道歌曲怎麼儲存，一直按下一首就能全部聽完。

**關鍵角色**

- **可走訪的集合**：C# 中是 `IEnumerable<T>`。
- **走訪器**：記住目前位置，C# 中是 `IEnumerator<T>`（`MoveNext()` 與 `Current`）。

C# 已經內建這個模式，用 `yield return` 就能寫出走訪器。

**C# 範例**

```cs
var list = new Playlist();
list.Add("晴天");
list.Add("稻香");
list.Add("告白氣球");

foreach (var song in list)             // 順著播
    Console.WriteLine($"播放：{song}");

foreach (var song in list.Backward())  // 倒著播
    Console.WriteLine($"倒播：{song}");

public class Playlist : IEnumerable<string>
{
    private readonly List<string> _songs = new();   // 內部結構不對外公開

    public void Add(string song) => _songs.Add(song);

    // 預設走訪方式：yield return 一次交出一首
    public IEnumerator<string> GetEnumerator()
    {
        foreach (var song in _songs)
            yield return song;
    }

    // 另一種走訪方式
    public IEnumerable<string> Backward()
    {
        for (int i = _songs.Count - 1; i >= 0; i--)
            yield return _songs[i];
    }

    // 舊版非泛型介面的要求，直接轉呼叫上面的方法
    System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator()
        => GetEnumerator();
}
```

執行結果：

```txt
播放：晴天
播放：稻香
播放：告白氣球
倒播：告白氣球
倒播：稻香
倒播：晴天
```

**什麼時候用／注意事項**

- 自訂的資料結構（樹狀選單、分頁資料）想支援 `foreach`。
- 同一份資料需要多種走訪順序。
- 一般的 `List<T>`、陣列已經可以走訪，不需要自己再做一層。
- `foreach` 進行中**不能新增或刪除**該集合的元素，否則會丟 `InvalidOperationException`。
- `yield` 是**延遲執行**：真的開始走訪時才會跑裡面的程式。

## 責任鏈模式 Chain of Responsibility

**解決什麼問題**

一個請求可能由不同的人處理，但發送者不想知道到底該找誰。把處理者串成一條鏈，處理不了就往下傳。

**生活化比喻**

請假簽核：1 天組長就能核准，3 天要經理，更長要總經理。你只要把假單交給組長。

**關鍵角色**

- **處理者（Handler）**：持有「下一位」，決定自己處理或往下傳。
- **具體處理者**：各自的處理條件。

**C# 範例**

```cs
var leader = new Approver("組長", 1);
leader.SetNext(new Approver("經理", 3))
      .SetNext(new Approver("總經理", 7));

leader.Handle(1);    // 一律從第一關開始
leader.Handle(3);
leader.Handle(5);
leader.Handle(30);

public class Approver
{
    private readonly string _title;
    private readonly int _maxDays;    // 最多可核准幾天
    private Approver? _next;          // 下一位處理者

    public Approver(string title, int maxDays)
    {
        _title = title;
        _maxDays = maxDays;
    }

    // 回傳下一位，方便連續串接
    public Approver SetNext(Approver next) => _next = next;

    public void Handle(int days)
    {
        if (days <= _maxDays)
            Console.WriteLine($"{days} 天：{_title}核准");
        else if (_next != null)
            _next.Handle(days);       // 權限不夠，往下傳
        else
            Console.WriteLine($"{days} 天：沒有人能核准");
    }
}
```

執行結果：

```txt
1 天：組長核准
3 天：經理核准
5 天：總經理核准
30 天：沒有人能核准
```

範例中各關只差在職稱和天數，所以用同一個類別；如果每關的處理邏輯不同，就改成抽象類別，讓各處理者各自實作。

**什麼時候用／注意事項**

- 多層簽核、客服分級、日誌等級過濾。
- 網頁框架的 **Middleware**（ASP.NET Core、Express）是常見應用：每一層處理完決定要不要交給下一層。
- 處理者的順序與組合可以在執行期調整。
- 要考慮「**沒有人處理**」的情況；鏈太長時除錯不容易追蹤。

## 解譯器模式 Interpreter

**解決什麼問題**

有一套簡單、固定的小語法（算式、查詢條件、指令），需要讀懂並執行它。解譯器模式讓每個語法規則對應一個類別，組成一棵樹後求值。

**生活化比喻**

看樂譜：每個符號都有固定意義，照規則一個個解讀就能彈出曲子。

**關鍵角色**

- **表達式介面（Expression）**：都能「解讀出結果」。
- **終端表達式**：最小單位，例如一個數字。
- **非終端表達式**：組合其他表達式，例如加、減。
- **剖析（Parse）**：把文字組成表達式樹。這一步嚴格來說不在模式範圍內，但實作時一定需要。

**C# 範例**

```cs
// 零用錢記帳：原有 100，收到 50，花掉 30
var text = "100 + 50 - 30";
var expression = Parse(text);
Console.WriteLine($"{text} = {expression.Interpret()}");

// 由左到右把文字組成表達式樹（符號與數字用空格隔開）
static IExpression Parse(string input)
{
    var tokens = input.Split(' ');
    IExpression result = new Number(int.Parse(tokens[0]));

    for (int i = 1; i < tokens.Length; i += 2)
    {
        var right = new Number(int.Parse(tokens[i + 1]));
        result = tokens[i] switch
        {
            "+" => new Add(result, right),
            "-" => new Subtract(result, right),
            _ => throw new ArgumentException($"看不懂的符號：{tokens[i]}")
        };
    }
    return result;
}

public interface IExpression
{
    int Interpret();
}

// 終端表達式：數字
public record Number(int Value) : IExpression
{
    public int Interpret() => Value;
}

// 非終端表達式：由左右兩個表達式組成
public record Add(IExpression Left, IExpression Right) : IExpression
{
    public int Interpret() => Left.Interpret() + Right.Interpret();
}

public record Subtract(IExpression Left, IExpression Right) : IExpression
{
    public int Interpret() => Left.Interpret() - Right.Interpret();
}
```

執行結果：

```txt
100 + 50 - 30 = 120
```

**什麼時候用／注意事項**

- 簡單的規則引擎、搜尋條件、機器指令、範本變數替換。
- 新增語法只要新增一個類別。
- 語法一複雜（運算子優先順序、括號）類別就會暴增，應改用現成的剖析工具或函式庫。
- 實務上較少自己寫；正規表達式引擎就是解譯器概念的例子。

## 中介者模式 Mediator

**解決什麼問題**

很多物件互相直接呼叫，關係會亂成一張網，改一個動全部。中介者模式讓大家只跟中間人溝通，由中間人轉達。

**生活化比喻**

機場塔台：飛機之間不互相協調起降，全部向塔台回報，由塔台指揮。

**關鍵角色**

- **中介者（Mediator）**：知道有哪些成員，負責協調與轉達。
- **同事物件（Colleague）**：只認得中介者，不直接認識彼此。

**C# 範例**

```cs
var room = new ChatRoom();
var amy = new User("Amy", room);
var bob = new User("Bob", room);
var cat = new User("Cat", room);

amy.Send("午餐吃什麼？");
bob.Send("拉麵！");

// 中介者：聊天室
public class ChatRoom
{
    private readonly List<User> _users = new();

    public void Join(User user) => _users.Add(user);

    public void Broadcast(string message, User sender)
    {
        foreach (var user in _users)
            if (user != sender)               // 不用傳給自己
                user.Receive(message, sender.Name);
    }
}

// 同事物件：只認得聊天室，不認得其他使用者
public class User
{
    private readonly ChatRoom _room;
    public string Name { get; }

    public User(string name, ChatRoom room)
    {
        Name = name;
        _room = room;
        room.Join(this);
    }

    public void Send(string message) => _room.Broadcast(message, this);

    public void Receive(string message, string from)
        => Console.WriteLine($"{Name} 收到 {from}：{message}");
}
```

執行結果：

```txt
Bob 收到 Amy：午餐吃什麼？
Cat 收到 Amy：午餐吃什麼？
Amy 收到 Bob：拉麵！
Cat 收到 Bob：拉麵！
```

**什麼時候用／注意事項**

- 聊天室、表單中多個欄位互相連動（選了國家，城市清單跟著變）。
- 和觀察者模式的差別：**觀察者**是單向廣播「我變了」；**中介者**是集中協調多個物件之間的互動。
- 小心中介者越寫越大，變成什麼都管的「上帝類別」。
- .NET 常見的 MediatR 套件借用了這個概念，讓請求發送者和處理者不直接相依。

## 備忘錄模式 Memento

**解決什麼問題**

想把物件回復到之前的狀態，但不想讓外部直接讀寫它的私有欄位。讓物件自己產生「存檔」，之後再用存檔還原。

**生活化比喻**

打魔王前先存檔，打輸了就讀檔重來。

**關鍵角色**

- **原發器（Originator）**：要被備份的物件，負責建立與讀取存檔。
- **備忘錄（Memento）**：某一刻狀態的快照，建立後不再修改。
- **管理者（Caretaker）**：保管存檔，但不修改內容。

**C# 範例**

```cs
var hero = new Hero();
var saves = new Stack<HeroSave>();    // 管理者：只負責保管存檔

hero.Show();
saves.Push(hero.Save());              // 打王前存檔

hero.FightBoss();
hero.Show();

hero.Load(saves.Pop());               // 讀檔
hero.Show();

// 備忘錄：record 建立後不可修改
public record HeroSave(int Hp, int Gold);

// 原發器
public class Hero
{
    private int _hp = 100;
    private int _gold = 500;

    public void FightBoss()
    {
        _hp = 0;
        _gold = 0;
        Console.WriteLine("挑戰魔王失敗……");
    }

    public HeroSave Save() => new(_hp, _gold);

    public void Load(HeroSave save)
    {
        _hp = save.Hp;
        _gold = save.Gold;
        Console.WriteLine("讀取存檔");
    }

    public void Show() => Console.WriteLine($"HP={_hp}，金幣={_gold}");
}
```

執行結果：

```txt
HP=100，金幣=500
挑戰魔王失敗……
HP=0，金幣=0
讀取存檔
HP=100，金幣=500
```

**什麼時候用／注意事項**

- 復原（Undo）、遊戲存檔、表單「取消編輯」、交易失敗時回復原狀。
- 常和命令模式搭配：命令執行前先存一份備忘錄。
- 存檔很多或很大時很耗記憶體，要限制保留數量。
- 狀態中若有 `List<T>` 等參考型別，存檔時要**另外複製一份**，否則存檔會跟著原物件一起變動。

## 拜訪者模式 Visitor

**解決什麼問題**

有一組固定的物件類型，卻常常要替它們新增功能（算運費、印清單、匯出）。拜訪者模式把「操作」從物件中抽出來，新增功能時不必修改原本的類別。

**生活化比喻**

抄表員到各家各戶抄水表、查瓦斯：房子不用改建，只要開門讓不同的人來做不同的事。

**關鍵角色**

- **元素（Element）**：提供 `Accept()` 接待拜訪者。
- **拜訪者（Visitor）**：針對每一種元素各寫一個 `Visit()`。
- **雙重分派（Double Dispatch）**：實際執行哪段程式，同時由元素型別和拜訪者型別決定。

**C# 範例**

```cs
IItem[] cart = { new Book("設計模式入門"), new Fruit("香蕉", 2) };

var shipping = new ShippingVisitor();
var printer = new PrintVisitor();

foreach (var item in cart)
{
    item.Accept(printer);
    item.Accept(shipping);
}
Console.WriteLine($"運費合計：{shipping.Total} 元");

// 元素：只負責「接待」拜訪者
public interface IItem { void Accept(IVisitor visitor); }

// 拜訪者：每種元素各有一個 Visit
public interface IVisitor
{
    void Visit(Book book);
    void Visit(Fruit fruit);
}

public record Book(string Title) : IItem
{
    public void Accept(IVisitor visitor) => visitor.Visit(this);
}

public record Fruit(string Name, int Kg) : IItem
{
    public void Accept(IVisitor visitor) => visitor.Visit(this);
}

public class PrintVisitor : IVisitor
{
    public void Visit(Book book) => Console.WriteLine($"書籍：{book.Title}");
    public void Visit(Fruit fruit) => Console.WriteLine($"水果：{fruit.Name} {fruit.Kg} 公斤");
}

public class ShippingVisitor : IVisitor
{
    public int Total { get; private set; }
    public void Visit(Book book) => Total += 40;               // 書籍固定運費
    public void Visit(Fruit fruit) => Total += fruit.Kg * 30;  // 水果依重量
}
```

執行結果：

```txt
書籍：設計模式入門
水果：香蕉 2 公斤
運費合計：100 元
```

**什麼時候用／注意事項**

- 元素類型很少變動、操作常常新增時最適合，例如語法樹分析、報表匯出。
- 反過來說，**新增一種元素**就得修改所有拜訪者，類型常變動時不要用。
- 拜訪者需要的資料，元素必須公開出來，會削弱封裝。
- C# 的 `switch` 模式比對常常能用更少的程式碼做到類似效果。
