# 結構型模式

- [Refactoring.Guru：結構型模式（英文）](https://refactoring.guru/design-patterns/structural-patterns)

**結構型模式（Structural Patterns）** 關心的是「怎麼把類別和物件組裝起來」，形成更大的結構，同時保持彈性、好修改。

| 模式 | 一句話 |
| --- | --- |
| 裝飾者 Decorator | 一層一層包上去，動態加功能 |
| 外觀 Facade | 給複雜的系統一個簡單的窗口 |
| 轉接器 Adapter | 讓介面不合的東西可以接在一起 |
| 合成 Composite | 單一物件和一群物件用同一種方式操作 |
| 代理 Proxy | 找一個替身，控制對本尊的存取 |
| 橋接 Bridge | 把兩個會各自變化的部分拆開 |
| 蠅量級 Flyweight | 相同的部分共用一份，節省記憶體 |

::: tip 範例怎麼執行
每個範例都是完整的程式。用 `dotnet new console` 建立專案，把範例貼到 `Program.cs`（整個覆蓋），再執行 `dotnet run`。C# 規定最上層敘述要寫在類別宣告**之前**，所以範例都把「使用方式」放在最上面。
:::

## 裝飾者模式 Decorator

#### 解決什麼問題

想在**不修改原本類別**的前提下，動態地幫物件加上額外功能。如果改用繼承，每一種組合都要寫一個子類別，數量很快就失控。

做法是讓裝飾者和被裝飾的物件實作**同一個介面**，裝飾者內部持有原物件（組合優於繼承），所以可以一層包一層。

#### 生活化比喻

點咖啡：先有一杯黑咖啡，要加牛奶就加牛奶、要加糖就加糖。加完之後它**還是一杯咖啡**，只是描述和價格變了。

#### C# 範例

```cs
// 點餐：先來一杯黑咖啡
ICoffee order = new SimpleCoffee();
Console.WriteLine($"{order.GetDescription()}：{order.GetCost()} 元");

order = new MilkDecorator(order);    // 包上一層牛奶
order = new SugarDecorator(order);   // 再包一層糖
Console.WriteLine($"{order.GetDescription()}：{order.GetCost()} 元");

// 元件介面：黑咖啡和加料後的咖啡都長這樣
public interface ICoffee
{
    string GetDescription();
    decimal GetCost();
}

public class SimpleCoffee : ICoffee
{
    public string GetDescription() => "黑咖啡";
    public decimal GetCost() => 50;
}

// 裝飾者基底類別：裡面包著另一杯咖啡
public abstract class CoffeeDecorator : ICoffee
{
    protected readonly ICoffee _coffee;
    protected CoffeeDecorator(ICoffee coffee) => _coffee = coffee;

    public virtual string GetDescription() => _coffee.GetDescription();
    public virtual decimal GetCost() => _coffee.GetCost();
}

public class MilkDecorator : CoffeeDecorator
{
    public MilkDecorator(ICoffee coffee) : base(coffee) { }
    public override string GetDescription() => _coffee.GetDescription() + " + 牛奶";
    public override decimal GetCost() => _coffee.GetCost() + 15;
}

public class SugarDecorator : CoffeeDecorator
{
    public SugarDecorator(ICoffee coffee) : base(coffee) { }
    public override string GetDescription() => _coffee.GetDescription() + " + 糖";
    public override decimal GetCost() => _coffee.GetCost() + 5;
}
```

執行結果：

```txt
黑咖啡：50 元
黑咖啡 + 牛奶 + 糖：70 元
```

#### 什麼時候用／注意事項

- **功能要能自由疊加**：執行期間才決定要加哪些功能。
- **不想改原本的類別**：符合開放封閉原則（OCP）。
- **繼承會造成類別爆炸**：不用為每種組合各寫一個子類別。
- **橫切關注點**：日誌、快取、權限檢查、計時等，可以獨立包在原功能外面。
- **前端應用**：React 的高階元件（HOC）、自定義 Hook 的概念很像，都是用來增強元件功能。

::: warning 注意
包太多層會很難除錯；裝飾的**順序**可能影響結果；如果只是固定加一個功能，直接修改或繼承反而更簡單。
:::

## 外觀模式 Facade

又譯「表象模式」。

#### 解決什麼問題

完成一件事要依序呼叫好幾個類別，使用的人得記住所有細節。外觀模式提供一個**簡單、統一的入口**，讓呼叫端只依賴它，降低耦合。

它只是方便的捷徑，不會把子系統鎖起來，有進階需求仍然可以直接使用子系統。

#### 生活化比喻

餐廳的服務生：你只要說「我要一份套餐」，不必自己去找廚師、飲料吧和收銀台。

#### C# 範例

```cs
var shop = new OrderFacade();

// 只要呼叫一個方法，不用知道背後有三個系統
bool ok = shop.PlaceOrder("馬克杯", 250);
Console.WriteLine(ok ? "下單成功" : "下單失敗");

// 子系統：實際做事的類別
public class InventoryService
{
    public bool Check(string product)
    {
        Console.WriteLine($"1. 檢查庫存：{product} 有貨");
        return true;
    }
}

public class PaymentService
{
    public bool Pay(decimal amount)
    {
        Console.WriteLine($"2. 扣款 {amount} 元");
        return true;
    }
}

public class ShippingService
{
    public void Ship(string product) => Console.WriteLine($"3. 安排出貨：{product}");
}

// 外觀：知道流程順序的單一窗口
public class OrderFacade
{
    private readonly InventoryService _inventory = new();
    private readonly PaymentService _payment = new();
    private readonly ShippingService _shipping = new();

    public bool PlaceOrder(string product, decimal amount)
    {
        if (!_inventory.Check(product)) return false;
        if (!_payment.Pay(amount)) return false;
        _shipping.Ship(product);
        return true;
    }
}
```

執行結果：

```txt
1. 檢查庫存：馬克杯 有貨
2. 扣款 250 元
3. 安排出貨：馬克杯
下單成功
```

#### 什麼時候用／注意事項

- **子系統很複雜**：想提供簡單的預設用法，隱藏繁瑣的呼叫流程。
- **分層架構**：在層與層之間設一個入口，減少相依。
- **整合多個服務**：一個操作要依序呼叫多個類別或 API。
- **前端應用**：把多個 API 呼叫、資料轉換、狀態更新包成一個 Service 或 Custom Hook（例如 `useCheckout()`），或替地圖、圖表這類複雜函式庫包一層精簡的方法。

::: warning 注意
外觀如果什麼都管，會變成「上帝類別」，違反單一職責原則（SRP）。子系統本來就簡單時，不需要多包一層。
:::

## 轉接器模式 Adapter

#### 解決什麼問題

手上有一個能用的類別（舊系統、第三方套件），但它的介面和你的程式對不起來，而且**不能或不想修改它**。轉接器負責在中間做轉換。

三個角色：**目標介面（Target）** 是你期望的介面；**被轉接者（Adaptee）** 是介面不相容的既有類別；**轉接器（Adapter）** 實作目標介面，內部持有被轉接者。

#### 生活化比喻

出國用的萬用插頭：插座和你的充電器都不用改，中間加一個轉接頭就能用。

#### C# 範例

```cs
using System.Text.Json;
using System.Xml.Linq;

// 新程式只看得懂 JSON，透過轉接器就能使用舊系統
IUserSource source = new XmlToJsonAdapter(new LegacyXmlService());
Console.WriteLine(source.GetUserJson());

// 目標介面：新程式期望的樣子
public interface IUserSource
{
    string GetUserJson();
}

// 被轉接者：舊系統只會輸出 XML，而且不能改
public class LegacyXmlService
{
    public string GetXml() => "<user><name>Tom</name></user>";
}

// 轉接器：對外提供 JSON，對內呼叫舊系統
public class XmlToJsonAdapter : IUserSource
{
    private readonly LegacyXmlService _legacy;
    public XmlToJsonAdapter(LegacyXmlService legacy) => _legacy = legacy;

    public string GetUserJson()
    {
        var xml = XDocument.Parse(_legacy.GetXml());      // 讀取 XML
        var name = xml.Root!.Element("name")!.Value;      // 取出姓名
        return JsonSerializer.Serialize(new { name });    // 轉成 JSON
    }
}
```

執行結果：

```txt
{"name":"Tom"}
```

#### 什麼時候用／注意事項

- **整合舊系統或第三方套件**：想沿用既有類別，但介面不一致。
- **統一多個來源的介面**：功能類似、介面各異的類別，用同一種方式呼叫。
- **隔離外部相依**：以後換套件時只改轉接器，業務邏輯不用動（呼應依賴反轉原則 DIP）。
- **前端應用**：把後端欄位轉成前端統一的資料模型；把 `fetch` 與 `axios` 包成同一個 `IHttpFetcher` 介面；新舊元件之間的相容層。

::: warning 注意
如果可以直接修改原本的介面，就不需要多一層轉換。過度使用會讓呼叫鏈變長、除錯變難。
:::

## 合成模式 Composite

#### 解決什麼問題

資料是**樹狀結構**（部分－整體），但你不想每次都判斷「這是單一物件，還是一整群物件」。讓兩者實作同一個介面，呼叫端就能一視同仁。

三個角色：**元件（Component）** 是共同介面；**葉節點（Leaf）** 是沒有子節點的物件；**組合（Composite）** 是裝著子元件的容器，執行操作時會**遞迴**呼叫所有子元件。

#### 生活化比喻

電腦的資料夾：資料夾裡可以放檔案，也可以再放資料夾。不管點哪一個，都能查「它佔多少空間」。

#### C# 範例

```cs
var photos = new FolderItem("照片");
photos.Add(new FileItem("貓.jpg", 300));
photos.Add(new FileItem("狗.jpg", 200));

var root = new FolderItem("我的文件");
root.Add(photos);                              // 資料夾裡放資料夾
root.Add(new FileItem("履歷.pdf", 100));

// 不管是單一檔案還是整個資料夾，用法完全一樣
FileSystemItem[] items = { new FileItem("筆記.txt", 10), photos, root };
foreach (var item in items)
{
    Console.WriteLine($"{item.Name}：{item.GetSize()} KB");
}

// 元件
public abstract class FileSystemItem
{
    public string Name { get; }
    protected FileSystemItem(string name) => Name = name;
    public abstract long GetSize();
}

// 葉節點：檔案
public class FileItem : FileSystemItem
{
    private readonly long _size;
    public FileItem(string name, long size) : base(name) => _size = size;
    public override long GetSize() => _size;
}

// 組合：資料夾
public class FolderItem : FileSystemItem
{
    private readonly List<FileSystemItem> _children = new();
    public FolderItem(string name) : base(name) { }

    public void Add(FileSystemItem item) => _children.Add(item);
    public override long GetSize() => _children.Sum(c => c.GetSize());   // 遞迴
}
```

執行結果：

```txt
筆記.txt：10 KB
照片：500 KB
我的文件：600 KB
```

#### 什麼時候用／注意事項

- **資料是樹狀層級**：資料夾與檔案、選單與子選單、部門與員工。
- **想統一處理單一與群組**：例如一個按鈕和一整個面板都能呼叫 `render()`。
- **需要遞迴計算**：算整個資料夾大小、統計組織總人數。
- **前端應用**：DOM 樹、React／Vue 的元件樹、多層選單與導覽列。

::: warning 注意
結構本來就沒有層級時不需要用。如果葉節點和組合的行為差很多，共同介面會變得太寬鬆，葉節點被迫實作用不到的方法（違反介面隔離原則 ISP）。
:::

## 代理模式 Proxy

#### 解決什麼問題

不想讓呼叫端**直接**碰到某個物件：可能它建立起來很花時間、需要檢查權限，或結果可以快取。代理和本尊實作同一個介面，擋在前面決定「要不要、什麼時候」交給本尊。

#### 生活化比喻

明星的經紀人：找明星要先透過經紀人，由經紀人過濾、安排，真的需要時本人才出場。

#### C# 範例

打開相簿時先不載入大圖，等到真的要看才載入：

```cs
IImage photo = new ImageProxy("風景.jpg");
Console.WriteLine("相簿打開了（還沒載入大圖）");

photo.Show();   // 第一次：這時才真的載入
photo.Show();   // 第二次：直接用已經載入的

// 本尊和代理共同的介面
public interface IImage
{
    void Show();
}

// 本尊：一建立就要花時間載入
public class RealImage : IImage
{
    private readonly string _file;

    public RealImage(string file)
    {
        _file = file;
        Console.WriteLine($"從硬碟載入 {_file}（很花時間）");
    }

    public void Show() => Console.WriteLine($"顯示 {_file}");
}

// 代理：等到需要時才建立本尊
public class ImageProxy : IImage
{
    private readonly string _file;
    private RealImage? _real;

    public ImageProxy(string file) => _file = file;

    public void Show()
    {
        _real ??= new RealImage(_file);   // 還沒有才建立
        _real.Show();
    }
}
```

執行結果：

```txt
相簿打開了（還沒載入大圖）
從硬碟載入 風景.jpg（很花時間）
顯示 風景.jpg
顯示 風景.jpg
```

#### 什麼時候用／注意事項

| 代理種類 | 做什麼 |
| --- | --- |
| 虛擬代理 | 延遲建立昂貴的物件（上面的範例） |
| 保護代理 | 先檢查權限，通過才轉給本尊 |
| 快取代理 | 記住結果，重複的請求不再重算 |
| 遠端代理 | 讓遠端服務用起來像本機物件 |

- **前端應用**：圖片懶載入、API 回應快取；Vue 3 的響應式系統就是用 JavaScript 的 `Proxy` 物件攔截讀寫。

::: warning 注意
- 多一層就多一點複雜度，沒有要控制存取就不需要。
- 上面的寫法沒有處理多執行緒，多個執行緒同時呼叫時可改用 `Lazy` 類別。
- 和裝飾者長得很像，差別在**目的**：裝飾者是「加功能」，代理是「控制存取」。
:::

## 橋接模式 Bridge

又譯「橋梁模式」。

#### 解決什麼問題

一個東西有**兩個會各自變化的方向**（例如遙控器款式、裝置種類）。如果全用繼承，2 種遙控器乘上 2 種裝置就要 4 個類別，之後越乘越多。橋接模式把兩邊拆成獨立的階層，再用「持有參考」接起來。

#### 生活化比喻

遙控器和電器：遙控器可以出新款，電器也可以出新產品，兩邊只要約定好溝通方式，就能自由搭配。

#### C# 範例

```cs
// 遙控器和裝置可以自由搭配
var remote1 = new BasicRemote(new Tv());
remote1.PowerOn();

var remote2 = new MuteRemote(new Radio());
remote2.PowerOn();
remote2.Mute();

// 第一邊：裝置
public interface IDevice
{
    void TurnOn();
    void SetVolume(int volume);
}

public class Tv : IDevice
{
    public void TurnOn() => Console.WriteLine("電視：畫面亮起");
    public void SetVolume(int volume) => Console.WriteLine($"電視：音量 {volume}");
}

public class Radio : IDevice
{
    public void TurnOn() => Console.WriteLine("收音機：開始播音樂");
    public void SetVolume(int volume) => Console.WriteLine($"收音機：音量 {volume}");
}

// 第二邊：遙控器，_device 就是連接兩邊的「橋」
public class BasicRemote
{
    protected readonly IDevice _device;
    public BasicRemote(IDevice device) => _device = device;

    public void PowerOn() => _device.TurnOn();
}

// 新款遙控器：多了靜音鍵，裝置完全不用改
public class MuteRemote : BasicRemote
{
    public MuteRemote(IDevice device) : base(device) { }

    public void Mute() => _device.SetVolume(0);
}
```

執行結果：

```txt
電視：畫面亮起
收音機：開始播音樂
收音機：音量 0
```

#### 什麼時候用／注意事項

- **兩個維度都會擴充**：形狀 × 顏色、通知類型 × 發送管道、遙控器 × 裝置。
- **想在執行期間更換實作**：同一套上層邏輯，換不同的底層。
- **前端應用**：元件邏輯與渲染方式（主題、平台）分開，讓兩邊各自擴充。

::: warning 注意
- 只有一個方向會變化時，用橋接是多此一舉。
- 和轉接器的差別：轉接器通常是**事後**補救介面不合；橋接是**事先**設計好讓兩邊各自發展。
:::

## 蠅量級模式 Flyweight

又譯「享元模式」。

#### 解決什麼問題

程式要建立**大量**很相似的物件，很吃記憶體。把物件的資料分成兩種：

- **內部狀態**：大家都一樣、可以共用的（例如棋子顏色），存在物件裡，只建立一份。
- **外部狀態**：每次都不同的（例如下棋位置），使用時才由外面傳進去。

#### 生活化比喻

圍棋：棋盤上可以有幾百顆棋子，但其實只有「黑」和「白」兩種，不同的只是擺放位置。

#### C# 範例

```cs
var factory = new StoneFactory();

// 下了四手棋：(顏色, X, Y)
var moves = new[] { ("黑", 3, 3), ("白", 4, 4), ("黑", 5, 3), ("白", 3, 5) };
foreach (var (color, x, y) in moves)
{
    Stone stone = factory.Get(color);   // 拿共用的棋子
    stone.Place(x, y);                  // 位置是外部狀態，用的時候才傳入
}

Console.WriteLine($"下了 {moves.Length} 手，只建立了 {factory.Count} 個棋子物件");

// 共用物件：只保存內部狀態
public class Stone
{
    public string Color { get; }
    public Stone(string color) => Color = color;

    public void Place(int x, int y) => Console.WriteLine($"{Color}子下在 ({x}, {y})");
}

// 工廠：有現成的就重複使用
public class StoneFactory
{
    private readonly Dictionary<string, Stone> _stones = new();
    public int Count => _stones.Count;

    public Stone Get(string color)
    {
        if (!_stones.TryGetValue(color, out var stone))
        {
            stone = new Stone(color);
            _stones[color] = stone;
        }
        return stone;
    }
}
```

執行結果：

```txt
黑子下在 (3, 3)
白子下在 (4, 4)
黑子下在 (5, 3)
白子下在 (3, 5)
下了 4 手，只建立了 2 個棋子物件
```

#### 什麼時候用／注意事項

- **物件數量非常多**，而且大部分資料重複：遊戲裡的樹木與子彈、文字編輯器的字型樣式、地圖上的圖示。
- **前端應用**：事件委派（多個項目共用父層的一個事件監聽器）是類似的「共用」思路。

::: warning 注意
- 共用的物件要**不可變**，否則改一個等於全部都改到。
- 物件不多時，省下的記憶體抵不過多出來的複雜度。
- 多執行緒環境下，工廠的字典可改用 `ConcurrentDictionary`。
:::

## 容易搞混的比較

裝飾者、代理、轉接器、外觀都是「在外面包一層」，差別在目的：

| 模式 | 介面是否改變 | 目的 |
| --- | --- | --- |
| 裝飾者 | 不變 | 加功能 |
| 代理 | 不變 | 控制存取 |
| 轉接器 | 換成另一個介面 | 讓不相容的東西能合作 |
| 外觀 | 提供新的簡化介面 | 讓複雜的系統變好用 |
