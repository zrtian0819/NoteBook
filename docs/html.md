# HTML🦴

HTML(Hypertext Markup Language)，中文全名為「超文字標示語言」，是一種用來組織架構並呈現網頁內容的程式語言。網頁內容的組成可能包含了段落、清單、圖片或表格等。HTML 是一種基礎技術，常與 CSS、JavaScript 一起被眾多網站用於設計網頁、網頁應用程式以及行動應用程式的使用者介面。網頁瀏覽器可以讀取 HTML 檔案，並將其彩現成視覺化網頁。

## 基礎架構

HTML相當於網頁的骨架。以下為HTML最簡易的結構，其中`<head></head>`標籤內放置網頁中不會被顯示的重要資訊；`<body></body>`內則放置顯示於頁面的物件；`<script></script>`內則放置JavaScript程式碼。

```html
<!DOCTYPE html>   <!-- 宣告瀏覽器要用什麼版本翻譯 -->
<html>
    <head>
      <meta charset='UTF-8'>     <!-- 以「UTF-8」萬國碼編碼 -->
      <meta name='viewport' content='width=device-width, initial-scale=1.0'>   <!-- 要使用RWD響應式網頁的程式碼 -->
      <meta name='description' content='搜尋引擎上會呈列的引文'>
      <meta name='ketwords' content='搜尋引擎搜尋的字串(用空格隔開)'>
      
      <title>人天的網頁</title>
   
   <style>
     /*這裡放CSS*/ 
   </style>
   
    </head>
    
    <body>
   
     <!--這裡放各種元素-->

   
   <script>
     // 這裡放JavaScript
   </script>
    </body>
</html>
```

## 引入外部檔案

### 引入CSS

將以下語句放入`<meta></meta>`則可匯入CSS，其中style.css是要匯入的檔名。

```html
<link rel='stylesheet' href='style.css'>
```

### 引入JavaScript

將以下語句放入`<body></body>`標籤內的最下方可以引入Js，其中js/all.js是要匯入的檔名。

```html
<script src='js/all.js'></script>
```

## 常用的特殊字元

```html
<!--程式碼寫在內文的換行是沒有作用的-->

<br>  <!--內文中的換行-->
&nbsp;  <!--內文中的半形空格-->
```

## 語意標籤（Semantic Elements）

語意標籤與`<div></div>`標籤的功能相同，<br>但能讓使用者或與人協作時能更加容易辨識區塊中所放的內容為何。使用語意標籤不僅讓網頁結構更具邏輯性，還能提升 SEO(搜尋引擎最佳化)、可存取性、可讀性，並且使程式碼更容易維護，符合現代 Web 開發的最佳實踐。

```html
<header>放頁首、上方板塊、通常包含標題</header>
```

```html
<nav>選單、導覽、常用於menu</nav>
```

```html
<main>主要內容的區塊</main>
```

```html
<aside>側欄、附加內容、廣告、非主要資訊</aside>
```

```html
<article>文章內容</article>
```

```html
<section>自訂的區塊，例如數篇摘要要組成的空間</section>
```

```html
<mark>強調的內容區塊，像是螢光筆的部分</mark>
```

```html
<time>顯示時間的區塊</time>
```

```html
<details>定義可查看額外細節的部份</details>
```

```html
<footer>頁尾，網頁最底部的區塊</footer>
```

## 錨點

HTML中的錨點（Anchor）用法允許您在同一頁面內或不同頁面之間創建超連結，直接跳轉到指定的位置。這在長頁面或文檔中非常有用，可以快速導航到感興趣的部分。以下是HTML錨點的基本用法：

```html
<!--使用id創建錨點-->
<h2 id='section1'>第一節</h2>

<!--使用a標籤創建錨點的超連結-->
<a href='#section1'>跳轉到第一節</a>


<!--跨頁面的跳轉-->
<a href='page2.html#section1'>前往第二頁的第一節</a>
```

## figure 圖片組

```html
<figure>
    <img src='images/600x400/peach-flowers.jpg' width='600' alt='粉紅色的花'>
    <figcaption>圖片說明</figcaption>
</figure>
```

## table 表格

以下是表格標籤所代表的意義：

```html
<table> <!-- 定義整個表格 -->
<tr> <!-- table row -->
<th> <!-- table heading -->
<td> <!-- table data -->
```

`<thead>`標籤代表表頭，`<tbody>`代表表身，`<tfoot>`代表表尾。

```html
<table>
  <thead>
    <tr>
      <th colspan=3 >國立故宮博物院</th>  <!-- colspan=3 代表橫跨3欄位的意思 -->
    </tr>
  </thead>
  <tbody>
    <tr>
      <th>所屬部門</th>
      <th>員額</th>
      <th>授權法源</th>
    </tr>
  </tbody>
  <tr>
    <td>行政院</td>
    <td>502人</td>
    <td>行政院故宮博物院組織法</td>
  </tr>
  <tfoot>
    
  </tfoot>
</table>
```

![表格範例](/img/1_表格範例.png)

## input 使用者輸入

`<input>` 標籤是 HTML 中用來建立可互動的輸入欄位，用於讓用戶在表單中輸入資料。它是表單最常用的元素之一，並且可以透過不同的 type 屬性來定義多種類型的輸入欄位。

### 常見的屬性

**type**

定義輸入欄位的類型，如 text, password, email, number, checkbox, radio 等。

**name**

表單中用來標識該輸入欄位的名稱，表單提交時這個名稱將與輸入值一起發送。

**value**

定義輸入欄位的預設值。

**placeholder**

顯示在輸入欄位中的提示文字，當欄位為空時可見。

**required**

指定此輸入欄位在提交表單前必須填寫。

**disabled**

使輸入欄位無法被修改或選取。

**readonly**

讓欄位僅供讀取，但可被選中。

**autofocus**

當頁面載入時會直接選取在此input上。

**pattern🚧**

可以撰寫正規表達式以客製化表單應該正確輸入的內容。

\[範例與客製的反饋內容🚧...\]

### type的屬性值

**text**

單行文字輸入。

**password**

密碼輸入，輸入內容會以隱藏符號顯示。

**email**

電子郵件輸入，會自動驗證格式。

**number**

數字輸入，可以設置最小值和最大值。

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

**range**

範圍控制項的UI，也可以設定以上number所提及的屬性。

**checkbox**

多選框，允許多個選項。

**radio**

單選按鈕，從多個選項中選擇一個。

**submit**

送出表單的按鈕。通常在`<form></form>`內部的button的預設行為。

### datalist🚧

HTML 中的 `<datalist>` 元素用來定義一組選項，供 `<input>` 元素使用。當用戶在輸入欄位中輸入時，會根據 `<datalist>` 提供的選項顯示建議列表，類似於自動完成功能。

### details🚧

`<details>` 是 HTML5 中的一個互動元素，用來顯示可展開/收合的內容區域，通常搭配 `<summary>` 元素一起使用。當用戶點擊 `<summary>` 標籤時，會顯示或隱藏內部的細節內容，這在顯示額外資訊、FAQ（常見問題）或提供更多詳細內容時非常實用。

```html
<details>
  <summary>更多資訊</summary>
  <p>這裡是展開後的詳細內容。</p>
</details>
```

## form 表單🚧

⚠️form中有設定name屬性的資料才會送到後端。

```html
<form action='' method='get' > <!-- 寄送隱密資訊要用POST method='post' 不然預設都是'get' -->
  <label for='email'>帳號： </label>
  <input id='email' type='text' name='email' required> <!-- required代表必填否則無法提交 -->
  
  <br>
  <label for='passwords'>密碼： </label>
  <input id='passwords' type='text' name='passwords' required>
  
  <br>
  <button type='submit'>登入系統</button>
</form>
```

![表單範例](/img/2_表單範例.png)

### autocomplete

HTML 中的 `<form>` 元素和 `<input>` 元素可以使用 autocomplete 屬性來控制是否讓瀏覽器自動填充表單。這個屬性會根據用戶以前輸入的資料提供建議，或者自動填入先前的數據。其可以應用於 `<form>` 標籤，控制整個表單的自動填充行為。也可以應用於 `<input>` 元素，控制單個輸入欄位的自動填充行為。



==填在`<form></form>`上的情況==

**autocomplete='on'**

允許瀏覽器自動填充表單（預設值）。

**autocomplete='off'**

禁止瀏覽器自動填充表單。



==填在`<input></input>`上的情況==

**name**

用戶的全名。

**email**

電子郵件地址。

**username**

用戶名。

**current-password**

目前的密碼。

**new-password**

新密碼。

**tel**

電話號碼。

**address-line1**

**address-line2**

地址欄。

**postal-code**

郵政編碼。

## contenteditable 允許編輯

contenteditable 屬性可以讓 HTML 元素變成可編輯的區域，使用者可以直接在頁面上修改內容，有點類似`<textarea>`。以下是一個簡單的 contenteditable 範例。

```html
<div class='editable' contenteditable='true'>
  這是一個可編輯的區域，點擊後你可以直接修改這裡的文字。
</div>
```

## video 影片

以下程式碼可以讓網頁播放影片,其中可以設定較多的`<source>`，當source來源取得不到時會往下取用可使用的來源播放。

```html
<video autoplay muted poster='./images/09_laydown_scone.jpg' width='100%' loop controls controlslist='nodownload nofullscreen' disablepictureinpicture>
  <source src='./videos/video1.mp4' />
  <source src='./videos/video2.mp4' />
  <p>不支援影片播放</p>
</video>

<!-- 
以下為屬性的說明
  autoplay 自動播放
  muted 靜音
  poster 當影片不存在時可指定顯示的圖片
  loop 重複播放
  controls 影片控制項
  controlslist='nodownload nofullscreen' 不能下載以及不能全螢幕的設定
  disablepictureinpicture 不能子母畫面
-->
```

## 檔案預覽🚧




















