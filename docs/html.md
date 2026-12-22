# HTML

HTML(Hypertext Markup Language)，中文全名為「超文字標示語言」，是一種用來組織架構並呈現網頁內容的程式語言。網頁內容的組成可能包含了段落、清單、圖片或表格等。HTML 是一種基礎技術，常與 CSS、JavaScript 一起被眾多網站用於設計網頁、網頁應用程式以及行動應用程式的使用者介面。網頁瀏覽器可以讀取 HTML 檔案，並將其彩現成視覺化網頁。

## 基礎架構

HTML 相當於網頁的骨架。以下為 HTML 最簡易的結構：

| 區塊 | 放什麼 |
| --- | --- |
| `<head></head>` | 不會顯示在頁面上的重要資訊（編碼、標題、搜尋引擎描述、外部檔案） |
| `<body></body>` | 顯示在頁面上的所有內容 |
| `<script></script>` | JavaScript 程式碼 |

```html
<!DOCTYPE html>   <!-- 宣告瀏覽器要用什麼版本翻譯 -->
<html lang='zh-TW'>   <!-- lang 標示網頁語言，有助於螢幕閱讀器與搜尋引擎 -->
  <head>
    <meta charset='UTF-8'>     <!-- 以「UTF-8」萬國碼編碼 -->
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>   <!-- 要使用 RWD 響應式網頁的程式碼 -->
    <meta name='description' content='搜尋引擎上會呈列的引文'>
    <meta name='keywords' content='搜尋引擎搜尋的字串(用逗號隔開)'>

    <title>人天的網頁</title>

    <style>
      /* 這裡放 CSS */
    </style>
  </head>

  <body>
    <!-- 這裡放各種元素 -->

    <script>
      // 這裡放 JavaScript
    </script>
  </body>
</html>
```

## 引入外部檔案

### 引入 CSS

將以下語句放入 `<head></head>` 內即可匯入 CSS，其中 `style.css` 是要匯入的檔名。

```html
<link rel='stylesheet' href='style.css'>
```

### 引入 JavaScript

將以下語句放入 `<body></body>` 標籤內的最下方可以引入 JS，其中 `js/all.js` 是要匯入的檔名。

```html
<script src='js/all.js'></script>
```

想把 `<script>` 寫在 `<head>` 內也可以，但要搭配 `defer` 或 `async`，原因見下一節。

### defer 與 async

瀏覽器讀 HTML 是由上往下「解析」的，遇到一般的 `<script src>` 會**暫停解析**，先下載、執行完腳本才繼續。腳本放在 `<head>` 時，頁面就會卡住，而且腳本執行時後面的元素還不存在，用 `document.querySelector` 會抓不到東西。

`defer` 與 `async` 都能讓腳本「一邊解析 HTML 一邊下載」，差別在於**何時執行**：

| | 一般 | `async` | `defer` |
| --- | --- | --- | --- |
| 下載 | 暫停 HTML 解析 | 與解析同時進行 | 與解析同時進行 |
| 執行時機 | 下載完立刻執行 | 下載完立刻執行（會暫停解析） | HTML 解析完才執行（在 `DOMContentLoaded` 之前） |
| 執行順序 | 依出現順序 | **不保證**，誰先下載完誰先跑 | 依出現順序 |
| 能否操作 DOM | 只能操作已出現的元素 | 不一定 | 可以 |
| 適合 | 放在 `<body>` 最下方 | 獨立、不依賴其他腳本的程式 | 需要操作 DOM，或腳本之間有先後關係 |

```html
<head>
  <!-- defer：解析完才執行，且 jquery.js 一定先於 app.js -->
  <script src='js/jquery.js' defer></script>
  <script src='js/app.js' defer></script>

  <!-- async：下載完就跑，適合統計、廣告這類獨立的腳本 -->
  <script src='https://example.com/analytics.js' async></script>
</head>
```

::: tip 怎麼選？
- 一般的網頁功能、需要操作 DOM：用 `defer`，放在 `<head>` 就好。
- 完全獨立、不依賴任何東西的第三方腳本（統計、廣告）：用 `async`。
- 不確定時，選 `defer` 比較安全，因為執行順序可預測。
:::

::: warning 注意
- `defer`、`async` 只對有 `src` 的外部腳本有效，直接寫在 `<script>` 裡的程式碼會被忽略。
- 有先後相依的腳本不要用 `async`，否則可能 `app.js` 先跑，卻找不到還沒載入的 `jquery.js`，而且每次重新整理結果還可能不同。
- 同時寫 `defer` 與 `async` 時，以 `async` 為準。
- `<script type='module'>` 預設就是 `defer` 的行為，不需要再加。
:::

## 常用的特殊字元

程式碼寫在內文的換行是沒有作用的，要換行必須使用 `<br>`。另外 `<`、`>` 這類本身就是 HTML 語法的字元，要顯示在頁面上時需要改用實體（entity）寫法。

| 想顯示的字元 | 寫法 | 說明 |
| --- | --- | --- |
| 換行 | `<br>` | 內文中的換行 |
| 半形空格 | `&nbsp;` | 不會被瀏覽器合併掉的空白 |
| `<` | `&lt;` | 小於、標籤的開頭 |
| `>` | `&gt;` | 大於、標籤的結尾 |
| `&` | `&amp;` | 「&」本身 |
| `"` | `&quot;` | 寫在屬性值裡的雙引號 |
| © | `&copy;` | 版權符號 |

```html
<!--程式碼寫在內文的換行是沒有作用的-->

第一行<br>第二行
價格&nbsp;&nbsp;&nbsp;100
&lt;div&gt; 會直接顯示成文字
```

## 語意標籤

語意標籤（Semantic Elements）與 `<div></div>` 標籤的功能相同，但能讓使用者或與人協作時能更加容易辨識區塊中所放的內容為何。使用語意標籤不僅讓網頁結構更具邏輯性，還能提升 SEO(搜尋引擎最佳化)、可存取性、可讀性，並且使程式碼更容易維護，符合現代 Web 開發的最佳實踐。

| 標籤 | 用途 |
| --- | --- |
| `<header>` | 放頁首、上方板塊、通常包含標題 |
| `<nav>` | 選單、導覽、常用於 menu |
| `<main>` | 主要內容的區塊 |
| `<aside>` | 側欄、附加內容、廣告、非主要資訊 |
| `<article>` | 文章內容 |
| `<section>` | 自訂的區塊，例如數篇摘要要組成的空間 |
| `<mark>` | 強調的內容區塊，像是螢光筆的部分 |
| `<time>` | 顯示時間的區塊 |
| `<details>` | 定義可查看額外細節的部份 |
| `<footer>` | 頁尾，網頁最底部的區塊 |

一個典型的頁面，大致會這樣組合：

```html
<body>
  <header>頁首（Logo、標題）</header>
  <nav>導覽列</nav>

  <main>
    <article>
      <h1>文章標題</h1>
      <section>第一段內容</section>
      <section>第二段內容</section>
    </article>
    <aside>側欄</aside>
  </main>

  <footer>頁尾（版權資訊）</footer>
</body>
```

::: warning 注意
`<main>` 在一個頁面中只應該出現一次。沒有特別意義、只是為了排版或套用樣式的區塊，仍然使用 `<div>` 即可。
:::

## 錨點

HTML 中的錨點（Anchor）用法允許您在同一頁面內或不同頁面之間創建超連結，直接跳轉到指定的位置。這在長頁面或文檔中非常有用，可以快速導航到感興趣的部分。以下是 HTML 錨點的基本用法：

```html
<!--使用 id 創建錨點-->
<h2 id='section1'>第一節</h2>

<!--使用 a 標籤創建錨點的超連結-->
<a href='#section1'>跳轉到第一節</a>


<!--跨頁面的跳轉-->
<a href='page2.html#section1'>前往第二頁的第一節</a>
```

::: tip 小提醒
- `id` 在同一頁面中必須是唯一的。
- 想讓跳轉變成平滑捲動，在 CSS 加上 `html { scroll-behavior: smooth; }` 即可。
:::

## figure 圖片組

`<figure>` 用來包住圖片、圖表、程式碼等「獨立的內容」，並可用 `<figcaption>` 加上說明文字。

```html
<figure>
    <img src='images/600x400/peach-flowers.jpg' width='600' alt='粉紅色的花'>
    <figcaption>圖片說明</figcaption>
</figure>
```

`<img>` 常用的屬性：

| 屬性 | 說明 |
| --- | --- |
| `src` | 圖片路徑 |
| `alt` | 圖片無法顯示時的替代文字，也是螢幕閱讀器會唸出的內容，建議一定要寫 |
| `width` / `height` | 圖片尺寸，事先指定可避免載入時版面跳動 |
| `loading='lazy'` | 圖片進入畫面附近才載入，適合長頁面 |

## table 表格

以下是表格標籤所代表的意義：

| 標籤 | 意義 |
| --- | --- |
| `<table>` | 定義整個表格 |
| `<tr>` | table row，一列 |
| `<th>` | table heading，標題儲存格（預設粗體置中） |
| `<td>` | table data，一般儲存格 |
| `<thead>` | 表頭 |
| `<tbody>` | 表身 |
| `<tfoot>` | 表尾，常用來放合計 |

合併儲存格用 `colspan`（橫跨幾欄）與 `rowspan`（直跨幾列）。

```html
<table>
  <thead>
    <tr>
      <th colspan='3'>國立故宮博物院</th>  <!-- colspan='3' 代表橫跨 3 欄位的意思 -->
    </tr>
    <tr>
      <th>所屬部門</th>
      <th>員額</th>
      <th>授權法源</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>行政院</td>
      <td>502人</td>
      <td>行政院故宮博物院組織法</td>
    </tr>
  </tbody>
</table>
```

HTML 本身只負責結構，不會畫框線。下圖的框線是另外用 CSS 加上去的：

```css
table, th, td {
  border: 1px solid #000;
  border-collapse: collapse;   /* 讓相鄰框線合併成一條 */
}
```

![表格範例](/img/1_表格範例.png)

## input 使用者輸入

`<input>` 標籤是 HTML 中用來建立可互動的輸入欄位，用於讓用戶在表單中輸入資料。它是表單最常用的元素之一，並且可以透過不同的 type 屬性來定義多種類型的輸入欄位。

### 常見的屬性

| 屬性 | 說明 |
| --- | --- |
| `type` | 定義輸入欄位的類型，如 text, password, email, number, checkbox, radio 等 |
| `name` | 表單中用來標識該輸入欄位的名稱，表單提交時這個名稱將與輸入值一起發送 |
| `value` | 定義輸入欄位的預設值 |
| `placeholder` | 顯示在輸入欄位中的提示文字，當欄位為空時可見 |
| `required` | 指定此輸入欄位在提交表單前必須填寫 |
| `disabled` | 使輸入欄位無法被修改或選取，也不會隨表單送出 |
| `readonly` | 讓欄位僅供讀取，但可被選中，也會隨表單送出 |
| `autofocus` | 當頁面載入時會直接選取在此 input 上 |
| `pattern` | 以正規表達式限制輸入內容，見下方說明 |

### pattern 自訂輸入格式

`pattern` 可以撰寫正規表達式，限制欄位必須輸入的格式，提交表單時瀏覽器會自動檢查，不符合就擋下來。

```html
<form>
  <label for='zip'>郵遞區號：</label>
  <input id='zip' name='zip' pattern='[0-9]{3,6}' title='請輸入 3 到 6 位數字' required>
  <button type='submit'>送出</button>
</form>
```

- 正規表達式會自動比對**整個**輸入值，不需要再寫 `^` 與 `$`。
- `title` 的內容會附在瀏覽器預設的錯誤訊息後面。
- 只有 text、search、url、tel、email、password 這幾種 type 支援 `pattern`。

想完全客製錯誤訊息，可以搭配 JavaScript 的 `setCustomValidity()`：

```html
<input id='phone' name='phone' pattern='09[0-9]{8}' required>

<script>
  const phone = document.querySelector('#phone');

  phone.addEventListener('input', () => {
    phone.setCustomValidity('');   // 先清掉舊訊息，否則欄位會一直被視為無效
    if (phone.validity.patternMismatch) {
      phone.setCustomValidity('請輸入 09 開頭的 10 碼手機號碼');
    }
  });
</script>
```

也可以用 CSS 的 `:invalid` 替不合格的欄位加上樣式：

```css
input:invalid {
  border-color: crimson;
}
```

### type 的屬性值

| 值 | 說明 |
| --- | --- |
| `text` | 單行文字輸入 |
| `password` | 密碼輸入，輸入內容會以隱藏符號顯示 |
| `email` | 電子郵件輸入，會自動驗證格式 |
| `number` | 數字輸入，可以設置最小值和最大值 |
| `range` | 範圍控制項的 UI（拖曳滑桿），也可以設定 number 所提及的屬性 |
| `checkbox` | 多選框，允許多個選項 |
| `radio` | 單選按鈕，從多個選項中選擇一個 |
| `submit` | 送出表單的按鈕。通常是 `<form></form>` 內部 button 的預設行為 |
| `date` | 日期選擇器 |
| `tel` | 電話號碼輸入（手機上會跳出數字鍵盤） |
| `file` | 選擇檔案，見下方「檔案預覽」 |
| `hidden` | 隱藏欄位，不顯示但會隨表單送出 |

**number**

```html
<label for='quantity'>數量:</label>
<input type='number' id='quantity' name='quantity' min='1' max='10' step='1' value='1'>

<!--
min:最小值
max:最大值
step:控制數量每次增加或減少的量
value:初始值
-->
```

**radio 與 checkbox**

radio 要設定相同的 `name` 才會互斥（同一組只能選一個）；checkbox 則可以多選。用 `<label>` 把文字包起來，點文字也能選取。

```html
<!-- radio：name 相同才是同一組 -->
<label><input type='radio' name='size' value='M' checked> M</label>
<label><input type='radio' name='size' value='L'> L</label>

<!-- checkbox：可多選 -->
<label><input type='checkbox' name='topping' value='cheese'> 起司</label>
<label><input type='checkbox' name='topping' value='egg'> 蛋</label>
```

### datalist

HTML 中的 `<datalist>` 元素用來定義一組選項，供 `<input>` 元素使用。當用戶在輸入欄位中輸入時，會根據 `<datalist>` 提供的選項顯示建議列表，類似於自動完成功能。

做法是讓 `<input>` 的 `list` 屬性，對應到 `<datalist>` 的 `id`：

```html
<label for='browser'>選擇瀏覽器：</label>
<input list='browsers' id='browser' name='browser'>

<datalist id='browsers'>
  <option value='Chrome'>
  <option value='Firefox'>
  <option value='Safari'>
  <option value='Edge'>
</datalist>
```

::: tip 和 select 的差別
`<select>` 只能選清單裡的項目；`<datalist>` 只是「建議」，使用者仍可輸入清單以外的內容。
:::

### details

`<details>` 是 HTML5 中的一個互動元素，用來顯示可展開/收合的內容區域，通常搭配 `<summary>` 元素一起使用。當用戶點擊 `<summary>` 標籤時，會顯示或隱藏內部的細節內容，這在顯示額外資訊、FAQ（常見問題）或提供更多詳細內容時非常實用。

```html
<details>
  <summary>更多資訊</summary>
  <p>這裡是展開後的詳細內容。</p>
</details>
```

- 加上 `open` 屬性，預設就是展開狀態：`<details open>`。
- 多個 `<details>` 設定相同的 `name`，就會變成手風琴效果（一次只展開一個），較新的瀏覽器才支援。

```html
<details name='faq' open>
  <summary>如何退貨？</summary>
  <p>收到商品後 7 天內可申請退貨。</p>
</details>
<details name='faq'>
  <summary>運費怎麼算？</summary>
  <p>單筆滿額免運。</p>
</details>
```

## form 表單

`<form>` 用來把多個輸入欄位包在一起，按下送出按鈕時，一次把資料交給後端處理。

::: warning 注意
form 中有設定 `name` 屬性的欄位，資料才會送到後端。
:::

```html
<form action='' method='get' > <!-- 寄送隱密資訊要用 POST：method='post'，不然預設都是 'get' -->
  <label for='email'>帳號： </label>
  <input id='email' type='text' name='email' required> <!-- required 代表必填否則無法提交 -->

  <br>
  <label for='passwords'>密碼： </label>
  <input id='passwords' type='password' name='passwords' required>

  <br>
  <button type='submit'>登入系統</button>
</form>
```

![表單範例](/img/2_表單範例.png)

### form 的常用屬性

| 屬性 | 說明 |
| --- | --- |
| `action` | 資料要送往的網址，留空代表送回目前這一頁 |
| `method` | 送出方式，`get` 或 `post`，見下表 |
| `enctype` | 資料的編碼方式，上傳檔案時要設為 `multipart/form-data` |
| `novalidate` | 關閉瀏覽器內建的驗證（`required`、`pattern` 等都不會擋） |
| `target` | 送出後結果顯示的位置，`_blank` 表示開新分頁 |

### GET 與 POST

| | GET | POST |
| --- | --- | --- |
| 資料放在哪 | 網址後面（`?email=abc&...`） | 請求的內容中，網址上看不到 |
| 適合 | 搜尋、篩選等「查詢」 | 登入、註冊、新增資料等「變更」 |
| 注意 | 資料會留在網址與瀏覽紀錄，**不要放密碼** | 重新整理頁面時瀏覽器會詢問是否重送 |

### 表單常用的其他元素

除了 `<input>`，表單還有下拉選單、多行文字與按鈕可以使用：

```html
<form action='' method='post'>
  <fieldset>
    <legend>訂購資料</legend> <!-- fieldset 把相關欄位框成一組，legend 是這一組的標題 -->

    <label for='city'>縣市：</label>
    <select id='city' name='city'>
      <option value=''>請選擇</option>
      <option value='taipei'>台北</option>
      <option value='taichung'>台中</option>
    </select>

    <br>
    <label for='note'>備註：</label>
    <textarea id='note' name='note' rows='4' cols='30'></textarea>
  </fieldset>

  <button type='submit'>送出</button>
  <button type='reset'>清除</button>
  <button type='button'>一般按鈕（不會送出表單）</button>
</form>
```

| 元素 | 說明 |
| --- | --- |
| `<select>` + `<option>` | 下拉選單；加上 `multiple` 可多選 |
| `<textarea>` | 多行文字輸入，用 `rows` 與 `cols` 設定大小 |
| `<button>` | `type` 預設是 `submit`，不想送出表單時要明確寫 `type='button'` |
| `<fieldset>` + `<legend>` | 將相關欄位分組 |
| `<label>` | 欄位的說明文字，`for` 對應欄位的 `id`，點文字就能聚焦欄位 |

### autocomplete

HTML 中的 `<form>` 元素和 `<input>` 元素可以使用 autocomplete 屬性來控制是否讓瀏覽器自動填充表單。這個屬性會根據用戶以前輸入的資料提供建議，或者自動填入先前的數據。其可以應用於 `<form>` 標籤，控制整個表單的自動填充行為。也可以應用於 `<input>` 元素，控制單個輸入欄位的自動填充行為。

#### 填在 `<form>` 上的情況

| 值 | 說明 |
| --- | --- |
| `on` | 允許瀏覽器自動填充表單（預設值） |
| `off` | 禁止瀏覽器自動填充表單 |

#### 填在 `<input>` 上的情況

| 值 | 說明 |
| --- | --- |
| `name` | 用戶的全名 |
| `email` | 電子郵件地址 |
| `username` | 用戶名 |
| `current-password` | 目前的密碼 |
| `new-password` | 新密碼 |
| `tel` | 電話號碼 |
| `address-line1` / `address-line2` | 地址欄 |
| `postal-code` | 郵政編碼 |

```html
<input type='email' name='email' autocomplete='email'>
<input type='password' name='pwd' autocomplete='current-password'>
```

## contenteditable 允許編輯

contenteditable 屬性可以讓 HTML 元素變成可編輯的區域，使用者可以直接在頁面上修改內容，有點類似 `<textarea>`。以下是一個簡單的 contenteditable 範例。

```html
<div class='editable' contenteditable='true'>
  這是一個可編輯的區域，點擊後你可以直接修改這裡的文字。
</div>
```

屬性值可以是 `true`（可編輯）、`false`（不可編輯）或 `plaintext-only`（只允許輸入純文字，不會貼上格式）。

::: tip 內容不會自動儲存
使用者改過的內容只存在於頁面上，重新整理就消失。需要保存時，要用 JavaScript 讀出內容再自行處理：

```js
const box = document.querySelector('.editable');

box.addEventListener('input', () => {
  console.log(box.textContent);   // 目前的純文字內容；需要保留格式可改讀 innerHTML
});
```
:::

## video 影片

以下程式碼可以讓網頁播放影片，其中可以設定較多的 `<source>`，當 source 來源取得不到時會往下取用可使用的來源播放。

```html
<video autoplay muted poster='./images/09_laydown_scone.jpg' width='100%' loop controls controlslist='nodownload nofullscreen' disablepictureinpicture>
  <source src='./videos/video1.mp4' />
  <source src='./videos/video2.mp4' />
  <p>不支援影片播放</p>
</video>
```

| 屬性 | 說明 |
| --- | --- |
| `autoplay` | 自動播放（多數瀏覽器要求同時加上 `muted` 才會真的自動播放） |
| `muted` | 靜音 |
| `poster` | 影片播放前（載入中）顯示的預覽圖 |
| `loop` | 重複播放 |
| `controls` | 顯示影片控制項 |
| `controlslist='nodownload nofullscreen'` | 不能下載以及不能全螢幕的設定 |
| `disablepictureinpicture` | 不能子母畫面 |
| `playsinline` | 在 iPhone 上直接在頁面內播放，而不是強制全螢幕 |
| `preload` | 預先載入的程度：`none`、`metadata`、`auto` |

`<p>` 內的文字是「後備內容」，只有在瀏覽器完全不支援 `<video>` 時才會顯示。

::: tip 音訊
播放音訊使用 `<audio>`，用法和 `<video>` 相同，同樣可以搭配 `controls`、`loop`、`<source>`。
:::

## 檔案預覽

`<input type='file'>` 可以讓使用者選擇檔案。若選的是圖片，可以在**上傳之前**先在頁面上預覽。

```html
<input type='file' id='file' accept='image/*'>
<img id='preview' alt='預覽圖' width='300'>

<script>
  const file = document.querySelector('#file');
  const preview = document.querySelector('#preview');

  file.addEventListener('change', () => {
    const f = file.files[0];      // 使用者選到的第一個檔案
    if (!f) return;

    preview.src = URL.createObjectURL(f);   // 產生一個只在本機有效的暫時網址，不需要上傳就能顯示
    preview.onload = () => URL.revokeObjectURL(preview.src);   // 圖片載入後釋放記憶體
  });
</script>
```

| 屬性 | 說明 |
| --- | --- |
| `accept` | 限制可選的檔案類型，如 `image/*`、`.pdf`、`image/png, image/jpeg` |
| `multiple` | 允許一次選擇多個檔案，這時 `file.files` 會有多筆 |
| `capture` | 在手機上直接開啟相機拍照 |

::: warning 上傳檔案別忘了
- `<form>` 要設定 `method='post'` 與 `enctype='multipart/form-data'`，檔案才會真的送到後端。
- `accept` 只是方便使用者選擇，不能當作安全檢查，後端一定要自己驗證檔案類型與大小。
:::
