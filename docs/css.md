# CSS

CSS（階層式樣式表） 是一種用來設定網頁的樣式及佈局的語言。它能讓你在 HTML 文件中的元素上套用不同的頁面樣式，例如改變字體、顏色、尺寸、擺放位置、拆分為多欄，或是添加動畫效果和其他裝飾的特性。CSS 既非標準程式語言，也不是標記語言，而是一種風格頁面語言。透過 CSS，你可以為網頁元素指定不同的外觀和排版，使網頁更具吸引力且易於閱讀。

## 如何引入 CSS?

有三種方式可以把 CSS 套用到 HTML 上：

| 方式 | 寫法 | 說明 |
| --- | --- | --- |
| 外部樣式表 | `<link rel='stylesheet' href='style.css'>` | **最推薦**。樣式與結構分開，多個頁面可共用，瀏覽器也能快取 |
| 內部樣式表 | `<style>` 寫在 `<head>` 內 | 只有單一頁面使用，或練習、示範時方便 |
| 行內樣式 | `<p style='color: red;'>` | 優先權最高、無法重複使用，只適合臨時測試或由 JavaScript 動態設定 |

```html
<head>
  <!-- 外部樣式表 -->
  <link rel='stylesheet' href='style.css'>

  <!-- 內部樣式表 -->
  <style>
    p { color: red; }
  </style>
</head>

<!-- 行內樣式 -->
<p style='color: red; font-size: 20px;'>文字</p>
```

## 語法結構

CSS 由一條一條的「規則」組成，每條規則包含**選擇器**（要選誰）與**宣告區塊**（要怎麼改），宣告之間用分號隔開。

```css
/* 這是註解 */
selector {
    屬性: 屬性值;
    屬性: 屬性值;
}

/* 範例 */
p {
    color: red;        /* 屬性 color，屬性值 red */
    font-size: 16px;
}
```

## 選擇器

### 基本選擇器

| 選擇器 | 寫法 | 說明 |
| --- | --- | --- |
| 通配符 | `*` | 選取頁面中所有元素，通常用於基本設定，例如設定字體或內外邊距 |
| 元素（標籤） | `p`、`h1`、`div` | 選取某種元素的所有實例 |
| 類別（Class） | `.card` | 根據元素的 class 值選中某些元素，用於差異化樣式設定 |
| ID | `#header` | 根據元素的唯一 id 值選中某個元素，每個 ID 在頁面中應該是唯一的 |

```css
* { margin: 0; }
p { color: #333; }
.card { border: 1px solid #ccc; }
#header { height: 60px; }
```

::: tip 少用 ID 選擇器
盡可能不要使用 id 選擇器去選取物件，因為其權重太高不容易被覆蓋，且因為 id 具有唯一性，CSS 只能選取到一個物件，故並不方便使用。
:::

### 組合選擇器

把多個選擇器組合起來，可以更精準地選到想要的元素：

| 寫法 | 名稱 | 選取的對象 |
| --- | --- | --- |
| `h1, h2` | 群組 | 同時選取 h1 與 h2，共用同一組樣式 |
| `.card p` | 後代 | `.card` 裡面所有的 `p`，不論第幾層 |
| `.card > p` | 子代 | 只選 `.card` 的**直接**子層 `p` |
| `h2 + p` | 相鄰兄弟 | 緊接在 `h2` 後面的那一個 `p` |
| `h2 ~ p` | 一般兄弟 | 在 `h2` 後面、同一層的所有 `p` |
| `p.note` | 同時符合 | 同時是 `p` 又有 `note` class 的元素（中間不能有空格） |

```css
h1, h2, h3 { font-weight: 700; }
.menu > li { display: inline-block; }
```

### 屬性選擇器

依照元素的屬性或屬性值來選取：

| 寫法 | 選取的對象 |
| --- | --- |
| `[disabled]` | 有 `disabled` 屬性的元素 |
| `[type='text']` | `type` 剛好是 `text` 的元素 |
| `[href^='https']` | `href` 以 `https` **開頭** |
| `[href$='.pdf']` | `href` 以 `.pdf` **結尾** |
| `[class*='btn']` | `class` 內**包含** `btn` |

### 偽類 pseudo-class

偽類用冒號 `:` 開頭，代表元素的「狀態」或「位置」：

| 寫法 | 說明 |
| --- | --- |
| `:hover` | 滑鼠移到元素上 |
| `:focus` | 元素取得焦點（例如點進輸入框） |
| `:active` | 滑鼠按下去的瞬間 |
| `:first-child` / `:last-child` | 父層中的第一個／最後一個子元素 |
| `:nth-child(2)` | 第 2 個子元素；`:nth-child(odd)`、`:nth-child(even)` 可選奇數、偶數 |
| `:not(.active)` | 不是 `.active` 的元素 |
| `:checked` / `:disabled` | 被勾選的／被停用的表單元素 |

```css
li:nth-child(even) { background: #f5f5f5; }   /* 斑馬紋 */
input:focus { outline: 2px solid orange; }
```

#### 超連結的偽類

```css
/*以下順序不可調換*/

a:link{ text-decoration:none; }  /*定義預設的超連結樣式*/
a:visited{ color:red; }  /*定義瀏覽過的超連結樣式*/
a:hover{ text-decoration:underline; color:green }  /*定義滑鼠移至的超連結樣式*/
a:active{ color:yellow; }  /*定義選取的超連結樣式*/
```

::: tip 為什麼順序不能換？
四個選擇器的權重相同，後面的會蓋掉前面的。順序記成 **L**o**V**e **HA**te（link、visited、hover、active），否則 `:hover` 可能會被後面的 `:visited` 蓋掉。
:::

### 偽元素 pseudo-element

偽元素用雙冒號 `::` 開頭，用來選取元素的「某一部分」，或在元素前後**插入**內容：

| 寫法 | 說明 |
| --- | --- |
| `::before` / `::after` | 在元素內容的前面／後面插入內容，必須搭配 `content` |
| `::first-line` | 第一行文字 |
| `::placeholder` | 輸入框的提示文字 |
| `::selection` | 使用者用滑鼠選取起來的文字 |

```css
.required::after {
  content: ' *';      /* 沒有寫 content，::before 與 ::after 不會出現 */
  color: red;
}
```

### 優先順序（權重）

同一個元素被多條規則選中、設定了衝突的屬性時，由**權重**高的勝出；權重相同，則**寫在後面**的勝出。

| 選擇器類型 | 權重 |
| --- | --- |
| 行內樣式 `style='...'` | 1000 |
| ID `#id` | 100 |
| 類別、屬性、偽類 `.class` `[type]` `:hover` | 10 |
| 元素、偽元素 `p` `::before` | 1 |
| 通配符 `*` | 0 |

```css
p { color: black; }           /* 權重 1 */
.note { color: blue; }        /* 權重 10 */
p.note { color: green; }      /* 權重 11，勝出 */
#intro { color: red; }        /* 權重 100，更高 */
```

::: warning 盡量不要用 !important
`color: red !important;` 可以強制蓋過其他規則，但會讓之後的樣式很難覆蓋，維護起來很痛苦。真的需要蓋掉樣式時，優先考慮調整選擇器。
:::

### 學習資源

- [MDN CSS 各種選擇器查詢](https://developer.mozilla.org/zh-TW/docs/Glossary/CSS_Selector)
- [CSS Diner | 選擇器小遊戲](https://flukeout.github.io/)

## 單位與顏色

### 長度單位

| 單位 | 說明 |
| --- | --- |
| `px` | 像素，固定大小 |
| `%` | 相對於**父層**的尺寸 |
| `em` | 相對於**自己**的字體大小（用在 font-size 時相對於父層） |
| `rem` | 相對於**根元素**（`html`）的字體大小，不會層層疊加，最常用 |
| `vw` / `vh` | 視窗寬度／高度的 1%，例如 `100vh` 是整個視窗高度 |

::: tip 字體大小用 rem
瀏覽器預設 `1rem` 是 16px。字體與間距用 `rem`，使用者在瀏覽器調整字體大小時，版面才會跟著縮放。
:::

### 顏色

```css
color: red;                    /* 顏色名稱 */
color: #ff6600;                /* 十六進位（HEX），#rgb 也可縮寫，如 #f60 */
color: rgb(255, 102, 0);       /* 紅綠藍，各 0~255 */
color: rgb(255 102 0 / 50%);   /* 加上 / 透明度；舊寫法為 rgba(255, 102, 0, 0.5) */
color: hsl(24, 100%, 50%);     /* 色相 0~360、飽和度、亮度，調整明暗最直覺 */
```

## 盒模型

網頁上每個元素都是一個「盒子」，由內到外依序是：

| 部分 | 屬性 | 說明 |
| --- | --- | --- |
| 內容 content | `width` `height` | 文字、圖片本身 |
| 內距 padding | `padding` | 內容與邊框之間的空間，會顯示背景色 |
| 邊框 border | `border` | 包住內距的框線 |
| 外距 margin | `margin` | 盒子與其他元素之間的距離，是透明的 |

```css
.box {
  width: 200px;
  padding: 20px;
  border: 2px solid #333;    /* 寬度 樣式 顏色；樣式有 solid、dashed、dotted */
  margin: 16px auto;         /* 上下 16px，左右 auto（讓區塊水平置中） */
}
```

### box-sizing

預設的 `content-box` 中，`width` 只算「內容」，上面的 `.box` 實際佔寬是 200 + 20×2（內距）+ 2×2（邊框）= 244px，常讓人算錯。改成 `border-box` 後，`width` 就包含內距與邊框，實際佔寬就是 200px。

```css
/* 幾乎所有專案都會先加上這段 */
*, *::before, *::after {
  box-sizing: border-box;
}
```

### padding 與 margin 的簡寫

兩者的簡寫規則相同，圓角 `border-radius` 也是這個規則：

| 寫法 | 代表 |
| --- | --- |
| `margin: 10px` | 四邊都是 10px |
| `margin: 10px 20px` | 上下 10px，左右 20px |
| `margin: 10px 20px 30px` | 上 10px，左右 20px，下 30px |
| `margin: 10px 20px 30px 40px` | 上、右、下、左（順時針） |

::: tip 垂直 margin 會合併
相鄰兩個區塊的上下 margin 碰在一起時，不會相加，而是取**較大的那個**。例如上方元素 `margin-bottom: 30px`、下方元素 `margin-top: 20px`，中間的距離是 30px，不是 50px。
:::

## 文字與字體

| 屬性 | 說明 |
| --- | --- |
| `color` | 文字顏色 |
| `font-family` | 字體，用逗號列出備用字體，最後放通用字型家族，如 `'Noto Sans TC', sans-serif` |
| `font-size` | 字體大小 |
| `font-weight` | 粗細，`400` 是一般、`700` 是粗體（也可用 `normal`、`bold`） |
| `line-height` | 行高，建議直接寫數字不加單位，如 `1.6`（為字體大小的 1.6 倍） |
| `text-align` | 水平對齊：`left`、`center`、`right`、`justify` |
| `text-decoration` | 線條：`none`、`underline`、`line-through` |
| `letter-spacing` | 字距 |
| `text-transform` | 英文大小寫：`uppercase`、`lowercase`、`capitalize` |

```css
body {
  font-family: 'Noto Sans TC', sans-serif;
  font-size: 1rem;
  line-height: 1.7;
  color: #333;
}
```

文字過長時顯示成「...」：

```css
.ellipsis {
  white-space: nowrap;        /* 不換行 */
  overflow: hidden;           /* 超出的部分隱藏 */
  text-overflow: ellipsis;    /* 用 ... 表示被截掉的文字 */
}
```

::: tip 繼承
`color`、`font-family`、`font-size`、`line-height` 這類文字屬性會**繼承**，設定在 `body` 上，裡面的元素都會套用；`border`、`margin`、`padding` 這類盒子屬性則不會繼承。
:::

## 顯示與定位

### display

| 值 | 說明 |
| --- | --- |
| `block` | 獨佔一整行，可設定寬高與上下 margin。如 `div`、`p`、`h1` |
| `inline` | 不換行，寬高由內容決定，不能設定寬高。如 `span`、`a` |
| `inline-block` | 不換行，但可以設定寬高 |
| `none` | 隱藏，而且**不佔位置** |
| `flex` / `grid` | 啟用彈性／格線排版，見下方兩節 |

`visibility: hidden` 同樣會隱藏元素，但**仍保留原本佔的空間**；`display: none` 則是完全從版面中消失。

### position

| 值 | 說明 |
| --- | --- |
| `static` | 預設值，依照正常流程排列，`top`、`left` 等不會生效 |
| `relative` | 以自己原本的位置為基準偏移，原本的空間仍保留；也是子元素 `absolute` 的定位參考 |
| `absolute` | 脫離正常流程，以**最近的非 static 祖先元素**為基準定位 |
| `fixed` | 以**瀏覽器視窗**為基準，捲動頁面時位置不變（如固定導覽列） |
| `sticky` | 平常跟著捲動，捲到設定的位置後「黏住」 |

```css
/* 在卡片右上角放一個徽章：父層 relative，子層 absolute */
.card { position: relative; }
.card .badge {
  position: absolute;
  top: 8px;
  right: 8px;
}

/* 捲動時黏在畫面上方的導覽列 */
.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
}
```

`z-index` 決定重疊時誰在上面，數字越大越上層，只對有設定 `position`（非 static）的元素，以及 flex／grid 的子元素有效。

### overflow

內容超出盒子時的處理方式：

| 值 | 說明 |
| --- | --- |
| `visible` | 預設，超出的部分照樣顯示 |
| `hidden` | 超出的部分隱藏 |
| `scroll` | 一律出現捲軸 |
| `auto` | 內容超出時才出現捲軸 |

## Flexbox 彈性排版

Flexbox 是「一維」排版，專門處理一排或一列元素的對齊與分配空間。在父層加上 `display: flex`，它的子元素就會變成 flex 項目。

| 屬性（寫在父層） | 說明 |
| --- | --- |
| `flex-direction` | 主軸方向：`row`（橫向，預設）、`column`（直向） |
| `justify-content` | 沿**主軸**對齊：`flex-start`、`center`、`flex-end`、`space-between`、`space-around`、`space-evenly` |
| `align-items` | 沿**交叉軸**對齊：`stretch`（預設）、`flex-start`、`center`、`flex-end` |
| `flex-wrap` | 空間不夠時是否換行：`nowrap`（預設）、`wrap` |
| `gap` | 項目之間的間距 |

```css
/* 讓內容水平＋垂直置中 */
.center {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

/* 導覽列：標誌靠左，選單靠右 */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

/* 子項目：flex: 1 代表平分剩餘空間 */
.navbar .search { flex: 1; }
```

## Grid 格線排版

Grid 是「二維」排版，同時控制橫向與直向，適合整個頁面的版型或卡片牆。Flexbox 擅長一排元素，Grid 擅長整片區域。

| 屬性 | 說明 |
| --- | --- |
| `grid-template-columns` | 定義每一欄的寬度，`1fr` 代表一份剩餘空間 |
| `gap` | 格子之間的間距 |
| `grid-column` | 子項目要橫跨幾欄，如 `grid-column: span 2` |

```css
/* 三欄等寬的卡片牆 */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

/* 自動依照寬度決定欄數：每欄至少 200px，放不下就自動換行 */
.grid-auto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}
```

## 響應式設計 RWD

要讓網頁在手機、平板、電腦都好看，需要兩個東西：

1. HTML 的 `<meta name='viewport'>`，寫法見 [HTML 的基礎架構](/html)。
2. CSS 的 **媒體查詢**（media query），依螢幕寬度套用不同樣式。

```css
/* 行動優先：預設寫手機版樣式，螢幕變寬時再追加 */
.container {
  padding: 16px;
}

@media (min-width: 768px) {
  .container {
    max-width: 960px;
    margin-inline: auto;   /* 水平置中 */
  }
}
```

常見的斷點（breakpoint）：

| 裝置 | 寬度參考 |
| --- | --- |
| 手機 | 小於 576px |
| 平板 | 768px 以上 |
| 小型桌機 | 992px 以上 |
| 大型桌機 | 1200px 以上 |

::: tip 其他常用的條件
- `max-width`：螢幕「不超過」某寬度時套用（先寫電腦版、再往下縮的寫法）。
- `prefers-color-scheme: dark`：使用者系統設為深色模式時套用。
:::

## CSS 變數

用 `--` 開頭自訂變數，再以 `var()` 取用。把顏色、間距這類會重複使用的值集中管理，要換主題時只需改一個地方。

```css
:root {                          /* :root 就是 html，變數寫在這裡全站都能用 */
  --main-color: #af3a03;
  --gap: 16px;
}

.btn {
  background: var(--main-color);
  padding: var(--gap);
  color: var(--text-color, #fff);   /* 第二個值是找不到變數時的備用值 */
}

/* 變數也能在區塊內覆寫，只影響該區塊 */
.dark-section {
  --main-color: #fabd2f;
}
```

## 圓角 border-radius

用於設定元素的邊框圓角。這個屬性可以讓元素的邊框從鋭角變成圓角，從而創建更柔和、更圓潤的視覺效果。

![border-radius-1](/img/css/01_border-radius-1.png)

```css
.border-radius-1{
  /* 全部設定 */
  border-radius: 20px;
}
.border-radius-2{
  /* 只設定某一個角 */
  border-bottom-left-radius: 30px;
}
.border-radius-3{
  /*可以設定4個值分別代表 左上 右上 右下 左下*/
  border-radius: 10px 20px 30px 40px;
}
.border-radius-4{
  /*可以設定3個值分別代表 左上 右上和左下 右下 */
  border-radius: 0 10px 40px;
}
.border-radius-5{
  /*可以設定成百分比*/
  border-radius: 0 100%;
}
.border-radius-6{
  /*50%就變成圓形（元素需為正方形）*/
  border-radius: 50%;
}
.border-radius-7{
  /*分數型式會將圓角變為橢圓形*/
  border-radius: 10px/40px;
}
```

## 區塊陰影 box-shadow

用於為元素設置陰影效果。這個屬性可以添加陰影來增強視覺層次感和立體感。

```css
box-shadow: [水平偏移] [垂直偏移] [模糊半徑] [擴散半徑] [顏色];
```

| 參數 | 說明 |
| --- | --- |
| 水平偏移 | 正數往右、負數往左 |
| 垂直偏移 | 正數往下、負數往上 |
| 模糊半徑 | 數字越大陰影越模糊（可省略，預設 0） |
| 擴散半徑 | 陰影向外擴大（正）或縮小（負）的距離（可省略） |
| 顏色 | 陰影顏色 |
| `inset` | 寫在最後，改為「內陰影」 |

![box-shadow-1](/img/css/02_box-shadow-1.png)

```css
.shadow1{
    /* x軸 y軸 暈開 顏色*/
    box-shadow: 10px 10px 10px #000;
}
.shadow2{
    box-shadow: -10px -10px 5px rgb(233, 36, 36);
}
.shadow3:hover{
    box-shadow: 0 0 20px rgb(131,7,7,0.7);
}

.shadow4{
    box-shadow: -10px -10px 5px 5px rgb(233, 36, 36);
}
.shadow5{
    box-shadow: 0px 0px 20px rgb(233, 36, 36) inset;
}
.shadow6{
    /*多層陰影用逗號隔開*/
    box-shadow: -10px 0 10px blue, 10px 0 10px green;
}
.shadow7:hover{
    box-shadow: -120px 0 0 red, 120px 0 0 blue, 0 -120px 0 orange, 0 120px 0 green;
}

.sun{
    border-radius: 50%;
    background: yellow;
    box-shadow: 0 0 30px orange inset, 0 0 10px red inset, 0 0 20px rgb(255, 153, 0);
}
```

## 文字陰影 text-shadow

用於為文字添加陰影效果。這個屬性可以設置陰影的偏移量、模糊半徑和顏色，從而讓文字看起來更具立體感和視覺效果。

```css
text-shadow: [水平偏移] [垂直偏移] [模糊半徑] [顏色];
```

![text-shadow-1](/img/css/03_text-shadow-1.png)

```css
.shadow1{
    text-shadow: 1px 1px 10px rgb(50, 144, 221);
}
.shadow2{
    /*老師推薦的好看字體*/
    color: #fff;
    background: gray;
    padding: 15px;
}

.shadow2:hover{
    /*可以設定好幾層，看起來更有層次*/
    text-shadow: 0 0 2px #fff ,0 0 3px orange, 0 0 10px rgb(255, 136, 0);
}
```

## 邊框圖片 border-image

用於將圖片作為元素的邊框。這個屬性提供了一種創建自定義邊框樣式的方法，允許你使用圖片來設置邊框的外觀。border-image 屬性結合了邊框圖片的來源、切片、寬度和填充等屬性。

```css
border-image: [來源] [切片] / [寬度] / [填充] [平鋪模式];
```

| 參數 | 說明 |
| --- | --- |
| 來源（source） | 圖片的 URL 或數據 URI，指定作為邊框的圖片 |
| 切片（slice） | 用於劃分圖片的區域，可以使用像素值或百分比 |
| 寬度（width） | 邊框的寬度 |
| 填充（outset） | 邊框超出內容區的距離 |
| 平鋪模式（repeat） | 圖片如何平鋪，可以是 `stretch`、`repeat`、`round` 或 `space` |

[參考網站: 梅問題 | border-image](https://www.minwt.com/webdesign-dev/css/6143.html)

![border-image-1](/img/css/04_border-image-1.png)

## 背景 background

背景相關的屬性很多，下表是最常用的整理：

| 屬性 | 說明 |
| --- | --- |
| `background-color` | 背景顏色 |
| `background-image` | 背景圖片來源，`none` 或 `url(圖片網址)` |
| `background-repeat` | 控制背景是否重複 |
| `background-position` | 設定非重複背景出現的位置，如 `center center`、`left top` |
| `background-size` | 設定背景圖像的大小 |
| `background-attachment` | 設定背景圖像是在視口內固定，還是會隨著包含它的區塊滾動 |
| `background-clip` | 控制背景繪製的範圍 |

```css
.class_1{
    background-color: [屬性值]; /*設定的背景顏色*/
    background-image: none | url(背景圖片網址) ; /*控制背景來源*/
    background-attachment : [屬性值]; /*背景是固定還是隨內容滾動*/
    background-repeat:[屬性值] ;  /*控制背景是否重複*/
    background-position: [x] [y];  /*可以設定非重複背景出現的位置*/
    background-size: [x] [y];  /*用於設定背景圖像的大小*/
}
```

**background-attachment**

| 值 | 說明 |
| --- | --- |
| `fixed` | 背景相對於視口固定，即使元素有滾動機制，背景也不會隨著元素的內容滾動 |
| `local` | 背景相對於元素的內容固定，如果元素有滾動機制，背景會隨著元素的內容滾動 |
| `scroll` | 背景相對於元素本身固定，不會隨著元素的內容滾動 |

**background-repeat**

| 值 | 說明 |
| --- | --- |
| `repeat` | 重複（預設） |
| `no-repeat` | 不重複 |
| `repeat-x` | X 方向重複 |
| `repeat-y` | Y 方向重複 |

### 背景圖片 background-image

用於設定元素的背景圖片。這個屬性可以使元素的背景更加豐富多樣，從而增強網頁的視覺效果。

```css
/*基礎語法*/
background-image: url('image-url');
```

![background-img-1](/img/css/05_background-img-1.png)

```html
<style>
    .block{
        max-width: 800px;
        margin-inline: auto;
        height: 300px;

        /*多重背景的效果；越前面則越上層*/
        background: url(../../assets/images/1.png) left center no-repeat,url(../../assets/images/4.png) right center no-repeat,url(../../assets/images/map.png) center center;

        /*
            按照順序轉寫每個背景的大小 [x軸 y軸]
            避免變形的方式就是固定一軸另外一軸使用auto能避免圖片變形
        */

        background-size: 220px auto/*未變形*/, 190px 190px/*變形*/, auto;
    }
</style>
```

### 背景尺寸 background-size

用於指定背景圖片的尺寸。這個屬性可以控制背景圖片如何適應元素的大小，可以設置具體的尺寸值或使用關鍵字來自動調整。

| 值 | 說明 |
| --- | --- |
| `cover` | 拉伸或縮放背景圖片，以完全覆蓋背景區域。如果圖片的寬高比例不同於背景區域，則部分圖片可能看不見 |
| `contain` | 縮放背景圖片，以完全容納在背景區域內。如果圖片的寬高比例不同於背景區域，則可能會出現空白區域 |
| 具體數值 | 如 `50%`、`3em`、`12px`。如果只提供一個值，則高度預設為 `auto`，即按比例縮放 |
| `auto auto` | 保持圖片的原始大小 |

![background-size-1](/img/css/06_background-size-1.png)

```css
.block {
    max-width: 800px;
    margin-inline: auto;
    height: 300px;
    border: 4px solid #ccc;
    margin-block: 15px;

    /*多重背景的效果；越前面則越上層*/
    background: url(../../assets/images/map.png) center center no-repeat;

    /* background-size: cover; */
}

.contain {
    /*可以將圖片在容器內完整看到，但會有部分留白*/
    background-size: contain;
}

.cover {
    /*圖片會填滿容器，但部分內容會在容器外顯示不出來，但不會留白*/
    background-size: cover;
}
```

### 背景範圍 background-clip

用於控制背景（背景顏色或背景圖片）繪製的區域。它決定了背景是否延伸到邊框、內邊距或內容區域。

| 值 | 說明 |
| --- | --- |
| `border-box` | 背景延伸到邊框的外緣（預設） |
| `padding-box` | 背景只到內距的外緣，不畫在邊框下 |
| `content-box` | 背景只畫在內容區域 |
| `text` | 背景只顯示在文字的形狀內，常用來做漸層文字 |

![background-clip-1](/img/css/07_background-clip-1.png)

```css
background-clip: border-box;   /* 或 padding-box、content-box、text */
```

`text` 可以做出漸層文字的效果，需要搭配 `color: transparent` 讓文字本身透明：

![background-clip-2](/img/css/07_background-clip-2.png)

```css
.Hello {
    text-align: center;
    font-family: Arial, Helvetica, sans-serif;
    background: linear-gradient(to top, purple, rgb(254, 219, 225) 70%);
    -webkit-background-clip: text; /*文字出現的範圍*/
    background-clip: text;
    color: transparent;
    font-size: 5rem;

    /*-webkit-前贅字代表瀏覽器可能尚未支援測試階段 */
}
```

## opacity 透明度

用於設置元素的透明度。通過調整透明度，可以讓元素部分或完全透明，從而達到不同的視覺效果。

```css
opacity: [0~1]; /*設定0~1之間的值*/

opacity: 0;  /*透明*/
opacity: 1;  /*不透明*/
```

::: warning 注意
設定父層透明度，會讓其子階元素繼承透明度，而且無法被子元素的設定取消。
:::

只想讓**背景**透明、文字維持清楚時，改用帶透明度的顏色即可，不會影響子元素：

```css
.mask {
  background: rgb(0 0 0 / 50%);   /* 只有背景半透明 */
}
```
