# 設計模式概覽與 SOLID

程式設計模式（Design Patterns）並不是可以直接複製貼上的程式碼或函式庫，而是 **經驗的結晶**：針對特定情境下，如何組織程式碼、類別與物件的 **指導方針或藍圖**。它能讓程式碼更具彈性、可讀性、可維護性與可重用性。

==旨在讓程式碼更容易維護，維持可擴充性，降低痛苦指數。==

## 核心概念

### 什麼是模式

在軟體設計中，模式（Pattern）是指在特定環境下，針對某個經常出現的問題所提出的 ==一個經過驗證的解決方案==。

### 使用模式的優點

- **通用語言（Common Vocabulary）**：讓工程師之間能用標準化的術語溝通設計決策，例如一提到「Factory 模式」，大家就能立刻理解意圖。
- **可重用性（Reusability）**：把已被證明有效的設計應用到新的專案中。
- **可維護性（Maintainability）**：程式碼結構化、模組化，方便後續修改與擴展。
- **抽象化（Abstraction）**：隱藏複雜的實作細節。

## GoF 三大分類

GoF（The Gang of Four，四人幫）指的是經典著作《Design Patterns》的四位作者，他們把 23 個模式分成三類：

| 分類 | 目的（解決的問題） | 關鍵概念 | 前端應用情境 |
| --- | --- | --- | --- |
| **創建型（Creational）** | 如何 **創建物件**，使物件的實例化過程與程式邏輯解耦 | 隱藏物件的創建細節 | 全域服務管理、配置載入、根據條件創建不同類型的元件 |
| **結構型（Structural）** | 如何 **組織類別和物件**，形成更大的結構和功能 | 如何把多個獨立部分組合起來 | UI 元件的層次結構、增強元件行為而不修改核心程式碼 |
| **行為型（Behavioral）** | 如何定義 **物件之間的溝通** 以及 **職責的分配** | 確定物件之間的互動模式 | 事件處理、狀態管理、命令執行 |

## 模式索引

| 模式 | 類型 | 一句話用途 |
| --- | --- | --- |
| 單例 Singleton | [創建型](./creational) | 確保一個類別只會被實體化一次 |
| 簡單工廠 Simple Factory ※ | [創建型](./creational) | 由一個工廠依照參數決定要建立哪種物件 |
| 工廠方法 Factory Method | [創建型](./creational) | 讓子類別決定要建立哪種物件 |
| 抽象工廠 Abstract Factory | [創建型](./creational) | 一次建立一整組互相搭配的物件 |
| 建造者 Builder | [創建型](./creational) | 把複雜物件一步一步組裝起來 |
| 原型 Prototype | [創建型](./creational) | 複製現有物件來產生新物件 |
| 裝飾者 Decorator | [結構型](./structural) | 不改原本的類別，動態加上新功能 |
| 外觀 Facade | [結構型](./structural) | 用一個簡單的入口包住複雜的子系統 |
| 轉接器 Adapter | [結構型](./structural) | 讓介面不相容的類別可以合作 |
| 合成 Composite | [結構型](./structural) | 用同一種方式操作單一物件與整個樹狀群組 |
| 代理 Proxy | [結構型](./structural) | 用替身控制對真正物件的存取 |
| 橋接 Bridge | [結構型](./structural) | 把抽象與實作分開，兩邊各自擴充 |
| 蠅量級 Flyweight | [結構型](./structural) | 共用相同的資料，節省記憶體 |
| 樣版方法 Template Method | [行為型](./behavioral) | 父類別固定流程，子類別填入步驟細節 |
| 觀察者 Observer | [行為型](./behavioral) | 狀態改變時，自動通知所有訂閱者 |
| 命令 Command | [行為型](./behavioral) | 把請求包成物件，方便排隊、記錄與復原 |
| 策略 Strategy | [行為型](./behavioral) | 把可替換的做法各自封裝，隨時切換 |
| 狀態 State | [行為型](./behavioral) | 物件的行為隨內部狀態而改變 |
| 走訪器 Iterator | [行為型](./behavioral) | 不暴露內部結構，就能逐一取得元素 |
| 責任鏈 Chain of Responsibility | [行為型](./behavioral) | 請求沿著一串處理者往下傳，直到有人處理 |
| 解譯器 Interpreter | [行為型](./behavioral) | 替簡單的語言定義文法並解讀 |
| 中介者 Mediator | [行為型](./behavioral) | 物件透過中間人溝通，避免彼此牽扯 |
| 備忘錄 Memento | [行為型](./behavioral) | 把狀態存起來，之後可以還原 |
| 拜訪者 Visitor | [行為型](./behavioral) | 不改物件結構，就能新增操作 |

※ 簡單工廠 **不屬於** GoF 的 23 種設計模式，比較像常見的程式寫法，但很適合當作學習工廠模式的起點。所以表中共有 24 個。

## 7 天學會設計模式

::: info 出處
以下內容取自「Yan硯取歪」著作的重點內容，作為筆記使用，以提升軟體工程師的技術。
:::

每一種設計模式都是用來解決重複出現的問題，例如 **單例模式（Singleton）** 就是為了確保一個類別只會 **被實體化一次**。學習設計模式最困難的不是範例程式碼的複雜度，而是搞清楚這個模式要解決怎麼樣的問題、什麼時機適合使用，這才是學習的重心。

## SOLID 五大原則

SOLID 是物件導向程式設計的 5 項基本原則。

| 縮寫 | 原則英文全名 | 中文名稱 | 核心概念簡述 |
| --- | --- | --- | --- |
| **S** | Single Responsibility Principle | 單一職責原則 | 一個類別只應該有一個改變的理由 |
| **O** | Open/Closed Principle | 開放／封閉原則 | 程式實體（類別、模組、函式等）應該對擴展開放，但對修改封閉 |
| **L** | Liskov Substitution Principle | 里氏替換原則 | 子類別必須能夠替換父類別，而不影響程式的正確性 |
| **I** | Interface Segregation Principle | 介面隔離原則 | 不應該強迫任何客戶端依賴它不需要的方法 |
| **D** | Dependency Inversion Principle | 依賴反轉原則 | 高層模組不應依賴低層模組，兩者都應依賴抽象；抽象不應依賴細節，細節應依賴抽象 |

### S：單一職責原則 SRP

> 核心思想：**一個類別只做一件事，並把它做好。**

- 把 **不同的職責**（例如資料處理、資料呈現、資料儲存）分拆到不同的類別或模組中。
- **好處**：某個職責的邏輯需要修改時，只影響一個類別，不會波及不相關的功能，大大降低程式碼的脆弱性。
- **前端實例**：在 React / Vue 中，一個元件不應該同時負責資料獲取、業務邏輯和 UI 渲染，可以把資料獲取邏輯抽到 Custom Hook 或 Service 層。

```csharp
// ❌ 不好：一個 Order 類別又算錢、又印收據、又存資料庫

// ✅ 好：各做各的事
class Order
{
    public int Total() => 100;
}

class ReceiptPrinter
{
    public void Print(Order order) => Console.WriteLine($"總金額：{order.Total()}");
}

class OrderRepository
{
    public void Save(Order order) => Console.WriteLine("訂單已存檔");
}
```

### O：開放／封閉原則 OCP

> 核心思想：**軟體實體應該對擴展開放，對修改封閉。**

- 需要新增功能時，應該 **透過增加新的程式碼**（擴展），而不是修改已有的、測試通過的程式碼（封閉）。
- 通常依賴 **抽象化**（介面或抽象類別）來實現。
- **好處**：舊程式碼不用動，回歸測試的範圍大幅縮小，提高穩定性。
- **前端實例**：設計元件庫時，用 Strategy 模式處理不同樣式或行為，新增樣式只要繼承或實作新類別，不必修改舊的樣式處理函式。

```csharp
// ❌ 不好：每多一種會員，就要回頭改同一串 if

// ✅ 好：新增折扣＝新增一個類別，舊程式不用動
interface IDiscount
{
    int Apply(int price);
}

class VipDiscount : IDiscount
{
    public int Apply(int price) => price * 80 / 100;   // 8 折
}

class StudentDiscount : IDiscount
{
    public int Apply(int price) => price * 90 / 100;   // 9 折
}

class Checkout
{
    public int Pay(int price, IDiscount discount) => discount.Apply(price);
}
```

### L：里氏替換原則 LSP

> 核心思想：**子類別必須能夠替代父類別，並且不破壞程式的預期行為。**

- 這是關於 **繼承** 的原則，不只要求型別相符，更要求 **行為** 相容。
- 程式若依賴父類別的行為，換成子類別後邏輯仍必須正確。
- **違反的情況**：子類別覆寫方法時，丟出父類別未預期的例外，或產生不合理的副作用。
- **前端實例**：設計 TypeScript 介面或抽象類別時，確保實作者始終遵守介面定義的契約與行為。

```csharp
// ❌ 不好：Bird 有 Fly()，但企鵝繼承後只能丟出例外

// ✅ 好：只有會飛的鳥才有 Fly()
class Bird
{
    public void Eat() => Console.WriteLine("吃東西");
}

class FlyingBird : Bird
{
    public void Fly() => Console.WriteLine("飛起來了");
}

class Sparrow : FlyingBird { }   // 麻雀：會吃、會飛
class Penguin : Bird { }         // 企鵝：會吃、不會飛
```

### I：介面隔離原則 ISP

> 核心思想：**把不同的功能分到不同的介面，客戶端不應該被強迫依賴它不需要的介面。**

- 建立 **小而專用** 的介面（或 TypeScript 的 `type` / `interface`），而不是大而全的「胖介面」。
- **好處**：避免實作介面的類別或模組被迫實作根本用不到的方法。
- **前端實例**：不要讓所有元件都依賴一個包含 20 個方法的全域 Service，應拆成 `UserService`、`LogService` 等單一職責的介面，元件只依賴需要的那幾個。

```csharp
// ❌ 不好：IWorker 同時有 Work() 和 Eat()，機器人被迫實作「吃飯」

// ✅ 好：拆成兩個小介面
interface IWorkable { void Work(); }
interface IEatable { void Eat(); }

class Human : IWorkable, IEatable
{
    public void Work() => Console.WriteLine("上班");
    public void Eat() => Console.WriteLine("吃飯");
}

class Robot : IWorkable
{
    public void Work() => Console.WriteLine("運轉");
}
```

### D：依賴反轉原則 DIP

> 核心思想：**依賴於抽象，而不是依賴於具體實現。**

- 所謂「反轉」，是指傳統的依賴方向（高層模組依賴低層模組）被反過來：現在兩者都依賴一個 **抽象層**（例如介面）。
- **高層模組**：應用程式的業務邏輯。
- **低層模組**：具體的實作細節（例如 API 請求、資料庫操作）。
- **好處**：達到高度的解耦與彈性，是實現 OCP 的重要基礎。
- **前端實例**：業務邏輯元件（高層）不直接 `new` 一個 `HttpClient`（低層），而是依賴抽象的 `IHttpFetcher` 介面。底層不論用 `fetch` 還是 `axios`，業務邏輯都不用改。這也是 **依賴注入（Dependency Injection, DI）** 的核心精神。

```csharp
// ❌ 不好：OrderService 裡面直接 new EmailSender()，想改發簡訊就得改它

// ✅ 好：OrderService 只認識介面，要用哪一種由外面決定
interface IMessageSender
{
    void Send(string message);
}

class EmailSender : IMessageSender
{
    public void Send(string message) => Console.WriteLine($"Email：{message}");
}

class SmsSender : IMessageSender
{
    public void Send(string message) => Console.WriteLine($"簡訊：{message}");
}

class OrderService
{
    private readonly IMessageSender _sender;

    public OrderService(IMessageSender sender) => _sender = sender;

    public void PlaceOrder() => _sender.Send("訂單成立");
}

// 使用方式：new OrderService(new SmsSender()).PlaceOrder();
```

在 C# 專案中實際怎麼做依賴注入，可以參考 [依賴注入與即時通訊](/csharp/di-realtime)。
