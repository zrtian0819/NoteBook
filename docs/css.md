# CSS

CSS（階層式樣式表） 是一種用來設定網頁的樣式及佈局的語言。它能讓你在 HTML 文件中的元素上套用不同的頁面樣式，例如改變字體、顏色、尺寸、擺放位置、拆分為多欄，或是添加動畫效果和其他裝飾的特性。CSS 既非標準程式語言，也不是標記語言，而是一種風格頁面語言。透過 CSS，你可以為網頁元素指定不同的外觀和排版，使網頁更具吸引力且易於閱讀。

近年（2024–2025）CSS 的發展重點是「減少對預處理器的依賴」與「更精確的佈局控制」，例如原生嵌套、`:has()`、容器查詢與 `@layer`，分別整理在下面的相關章節。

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

### 原生嵌套 Native Nesting

不需要 Sass 等預處理器，CSS 本身就能把規則寫成巢狀結構，`&` 代表外層的選擇器：

```css
.card {
  background: white;
  padding: 20px;

  & .title {          /* 等同 .card .title */
    font-size: 1.5rem;
    color: blue;
  }

  &:hover {           /* 等同 .card:hover */
    border: 1px solid #ccc;
  }
}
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
| `:invalid` | 輸入值不符合規則的表單元素 |
| `:has(img)` | 內部含有 `img` 的元素，見下方 `:has()` 說明 |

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

### :has() 父層選擇器

`:has()` 可以依「子元素」的內容或狀態來改變「父元素」的樣式，以前只能靠 JavaScript 達成，因此常被稱為 CSS 的「聖杯」。

```css
/* 卡片內含有圖片時，拿掉卡片的內距 */
.card:has(img) {
  padding: 0;
}

/* 表單內有欄位無效時，讓表單外框變紅 */
form:has(input:invalid) {
  border: 2px solid red;
}
```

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

### attr() 讀取 HTML 屬性

`attr()` 可以取出元素上的屬性值，最常搭配 `::before` / `::after` 的 `content` 使用。

```html
<span class='tag' data-label='新品' data-color='tomato'>
  商品
</span>

<style>
  .tag::after {
    /* 顯示「新品」 */
    content: attr(data-label);

    /* 第一行是備用值，支援的瀏覽器用第二行 */
    color: gray;
    color: attr(data-color type(<color>), gray);
  }
</style>
```

::: warning 瀏覽器支援
`content` 裡的 `attr()` 各瀏覽器都支援；用在顏色等其他屬性是新功能，部分瀏覽器（例如 Safari）尚未支援。
:::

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

### 級聯層 @layer

用來解決權重（Specificity）越疊越高的「權重地獄」。先宣告層級順序，**越後面的層越優先**；不同層之間只看層級順序，不比權重。

```css
/* 優先順序：base < components < utilities */
@layer base, components, utilities;

@layer components {
  .btn { background: blue; }   /* 優先順序低於 utilities */
}

@layer utilities {
  .p-2 { padding: 8px; }
}
```

想讓自己的樣式蓋過 UI 框架（如 Bootstrap），可以把框架放進較低的層：

```css
@layer framework, custom;
@import url('bootstrap.min.css') layer(framework);

@layer custom {
  .btn { border-radius: 0; }
}
```

::: warning 兩個例外
- 沒有放進任何層的樣式，優先於所有層。
- `!important` 的順序相反：越前面的層越優先。Bootstrap 的工具類別就帶有 `!important`。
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
| `lh` | 相對於**當前元素**的 `line-height` |
| `rlh` | 相對於**根元素**的 `line-height` |

`lh`、`rlh` 很適合用來設計垂直節奏（Vertical Rhythm），例如讓段落間距剛好等於一行高：`p { margin-block: 1lh; }`。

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
color: oklch(60% 0.15 250);    /* 亮度、彩度、色相 */
```

`oklch()` 是目前推薦的顏色格式：比 `rgb`、`hsl` 更符合人類的視覺感受，也支援更廣的色域（P3）。

```css
.button {
  /* oklch(亮度 彩度 色相) */
  background-color: oklch(60% 0.15 250);
}
```

`color-mix()` 可以依比例混合兩種顏色：混白色就是調亮、混黑色就是調暗，不需要 Sass 的 `lighten()`、`darken()`。使用 `oklch()` 時，直接調整第一個值（亮度）也能精確控制明暗。

```css
/* 30% 藍 + 70% 白 */
.box {
  background: color-mix(in srgb, blue 30%, white);
}

/* 混入 15% 黑色，調暗 */
.button:hover {
  background: color-mix(in srgb, blue, black 15%);
}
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

`*` 會套用到所有元素，這類全域規則只放必要的基本設定就好。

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

想讓元素貼著「任意一個元素」定位（不限祖先），見下方 [錨點定位](#錨點定位-anchor-positioning)。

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

## 錨點定位 Anchor Positioning

CSS Anchor Positioning 讓 `absolute` 或 `fixed` 定位的元素，精確地貼附到頁面上的另一個元素。以前要靠 JavaScript 的 `getBoundingClientRect()`，或 Popper.js、Floating UI 這類套件才做得到。

| 角色 | 說明 |
| --- | --- |
| Anchor Element（目標元素） | 作為基準的元素 |
| Anchored Element（定位元素） | 貼附在基準旁的元素，通常是 Tooltip、Popover |

### 基本用法

先用 `anchor-name` 幫目標元素命名（和 CSS 變數一樣以 `--` 開頭），定位元素再用 `position-anchor` 指定要參考哪一個。

```html
<button class='anchor-btn'>我的按鈕</button>
<div class='tooltip'>我是工具提示</div>

<style>
  .anchor-btn {
    anchor-name: --btn;       /* 第一步：命名 */
    margin: 100px;
  }

  .tooltip {
    position: fixed;          /* 或 absolute */
    position-anchor: --btn;   /* 第二步：連結 */

    /* 定位在按鈕下方中央 */
    top: anchor(bottom);
    left: anchor(center);
    transform: translateX(-50%);

    background: #333;
    color: white;
    padding: 8px;
    border-radius: 4px;
  }
</style>
```

### anchor() 與 anchor-size()

`anchor()` 用在 `top`、`bottom`、`left`、`right`、`inset` 等定位屬性，取得目標元素的位置；`anchor-size()` 用來讓寬高和目標元素一致。

| 寫法 | 說明 |
| --- | --- |
| `anchor(top)` | 目標的上邊 |
| `anchor(right)` | 目標的右邊 |
| `anchor(50%)` | 目標的百分比位置 |
| `width: anchor-size(width)` | 寬度與目標相同 |

### position-area 九宮格定位

以目標元素為中心，把周圍切成 3×3 的九宮格，直接指定定位元素要放在哪幾格。下圖的「1st choice」放在上方那一列，橫跨左欄與中欄：

![anchor-position-area-1](/img/css/08_anchor-position-area-1.png)

```css
.tooltip {
  position: absolute;
  position-anchor: --btn;
  position-area: top span-left;   /* 圖中 1st choice 的位置 */
}
```

其他例子：`bottom`（正下方）、`bottom span-right`（下方，橫跨中欄與右欄）、`top span-all`（上方整列）。

### 空間不足時自動換位

當空間放不下定位元素時，可以用 `position-try-fallbacks` 設定備用位置，例如原本從下方彈出，改成從上方彈出。

```css
.tooltip {
  /* flip-block：上下翻轉；flip-inline：左右翻轉 */
  position-try-fallbacks: flip-block, flip-inline;
}
```

### 開發建議

- 搭配 HTML 的 `popover` 屬性使用，元素會進入 Top Layer，不必自己處理 `z-index`。
- Chrome DevTools 的 Elements 面板可以查看元素連到哪個 anchor，方便除錯。

::: warning 瀏覽器支援
Chrome／Edge 125+、Safari 26+、Firefox 147+ 支援。要相容舊版瀏覽器時，可搭配 [CSS Anchor Positioning Polyfill](https://github.com/oddbird/css-anchor-positioning)。
:::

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

1. HTML 的 `<meta name='viewport'>`，讓版面寬度跟著裝置走。
2. CSS 的 **媒體查詢**（media query），依螢幕寬度套用不同樣式。

版面通常也會搭配 [box-sizing: border-box](#box-sizing)，寬度比較好掌握。

### viewport 設定

要做響應式網頁，必須在 `<head>` 內加上這一行（完整結構見 [HTML 的基礎架構](/html)）：

```html
<meta name='viewport'
      content='width=device-width, initial-scale=1.0'>
```

| 設定 | 說明 |
| --- | --- |
| `width=device-width` | 版面寬度等於裝置的寬度 |
| `initial-scale=1.0` | 初始縮放比例為 1 |
| `minimum-scale` / `maximum-scale` | 可縮放的最小／最大比例 |
| `user-scalable=no` | 禁止使用者手動縮放 |

::: warning 不要禁止縮放
`user-scalable=no`、`maximum-scale=1.0` 會讓需要放大閱讀的使用者無法縮放，不符合無障礙準則，iOS Safari 也會忽略 `user-scalable=no`。一般只寫上面那一行就好。
:::

### 媒體查詢 @media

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

`max-width` 則是螢幕「不超過」某寬度時套用，用在先寫電腦版、再往下縮的寫法：

```css
/* 768px 以下套用 */
@media (max-width: 768px) {
  .title { font-size: 1.5rem; }
}

/* 375px 以下套用 */
@media (max-width: 375px) {
  .title { font-size: 1.25rem; }
}
```

::: tip 順序很重要
媒體查詢不會增加[權重](#優先順序-權重)，同樣的選擇器由寫在後面的勝出。所以 `max-width` 要由大寫到小，`min-width` 要由小寫到大。
:::

### 寬度區間

用 `and` 串接兩個條件，只在某個寬度區間套用：

```css
body {
  background: lightblue;
}

/* 只有寬度在 768px ~ 992px 之間變成粉紅色 */
@media screen and (min-width: 768px) and (max-width: 992px) {
  body { background: pink; }
}

/* 新的範圍寫法，意思相同（較舊的瀏覽器不支援） */
@media screen and (768px <= width <= 992px) {
  body { background: pink; }
}
```

### 常見的斷點 breakpoint

| 裝置 | 寬度參考 |
| --- | --- |
| 手機 | 小於 576px |
| 平板 | 768px 以上 |
| 小型桌機 | 992px 以上 |
| 大型桌機 | 1200px 以上 |

除了寬度，也可以用 `prefers-color-scheme: dark` 判斷使用者系統是否為深色模式。

### 避免水平捲軸

網頁是由上往下捲動的，**整個頁面不應該出現水平（X 軸）捲軸**，切版時要特別檢查。寬度用上限取代固定值，圖片也不要超出父層：

```css
.container {
  max-width: 1200px;   /* 最寬 1200px，畫面較窄時跟著縮小 */
  margin: 0 auto;      /* 上下外距 0，左右 auto 讓區塊置中 */
}

img {
  max-width: 100%;     /* 不超出父層寬度 */
  height: auto;        /* 維持原比例 */
}
```

寬表格、程式碼這類本來就很寬的內容，讓它在自己的容器裡捲動（`overflow-x: auto`）。

### 依寬度切換圖片 picture

`<picture>` 可以在不同的頁面寬度載入不同圖片。瀏覽器由上往下找第一個符合的 `<source>`，所以條件大的要寫在前面；都不符合就用 `<img>`（不能省略）。

```html
<picture>
  <source media='(min-width: 992px)'
          srcset='/assets/images/dr_fate.jpg'>
  <source media='(min-width: 465px)'
          srcset='/assets/images/deadpool.jpg'>
  <img src='/assets/images/dr_strange.jpg' alt='圖片說明'>
</picture>
```

### 容器查詢 @container

媒體查詢 `@media` 看的是**螢幕**寬度，容器查詢 `@container` 看的是**父容器**寬度。同一個元件放在寬的主內容區或窄的側邊欄，都能依所在位置調整版面，對 React、Vue 的元件化開發很重要。

```css
/* 先把父層宣告為容器 */
.container {
  container-type: inline-size;   /* 依寬度查詢 */
  container-name: sidebar;       /* 容器名稱 */
}

@container sidebar (min-width: 400px) {
  .card {
    display: flex;   /* 容器夠寬時，卡片改為橫向排列 */
  }
}
```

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

## 數學函數

CSS 函數讓屬性值不再只是固定的數字，而是可以「運算」的動態規則。常見場景：

| 場景 | 建議 |
| --- | --- |
| 版面扣掉固定的邊距 | `calc()` |
| 限制圖片或容器的最大寬度 | `min(100%, 800px)` |
| 字體隨螢幕縮放又不破版 | `clamp()` |
| 幾何、路徑類的動畫 | `sin()`、`cos()` |

### calc() 基礎運算

在屬性值中做加、減、乘、除，最大的優點是可以**混用不同單位**。

```css
.sidebar {
  width: calc(100% - 50px);   /* 100% 扣掉固定的 50px */
}

.container {
  padding: calc(1rem + 2vw);  /* 內距隨視窗寬度增加 */
}
```

::: warning 加減號前後要空格
`+` 和 `-` 前後一定要留空格，`calc(100%-50px)` 是無效的寫法。
:::

### min()、max()、clamp()

現代響應式佈局的核心，依目前的尺寸自動挑出適合的值：

| 函數 | 取值 | 常見用途 |
| --- | --- | --- |
| `min(a, b, ...)` | 最**小**的值 | 設上限，如最大寬度 |
| `max(a, b, ...)` | 最**大**的值 | 設下限，如最小字體 |
| `clamp(最小值, 理想值, 最大值)` | 理想值，但限制在範圍內 | 會流動的字體、間距 |

```css
/* 寬 80%，但最多 1200px */
.box { width: min(80%, 1200px); }

/* 隨視窗縮放，但至少 16px */
.text { font-size: max(2vw, 16px); }

/* 理想是視窗寬度的 5%，最小 2rem、最大 5rem */
h1 { font-size: clamp(2rem, 5vw, 5rem); }
```

### 流體排版 Fluid Typography

結合 `clamp()` 與 `calc()`，讓字體在兩個螢幕寬度之間平滑放大，不需要寫一堆媒體查詢。下面的例子在視窗 320px 以下固定 16px、1200px 以上固定 24px，中間等比例變化：

```css
:root {
  --fluid-min-width: 320;
  --fluid-max-width: 1200;
  --fluid-min-size: 16;
  --fluid-max-size: 24;

  --fluid-font-size: clamp(
    var(--fluid-min-size) * 1px,
    calc(
      var(--fluid-min-size) * 1px +
      (var(--fluid-max-size) - var(--fluid-min-size)) *
      (100vw - var(--fluid-min-width) * 1px) /
      (var(--fluid-max-width) - var(--fluid-min-width))
    ),
    var(--fluid-max-size) * 1px
  );
}

body {
  font-size: var(--fluid-font-size);
}
```

變數刻意不帶單位，方便相減、相除，最後再 `* 1px` 換成長度。因為是以 px 計算，字體不會跟著瀏覽器的字體大小設定縮放。

### abs()、round()、mod()

CSS Values and Units Level 4 加入的函數：

| 函數 | 功能 | 範例 |
| --- | --- | --- |
| `abs(n)` | 絕對值 | `abs(-10px)` → `10px` |
| `round(n, 倍數)` | 四捨五入到指定倍數 | `round(115px, 50px)` → `100px` |
| `mod(a, b)` | 取餘數，常用於循環動畫的偏移計算 | `mod(18px, 5px)` → `3px` |

這幾個函數比較新，使用前先到 MDN 查瀏覽器相容性。

### 三角函數

CSS 原生支援 `sin()`、`cos()`、`tan()`，搭配變數可以直接算出位置，適合做複雜的動畫路徑。

```css
/* 沿著半徑 100px 的圓排列，改變 --angle 就會繞著圓心移動 */
.orbit-item {
  --angle: 45deg;
  position: absolute;   /* 父層需設定 position: relative */
  left: calc(50% + cos(var(--angle)) * 100px);
  top: calc(50% + sin(var(--angle)) * 100px);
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

## 裁切 clip-path

`clip-path` 用「形狀」裁切元素，區域外的部分不會顯示，也不會接收滑鼠事件。常用於不規則形狀、圖片裁切、揭示動畫。

| 需求 | 寫法 |
| --- | --- |
| 圓形 | `clip-path: circle(50%)` |
| 橢圓 | `clip-path: ellipse(50% 40%)` |
| 圓角矩形 | `clip-path: inset(0 round 16px)` |
| 三角形 | `clip-path: polygon(50% 0, 0 100%, 100% 100%)` |
| 斜切底部 | `clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%)` |
| 曲線形狀（固定尺寸） | `clip-path: path('M...Z')` |
| 曲線形狀（可縮放） | `clip-path: url(#id)`，搭配 SVG `clipPathUnits='objectBoundingBox'` |
| 指定參考盒 | `clip-path: content-box circle(50%)` |
| 取消裁切 | `clip-path: none`（預設值） |

### clip-path 語法

```css
clip-path: <basic-shape> || <geometry-box>;
clip-path: url(#svg-clip-id);
clip-path: none;
```

- `<basic-shape>`：`inset()`、`circle()`、`ellipse()`、`polygon()`、`path()` 等。
- `<geometry-box>`：決定形狀的「參考盒」，預設是 `border-box`。
- 兩者順序不拘，也可以只寫其中一個。

### 參考盒 geometry-box

決定形狀的百分比與座標以哪個盒子為基準。

| 值 | 基準範圍 |
| --- | --- |
| `border-box`（預設） | 含邊框的整個元素 |
| `padding-box` | 不含邊框 |
| `content-box` | 只有內容區 |
| `margin-box` | 含外距（範圍可以超出元素本身） |
| `fill-box` | SVG 元素的物件邊界框 |
| `stroke-box` | SVG 元素含描邊的邊界框 |
| `view-box` | 最近的 SVG viewport |

```css
/* 只顯示內容區 */
.only-content { clip-path: content-box; }

/* 以 padding 範圍做圓 */
.padding-circle { clip-path: padding-box circle(50%); }
```

### inset() 矩形

語法：`inset(上 右 下 左 round 圓角)`。數值代表從各邊往內縮多少，縮寫規則和 `margin` 相同。

```css
.a { clip-path: inset(10px); }                /* 四邊內縮 10px */
.b { clip-path: inset(10px 20px 30px 40px); } /* 上 右 下 左 */
.c { clip-path: inset(0 round 20px); }        /* 圓角矩形 */
.d { clip-path: inset(10% 20% round 10px 40px); }
```

### circle() 圓形

語法：`circle(半徑 at X Y)`，不寫 `at` 時圓心在正中央。

```css
/* 正方形元素剛好是內切圓 */
.a { clip-path: circle(50%); }

/* 指定半徑與圓心 */
.b { clip-path: circle(40px at 30% 60%); }

/* 半徑 = 圓心到最近的邊 */
.c { clip-path: circle(closest-side); }

/* 半徑 = 圓心到最遠的邊 */
.d { clip-path: circle(farthest-side at 0 0); }
```

::: tip 百分比半徑
`circle()` 的百分比半徑是用 √(寬² + 高²) / √2 換算的，所以長方形用 `circle(50%)` 不會剛好貼齊短邊，要貼齊請用 `closest-side`。
:::

### ellipse() 橢圓

語法：`ellipse(水平半徑 垂直半徑 at X Y)`。

```css
.a { clip-path: ellipse(50% 50%); }               /* 內切橢圓 */
.b { clip-path: ellipse(40% 25% at 50% 30%); }
.c { clip-path: ellipse(closest-side farthest-side); }
```

### polygon() 多邊形

最常用。語法是 `polygon(填充規則, x1 y1, x2 y2, ...)`，以參考盒左上角為原點，點之間用逗號分隔，最後一點會自動連回第一點；填充規則可省略。

```css
/* 三角形 */
.triangle { clip-path: polygon(50% 0, 0 100%, 100% 100%); }

/* 菱形 */
.diamond {
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
}

/* 六邊形 */
.hexagon {
  clip-path: polygon(25% 5%, 75% 5%, 100% 50%,
                     75% 95%, 25% 95%, 0 50%);
}

/* 向右箭頭 */
.arrow {
  clip-path: polygon(0 20%, 60% 20%, 60% 0, 100% 50%,
                     60% 100%, 60% 80%, 0 80%);
}

/* 斜切底部（Banner 常用） */
.slant { clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%); }

/* 十字 */
.cross {
  clip-path: polygon(35% 0, 65% 0, 65% 35%, 100% 35%,
                     100% 65%, 65% 65%, 65% 100%, 35% 100%,
                     35% 65%, 0 65%, 0 35%, 35% 35%);
}

/* 五角星 */
.star {
  clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%,
                     79% 91%, 50% 70%, 21% 91%, 32% 57%,
                     2% 35%, 39% 35%);
}
```

可以混用 `%`、`px`、`calc()`，做出固定斜切高度這類彈性設計：

```css
.cut-corner {
  clip-path: polygon(
    0 0,
    100% 0,
    100% calc(100% - 40px),   /* 右下角固定切 40px */
    calc(100% - 40px) 100%,
    0 100%
  );
}
```

填充規則決定路徑交疊時怎麼判定「內部」：

| 值 | 說明 |
| --- | --- |
| `nonzero`（預設） | 交疊處也算內部，會被填滿 |
| `evenodd` | 交疊偶數次的區域視為外部，會鏤空 |

```css
/* 五芒星：nonzero 中間填滿，evenodd 中間鏤空 */
.star-fill {
  clip-path: polygon(nonzero,
    50% 0, 79% 91%, 2% 35%, 98% 35%, 21% 91%);
}
.star-hole {
  clip-path: polygon(evenodd,
    50% 0, 79% 91%, 2% 35%, 98% 35%, 21% 91%);
}
```

### path() 與 url() 曲線形狀

`path()` 直接使用 SVG 路徑的 `d` 屬性，可以畫曲線，但**單位是 px，不會隨元素縮放**，適合尺寸固定的元素。

```css
.blob {
  width: 200px;
  height: 200px;
  /* 引號內的路徑字串不能直接換行 */
  clip-path: path('M100 0 C160 0 200 40 200 100 C200 160 160 200 100 200 C40 200 0 160 0 100 C0 40 40 0 100 0 Z');
}

/* 也可以指定填充規則 */
.frame { clip-path: path(evenodd, 'M0 0 H200 V200 H0 Z M50 50 H150 V150 H50 Z'); }
```

需要會跟著縮放的曲線時，改用 `url()` 引用 SVG 的 `<clipPath>`，可以做出任意複雜的形狀。

```html
<svg width='0' height='0' style='position: absolute'>
  <clipPath id='my-shape' clipPathUnits='objectBoundingBox'>
    <!-- 座標是 0~1 的比例，會跟著元素大小縮放 -->
    <path d='M0.5,0 C0.8,0 1,0.2 1,0.5 C1,0.8 0.8,1 0.5,1
      C0.2,1 0,0.8 0,0.5 C0,0.2 0.2,0 0.5,0 Z' />
  </clipPath>
</svg>

<img class='photo' src='photo.jpg' alt=''>

<style>
  .photo { clip-path: url(#my-shape); }
</style>
```

::: warning 不要用 display: none 藏 SVG
部分瀏覽器會讓 `<clipPath>` 失效，用 `width='0' height='0'` 加 `position: absolute` 比較安全。
:::

### 較新的形狀函式

```css
/* rect()：上、下從上緣量起，右、左從左緣量起 */
.a { clip-path: rect(10px 90% 80% 10px round 12px); }

/* xywh()：用 x、y、寬、高定義矩形 */
.b { clip-path: xywh(10px 20px 50% 60% round 12px); }

/* shape()：類似 path()，但支援 %、calc()、CSS 變數 */
.c {
  clip-path: shape(from 0 0, line to 100% 0, line to 100% 80%,
                   curve to 0 80% with 50% 120%, close);
}
```

這幾個函式比較新，使用前先到 [Can I use](https://caniuse.com/css-clip-path) 查支援度。

### clip-path 動畫

`clip-path` 可以用 `transition` 或 `@keyframes` 做動畫，前提是**前後使用同一種函式，且 `polygon()` 的點數相同**，否則會直接跳變。點數不同時，把點數少的形狀重複補點即可。

```css
/* 圓形擴散：hover 放在父層 */
.reveal {
  clip-path: circle(0% at 50% 50%);
  transition: clip-path 0.6s ease;
}
.card:hover .reveal { clip-path: circle(75% at 50% 50%); }

/* 由左往右揭示 */
.wipe {
  clip-path: inset(0 100% 0 0);
  transition: clip-path 0.5s ease;
}
.card:hover .wipe { clip-path: inset(0 0 0 0); }

/* 菱形變正方形（同樣 4 個點） */
.morph {
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
  transition: clip-path 0.4s;
}
.morph:hover {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}
```

跟著捲動揭示的做法見下方 [滾動驅動動畫](#滾動驅動動畫-scroll-driven-animations)。

### clip-path 常見應用

```css
/* 圓形頭像 */
.avatar {
  width: 120px;
  aspect-ratio: 1;
  object-fit: cover;
  clip-path: circle(50%);
}

/* 斜切 Hero 區塊 */
.hero {
  min-height: 60vh;
  background: #1f2937;
  clip-path: polygon(
    0 0, 100% 0, 100% calc(100% - 60px), 0 100%
  );
}

/* 帶尖角的對話框 */
.bubble {
  padding: 16px 20px 32px;
  background: #3b82f6;
  color: #fff;
  clip-path: polygon(
    0 0, 100% 0, 100% calc(100% - 16px),
    40px calc(100% - 16px), 20px 100%, 20px calc(100% - 16px),
    0 calc(100% - 16px)
  );
}

/* 圖片局部放大（放大鏡效果）
   --x、--y 用 JavaScript 依滑鼠位置更新 */
.zoom { overflow: hidden; }
.zoom img {
  clip-path: circle(60px at var(--x, 50%) var(--y, 50%));
  transform: scale(1.4);
  transform-origin: var(--x, 50%) var(--y, 50%);
}
```

### clip-path 常見問題

**`box-shadow`、`border`、`outline` 會一起被裁掉**，因為裁的是整個元素的視覺輸出。要保留陰影，可以在外層包一層並加上 `filter: drop-shadow()`，`clip-path` 留在內層：

```css
.wrapper { filter: drop-shadow(0 8px 12px rgb(0 0 0 / 30%)); }
.wrapper .card {
  background: #fff;
  clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
}
```

- **點擊區域也被裁掉**：裁掉的區域不會觸發 `hover`、`click`。做 hover 動畫時把 `:hover` 放在不受裁切的父層，否則形狀縮到 0 就再也 hover 不到。
- **沒辦法直接畫形狀邊框**：常見做法是外層背景色當邊框，內層小一圈並套用同樣的 `clip-path`，或改用 SVG。
- **`path()` 不會響應式**：改用百分比的 `polygon()`、`shape()`，或 SVG 的 `<clipPath>`。
- **和 `overflow: hidden` 不同**：`overflow` 只能裁矩形（含圓角），而且會影響版面與捲動；`clip-path` 是純視覺裁切。
- **舊版 Safari**：很舊的版本需要加上 `-webkit-clip-path`。

```css
.compat {
  -webkit-clip-path: circle(50%);
  clip-path: circle(50%);
}
```

### clip-path 與 mask

| 比較 | `clip-path` | `mask` |
| --- | --- | --- |
| 裁切方式 | 向量形狀，邊緣是硬的（只有顯示／不顯示） | 依圖片或漸層的透明度，可做半透明漸隱 |
| 適合 | 幾何形狀、多邊形 | 漸層淡出、羽化、不規則的 PNG／SVG 形狀 |
| 效能 | 通常較輕 | 較重 |
| 範例 | `clip-path: circle(50%)` | `mask-image: linear-gradient(black, transparent)` |

### clip-path 工具

- [Clippy](https://bennettfeely.com/clippy/)：拖曳產生 `polygon()`、`circle()`、`ellipse()` 的程式碼
- [MDN: clip-path](https://developer.mozilla.org/zh-TW/docs/Web/CSS/clip-path)：完整語法與瀏覽器相容表

## 滾動驅動動畫 Scroll-driven Animations

以前要做閱讀進度條或視差滾動，得用 JavaScript 監聽 `scroll` 事件，現在純 CSS 就能達成：用 `animation-timeline` 讓動畫進度跟著捲動位置走，而不是跟著時間。

```css
/* @keyframes 定義動畫的起點與終點 */
@keyframes progress {
  from { width: 0%; }
  to { width: 100%; }
}

/* 固定在畫面頂端的閱讀進度條 */
.progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  height: 4px;
  background: orange;
  animation: progress auto linear;
  animation-timeline: scroll(root);   /* 須寫在 animation 後面 */
}
```

### 捲動揭示 view()

`view()` 讓動畫依「元素進入視窗」的進度播放，搭配 `clip-path` 可以做出捲到才揭開的圖片：

```css
@keyframes reveal {
  from { clip-path: inset(0 0 100% 0); }
  to   { clip-path: inset(0 0 0 0); }
}

.section-img {
  animation: reveal linear both;
  animation-timeline: view();
  animation-range: entry 0% cover 40%;
}
```

::: warning 瀏覽器支援
並非所有瀏覽器都支援，正式使用前先到 MDN 查相容性。
:::
