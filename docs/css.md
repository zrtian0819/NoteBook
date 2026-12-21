# CSS🎨

==內容過於基礎 暫時停更==

## 介紹

CSS（階層式樣式表） 是一種用來設定網頁的樣式及佈局的語言。它能讓你在 HTML 文件中的元素上套用不同的頁面樣式，例如改變字體、顏色、尺寸、擺放位置、拆分為多欄，或是添加動畫效果和其他裝飾的特性。CSS 既非標準程式語言，也不是標記語言，而是一種風格頁面語言。透過 CSS，你可以為網頁元素指定不同的外觀和排版，使網頁更具吸引力且易於閱讀。

## 選擇器

**1\. 通配符選擇器：使用「\*」表示，選取頁面中所有元素，通常用於基本設定，例如設定字體或內外邊距。**

**2\. 元素（標籤）選擇器：選取某種元素的所有實例，例如 `<p>`、`<h1>`、`<div>` 等。**

**3\. 類別（Class）選擇器：根據元素的 Class 值選中某些元素，用於差異化樣式設定。**

**4\. ID 選擇器：根據元素的唯一 ID 值選中某個元素，每個 ID 在頁面中應該是唯一的。**

```css
selector {
    屬性:屬性值;
    ...
}
```

::: tip
盡可能不要使用id選擇器去選取物件，因為其權重太高不容易被覆蓋，且因為id具有唯一性，CSS只能選取到一個物件，故並不方便使用。
:::

==MDN CSS 各種選擇器查詢== [🔗](https://developer.mozilla.org/zh-TW/docs/Glossary/CSS_Selector)



==CSS Diner | 選擇器小遊戲== [🔗](https://flukeout.github.io/)



### 超連結選擇器

```css
/*以下順序不可調換*/

a:link{ text-decorate:none; }  /*定義預設的超連結樣式*/
a:visited{ color:red; }  /*定義瀏覽過的超連結樣式*/
a:hover{ text-decoration:underline; color:green }  /*定義滑鼠移至的超連結樣式*/
a:active{ color:yellow; }  /*定義選取的超連結樣式*/
```

## 圓角 boreder-radius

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
  /*50%就變成圓形*/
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

/*
來源（source）：圖片的 URL 或數據 URI，指定作為邊框的圖片。
切片（slice）：用於劃分圖片的區域，可以使用像素值或百分比。
寬度（width）：邊框的寬度。
填充（outset）：邊框超出內容區的距離。
平鋪模式（repeat）：圖片如何平鋪，可以是 stretch、repeat、round 或 space。
*/
```

[🔗](https://www.minwt.com/webdesign-dev/css/6143.html) ==參考網站: 梅問題 | border-image==

![border-image-1](/img/css/04_border-image-1.png)

## 背景 background

==以下還未整理==

```css
.class_1{
    background-color: [屬性值]; /*設定的背景顏色*/
    background-image: none | url(背景圖片網址) ; /*控制背景來源*/
    background-attachment : [屬性值]; /*用於設定背景圖像的位置是在視口內固定，還是會隨著包含它的區塊滾動。這個屬性影響背景圖像的行為*/
    background-repeat:[屬性值] ;  /*控制背景是否重複*/
    background-position: [x] [y];  /*可以設定非重複背景出現的位置*/
    background-size: [x] [y];  /*用於設定背景圖像的大小*/
    
}

/*
🔔background-attachment 有三種屬性
 fixed：背景相對於視口固定，即使元素有滾動機制，背景也不會隨著元素的內容滾動。
 local：背景相對於元素的內容固定，如果元素有滾動機制，背景會隨著元素的內容滾動。
 scroll：背景相對於元素本身固定，不會隨著元素的內容滾動。

🔔background-repeat
 repeat 重複
 no-repeat 不重複
 repeat-x X方向重複
 repeat-y y方向重複
 
🔔background-size
 cover：這個值會拉伸或縮放背景圖片，以完全覆蓋背景區域。如果圖片的寬高比例不同於背景區域，則部分圖片可能看不見。
 contain：這個值會縮放背景圖片，以完全容納在背景區域內。如果圖片的寬高比例不同於背景區域，則可能會出現空白區域。

 如果使用具體的寬高值例如 50%、3em 或 12px。如果只提供一個值，則高度預設為 auto，即按比例縮放。

 使用 auto auto，這會保持圖片的原始大小。

*/
```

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

### background-clip

用於控制背景（背景顏色或背景圖片）繪製的區域。它決定了背景是否延伸到邊框、內邊距或內容區域。

![background-clip-1](/img/css/07_background-clip-1.png)

```css
background-clip: border-box | padding-box | content-box | text ;。
```

![background-clip-2](/img/css/07_background-clip-2.png)

```css
.Hello {
text-align: center;
font-family: Arial, Helvetica, sans-serif;
background: linear-gradient(to top, purple, rgb(254, 219, 225) 70%);
-webkit-background-clip: text; /*文字出現的範圍*/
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

::: tip
注意: 設定父層透明度，會讓其子階元素繼承透明度。
:::

==更新中🚧...==
