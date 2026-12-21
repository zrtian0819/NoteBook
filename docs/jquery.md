# Jquery🚧

==官方文檔== [🔗](https://jquery.com/)

## 介紹

jQuery 是一個快速、輕量且功能強大的 JavaScript 函式庫，主要用來簡化 HTML 文件的操作、事件處理、動畫效果以及與伺服器之間的 AJAX 交互。它的口號是「Write Less, Do More」，意思是用更少的程式碼完成更多的工作。

==DOM元素操作== ==事件處理== ==動畫和效果== ==ajax== ==快瀏覽器相容性==

## 引入jQuery

### 使用CDN

以下僅快速提供CDN引入方式。請在`<body></body>`標籤的尾端並自定義`<script></script>`的前面貼入以下程式碼即可使用jQuery。以下為jquery/3.7.1/jquery.min.js版本。也可透過在官方網站下載jQuery放入專案中使用。

```html
<!DOCTYPE html>
<html lang='en'>
  <head>
    <meta charset='UTF-8' />
    <meta name='viewport' content='width=device-width, initial-scale=1.0' />
    <title></title>
  </head>
  <body>
    <script
      src='https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js'
      integrity='sha512-v2CJ7UaYy4JwqLDIrZUI/4hqeoQieOmAZNXBeQyjo21dadnwR+8ZaIJVT8EE2iyI61OV8e6M8PP2/4hpQINQ/g=='
      crossorigin='anonymous'
      referrerpolicy='no-referrer'
    ></script>
    <script></script>
  </body>
</html>
```

==CDN.js== [🔗](https://cdnjs.com/libraries/jquery)

## 選擇器 | selector

jQuery 的選擇器是 jQuery 最強大的功能之一，它允許你使用類似於 CSS 的語法來選取和操作 HTML 元素。這些選擇器能夠根據元素的標籤、ID、類別、屬性等來選取 DOM 中的對應元素。標記JQ代表是僅限jQuery的特定選擇方式

### 基本選擇器

```js
$('*')  // 選取所有 HTML 元素
$('p')  // 選取所有 <p> 標籤
$('#myId')  // 選取 ID 為 'myId' 的元素
$('.myClass')  // 選取所有類別為 'myClass' 的元素
$('.chair,table') // 選取所有類別為 'chair'和'table'的元素
```

### 階層結構

```js
$('div p')  // 選取所有位於 <div> 標籤內的 <p> 標籤，不論層級
$('ul > li')  // 選取所有 <ul> 的直接子元素 <li>
$('h1 ~ p')  // 選取所有位於 <h1> 之後的 <p> 標籤，不限於第一個

$('p').parent()  // 選取所有 <p> 元素的父元素
$('p').parents('div')  // 選取所有 <p> 元素的祖先 <div>
$('div').find('span')  // 在 <div> 元素中找到所有 <span> 元素
```

### 基本選擇條件

```js
$('li:not(.highlight)')  // 選取除了具有 'highlight' 類別的 <li> 元素
$('li:first')  // 選取第一個 <li> 元素(JQ)
$('li:last')   // 選取最後一個 <li> 元素(JQ)
$('li:even')  // 選取索引為偶數的 <li> 元素(JQ)
$('li:odd')   // 選取索引為奇數的 <li> 元素(JQ)
$('li:eq(2)')  //  選取索引值為2也就是第三個 <li>(JQ)

$('div:gt(2)')  // 選取索引值大於2的div元件(JQ)
$('div:lt(2)')  // 選取索引值小於2的div元件

$(':header') //選取<h1>~<h6>的元件(JQ)
$(':animated') //選取套用動畫效果的元件(JQ)
$(':focus') //選取目前聚焦的元件
```

### 內容選擇器

```js
$('p:contains('甜點')')  //選取包含特定文字的元素
$('div:empty')  //選取無子元素或文字的元件
$(':parent')  //選取有子元件的元件
$('.box:has(.target)')  //選取包含特定子元素的父元素，此範例終能選取類別.box中含有.target類別的元素。
```

### 可視性選擇器

```js
$(':hidden')  //選取所有隱藏的元件(JQ)
$(':visible')  //選取所有沒有佔據顯示空間的元件(JQ)
```

### 子元件選擇器

```js
$('li:nth-child(3)')  //選取第 n 個子元素（參數從 1 開始不可為0）。
$('div:first-child')  //選取父元素的第一個子元素。
$('div:last-child')   //選取父元素的最後一個子元素。
$('div:only-child')  //選取只有一個子元件的元件
```

### 屬性選擇器

```js
$('[attribute]')  //具備attribute屬性的元件
$('[attribute=value]')  //具備attribute屬性的和value屬性值的元件

$('[attribute!=value]')  //具備attribute屬性且屬性值非value的元件(JQ)
$('[attribute^=value]')  //具備attribute屬性且屬性值以value開頭的元件
$('[attribute$=value]')  //具備attribute屬性且屬性值以value結尾的元件
$('[attribute*=value]')  //具備attribute屬性且屬性值含有value的元件
$('[attribute|=value]')  //具備attribute屬性且屬性值等於或以value開頭並接續' -'的元件
$('[attribute~=value]')  //具備attribute屬性且屬性值其中之一是value的元件
```

### 表單

```js
$(':input')  //選擇所有輸入框元件(JQ)
$(':text')  //選擇所有文字元件(JQ)
$(':password')  //選擇密碼輸入框元件(JQ)
$(':radio')  //選擇單選按鈕元件(JQ)
$(':checkbox')  //選擇核取方塊元件(JQ)
$(':submit')  //選擇送出按鈕元件(JQ)
$(':image')  //選擇<img>元件(JQ)
$(':reset')  //選擇重置按鈕元件(JQ)
$(':button')  //選擇<button>元件(JQ)
$(':file')  //選擇檔案上傳元件(JQ)
$(':selected')  //選擇下拉選單被選取的元件(JQ)
$(':enabled')  //選擇被啟用的元件(預設是所有表單元件)
$(':disabled')  //選擇被停用的元件
$(':checked')  //選擇單選按鈕或多選按鈕被選取的元件
```

::: tip
jQuery官方承認寫在$()內含有冒號的選擇器其效能並不是那麼好，請斟酌使用或者選擇其他方式。
:::

## 取得元件內容

### .html()

此方法可以擷取選取元件的HTML內容和它子孫元件的內容，但是如果選取的項目是一個集合，則只會回傳集合中的第一個HTML內容。如果想取得所有內容請使用.each()。

```html
<body>
    <ul>
        <li id='one'><em>fresh</em> milk</li>
        <li id='two'>peanuts</li>
        <li id='three'>honey</li>
        <li id='four'>vinegar</li>
    </ul>
</body>
<script>
    $('ul').html()  //會取得整個ul內部的元件
    $('li').html()  //<em>fresh</em> milk
</script>
```

### .text()

此方法可以擷取選取元件的文字內容和它子孫元件的內容，但是如果選取的項目是一個集合，他會回傳每一個元件的文字內容和它子孫元件的文字內容。

```html
<script>
    console.log($('ul').text());
    /*
    fresh milk
    peanuts
    honey
    vinegar
    */


    console.log($('li').text());
    /*
    fresh milkpeanutshoneyvinegar
    */
</script>
```

## 變更元件內容

### .html()

此方法可以選取元件集合中每個元件，並設定相同的新內容，並且可以包含HTML格式。

### .text()

此方法可以選取元件集合中每個元件，並設定相同的新文字。文字中如果包含HTML標籤則也會被解析為純文字。

### .replaceWith()

此方法可將選取集合中的每個元件取代為新內容，他會回傳被取代的元件。

### .remove()

此方法會將選取集合中的所有元件移除。

## 插入元件

![before-prepend-append-after](/img/jq/before-prepend-append-after.svg)

### .before()

此方法可以將內容插入至選取的元素之前

### .after()

此方法可以將內容插入至選取的元素之後

### .prepend()

此方法可將內容插入至元件內的起始標籤之後。

### .append()

此方法可將內容插入至元件內的結束標籤之前。

## 擷取與設定元件屬性值

### .attr()

用來獲取或設置 HTML 元素的屬性（attribute）

```js
// 獲取屬性
var href = $('a').attr('href');  // 獲取第一個 <a> 標籤的 href 屬性

// 設置屬性
$('img').attr('src', 'new_image.jpg');  // 將所有 <img> 的 src 設為 'new_image.jpg'
```

### .removeAttr()

用來移除 HTML 元素的指定屬性。

```js
$('input').removeAttr('disabled');  // 移除 <input> 元素的 disabled 屬性，使其可用
```

### .addClass()

用來為 HTML 元素添加一個或多個類別（class）。

```js
$('p').addClass('highlight bold');  // 添加多個類別
```

### .removeClass()

用來從 HTML 元素中移除一個或多個類別。

```js
$('p').removeClass('highlight bold');  // 移除多個類別
```

## 擷取與設定CSS

### .css()

**擷取CSS**

如果想要擷取CSS特性值時，必須在小括號中指定想要擷取的特性名稱；若符合條件的的有多個元件，則它將會回傳第一個元件的特性值。

```js
var background = $('li').css('background-color');
```

**設定CSS**

如果想要設定元件的CSS特性值時，必須在小括號中的第一個引數中指定特性名稱，第二個引數則給予欲設定的值，它會變更符合條件的集合元件的css。

```js
$('li').css('background-color','#272727');
```

**設定多個css特性**

可以通過傳遞一個 JavaScript 「物件」來實現，其中包含 CSS 屬性名稱和對應的值，如以下範例。

```js
$('.box').css({
  'background-color': 'lightblue',
  'font-size': '20px',
  'margin': '15px'
});
```

::: tip
在JavaScript檔案中，以變更class屬性值去取代變更css的特性值，為較佳的程式設計方法。
:::

## 操作選取集合中的每一個元件

### .each()

each() 方法用來遍歷（迭代）一組元素或物件，並對每個元素或物件執行指定的函數。這個方法非常實用，當你需要對多個元素進行相同操作時，可以使用 each() 來簡化程式碼。此功能就類似於JavaScript的迴圈。

```js
//基本架構
$(selector).each(function(index, element) {
  // index 是當前元素的索引值
  // element 是當前的 DOM 元素
});
```

以下範例會遍歷每一個選取到的img元素，並將其alt屬性值設定為甜點+流水碼。

```js
$('img').each(function(index) {
  $(this).attr('alt', '甜點 ' + (index + 1));  // 為每張圖片的 alt 屬性加上編號
});
```

### 搭配 this 或 $(this)

當使用each()方法巡訪選取集合中的元件時，可以透過this關鍵字來選取目前元件；我們也可以使用$(this)將this元件轉換成jquery處理過的j物件，如此一來就可以使用jquery方法執行各樣功能。

```js
$('li').each(function () {
    var ids = this.id;
    $(this).append(`<span class='oreder'> ${ids}</span>`);
});
```

## 事件方法

### .on()

用於監控用戶在網頁上與元素的互動。這些方法可以幫助你對不同的事件（例如點擊、滑鼠移動、鍵盤輸入等）做出反應。.on()是jquery中添加事件監聽的方法，相當於JavaScript的addEventListener語法。

```js
//基本架構
$(selector).on(event, childSelector, data, function)

/*
event：要監聽的事件名稱（如 click、mouseover 等）。
childSelector：可選，事件委託的子選擇器。
data：可選，傳遞給事件處理程序的額外數據。
function：事件觸發時要執行的函數。
*/n
```

以下程式碼為將button元素設定點擊事件的範例，它會將文件中所有button添加一個事件監聽，點擊以後會跳出提醒視窗。

```js
$('button').on('click', function() {
  alert('按鈕被點擊了！');
});
```

### event | 事件

**使用者介面**

==focus | 聚焦== ==blur | 失焦== ==change | 變更==

**鍵盤**

==input | 鍵盤輸入== ==keydown | 鍵盤按下== ==keyup | 鍵盤抬起== ==keypress | 鍵盤按下==

**滑鼠**

==click | 滑鼠點擊== ==dblclick | 滑鼠雙擊== ==mouseenter | 滑鼠進入元素邊界== ==mouseleave | 滑鼠離開元素邊界== ==mousemove | 滑鼠在元素上移動== ==mousedown | 按下滑鼠按鈕時== ==mouseup | 釋放滑鼠按鈕時== ==hover | 滑鼠懸浮於物件時==

**表單**

==submit | 表單提交== ==select | 選取時== ==change | 變更時==

**文件頁面**

==ready | 文件載入以後== ==load== ==unload==

**瀏覽器**

==error | 發生錯誤時== ==resize | 瀏覽器視窗大小調整時== ==scroll | 滾動頁面時==



```js
var ids = '';
var $listItems = $('li');

$listItems.on('mouseover click', function () {
    ids = this.id;
    $listItems.children('span').remove();
    $(this).append(' <span class='priority'>' + ids + '</span>');
});

$listItems.on('mouseout', function () {
    $(this).children('span').remove();
});
```

## Ajax

使用jquery提供的Ajax可以利用簡短的程式碼輕鬆的對API進行ajax請求。所以在請求前須先引入jquery API才能夠使用，例如以下程式碼，如想使用其它版本，請去官網或者cdn.js查詢。

### 引入jquery

```html
<script src='https://code.jquery.com/jquery-3.7.1.min.js' integrity='sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=' crossorigin='anonymous'></script>
```

### 基本語法

```js
$.ajax({
    method: '/*方法*/',
    url: '/*發送請求的網址*/',
    dataType: '/*資料型式*/',
    data: { 
        //傳入的資料 
    }
})
.done(function( response ) {
     //成功接收資料執行的函式
     console.log(response);     //查看接收到的資料

}).fail(function( jqXHR, textStatus ) {
    //請求失敗產生錯誤訊息
    console.log( 'Request failed: ' + textStatus );     
})
```

**範例**

如以下範例，ajax使用POST方法將JSON格式的資料發送到網址「/api/user.php」做請求，並傳入id數據，若請求成功則執行done區塊內的結果，並辨識接收到的狀態碼，如果為0則將訊息從網頁alert出來。並將需要的值放入變數內方便取用。若請求失敗則於主控台輸出失敗訊息。

```js
//...部分程式碼省略

$.ajax({
    method: 'POST',
    url: '/api/user.php',
    dataType: 'json',
    data: { 
        id: id 
    }
})
.done(function( response ) {
    // console.log(response);
    let status = response.status;

    if(status==0){
        alert(response.message);
        return
    }

    account.textContent = response.user.account
    name.textContent = response.user.name
    email.textContent = response.user.email
    phone.textContent = response.user.phone

}).fail(function( jqXHR, textStatus ) {
    console.log( 'Request failed: ' + textStatus );
})
```

\[更新中...🚧\]




