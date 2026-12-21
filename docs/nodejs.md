# Node.js🚧

## 介紹

Node.js 是一個開放原始碼且跨平台的 JavaScript 執行環境。它使用 Google Chrome 的核心 V8 JavaScript 引擎，在瀏覽器之外運行，這使得 Node.js 具有非常高的性能。<br><br>Node.js 應用程式在單一進程中運行，而不是為每個請求創建新的執行緒。當 Node.js 執行 I/O 操作時，例如從網路讀取、訪問數據庫或文件系統時，Node.js 不會阻塞執行緒並浪費 CPU 週期等待，而是在收到回應後恢復操作。<br><br>這使得 Node.js 能夠在單個服務器上處理成千上萬個並行連接，而無需引入管理線程並發的負擔，這可能是錯誤的重要來源。Node.js 具有獨特的優勢，因為數百萬為瀏覽器編寫 JavaScript 的前端開發人員現在能夠撰寫除客戶端代碼外的服務器端代碼，而無需學習完全不同的語言。<br><br>在 Node.js 中，可以毫無問題地使用新的 ECMAScript 標準，因為您無需等待所有用戶更新其瀏覽器 - 您可以通過更改 Node.js 版本來決定使用哪個 ECMAScript 版本，您還可以通過運行帶有標誌的 Node.js 來啟用特定的實驗性功能。<br><br>一個示例 Node.js 應用程式 Node.js 最常見的示例 Hello World 是一個 Web 服務器。要運行此片段，請將其保存為 server.js 文件，並在終端中運行 node server.js。此代碼首先包含了 Node.js 的 http 模塊。Node.js 擁有一個極好的 標準程式庫 ，包括對網絡的一流支援。http 的 createServer() 方法創建一個新的 HTTP 伺服器並返回它。伺服器被設置為在指定的端口和主機名上監聽。當伺服器準備就緒時，回調函數被調用，這個案例中通知我們伺服器正在運行。每當收到一個新的請求時，將調用 request 事件 ，提供兩個對象：請求（一個 http.IncomingMessage 對象）和回應（一個 http.ServerResponse 對象）。這兩個對象對於處理 HTTP 調用是必不可少的。

## 動態網頁與靜態網頁

### 靜態網頁 (static website)

靜態網站(static websites)由使用HTML、CSS和JavaScript創建的網頁組成。靜態網站上的每個頁面都存儲為單個HTML文件,該文件完全按原樣從伺服器直接傳送到用戶端。

- 內容固定擴展性低,每次訪問顯示相同的內容
- 通常由HTML、CSS等編寫
- 無需後端處理,直接從伺服器傳送到瀏覽器
- 加載,創建部署速度快,適合簡單的資訊展示
- 管理效率低,不適合需要頻繁更新或個人化的網站
- 安全性高

![靜態網頁](/img/node/01_靜態網頁.jpg)

### 動態網頁

動態網頁是一種能夠根據用戶需求、時間、位置等因素實時生成內容的網頁。與靜態網頁不同,動態網頁的內容不是預先製作好的,而是在用戶訪問時即時創建的。這種靈活性使得網站能夠提供個性化的用戶體驗,並能夠處理複雜的業務邏輯。

- 內容可變擴展性高,根據用戶操作或其他因素動態生成
- 使用PHP、Python等後端語言,以及JavaScript等前端技術
- 需要伺服器端處理,可能涉及資料庫操作,設計上更加複雜
- 能提供互動性和個人化體驗
- 適合電子商務、社交媒體等複雜應用
- 性能較靜態網頁差

![動態網頁](/img/node/02_動態網頁.jpg)

## Module Wrapper

Module Wrapper（模組包裝器）是一個在JavaScript中常見的概念,特別是在處理模組化程式碼時。Module Wrapper是一個函數,通常是一個立即調用的函數表達式（IIFE, Immediately Invoked Function Expression）,用來封裝一個模組的代碼。它主要用於創建私有作用域,並控制模組內部變數和函數的可見性。目的在於創建私有作用域、避免全局命名空間污染、控制哪些變數和函數可以被外部訪問。其工作原理為將整個模組的代碼包裝在一個函數中且這個函數立即被執行，通過返回一個物件或函數來暴露公共API。

在執行module程式碼前，node.js將使用函數包裝器來包裝它，如下。

```js
(function(exports, require, module,__filename,__dirname){
// Module code actually lives in here
});
```

假設現在有兩個文件，在同一個目錄中:

```js
//第一個文件 app1.js
require(./app2);
```

```js
//第二個文件 app2.js
let name = 10;
consol.log('name');
```

終端機輸入「node app1.js」執行時可以得到app2.js執行的結果。app2.js在app1.js中會被包成一個function scope，所以就算app1.js中又再定義了name變數，也不會互相影響。

### module wrapper 的好處

- 讓使用這個module的文件中，所使用的全域變數不會被module內部的變數所影響。
- 讓module內部所定義的全域變數變成function scope
- 讓module內部的JS文件可以使用某些實用的變數,例如module、exports可以用來輸出本身module,而require可以用來獲得其他module。
- \_\_filename,\_\_dirname等等變數在開發上變得方便,因為兩者包含module的絕對路徑名稱與資料夾路徑。

## ES模組 與 CommonJS🚧

此為兩種不同的模組系統，它們各有特點並且在 Node.js 中共存。以目前趨勢建議使用ES模組。

==兩種模組的差別 參考文件== [🔗](https://hackmd.io/@SkT7-27LSWWQi5G2DJBLkw/ryQ1w-rBi)

## 檔案處理🚧

## Express.js🚧

Express.js 是一個基於 Node.js 的輕量級、靈活且功能豐富的 Web 應用框架。它提供了一組強大的工具和功能，幫助開發者快速構建網頁應用、API 或 Web 服務，並處理各種 HTTP 請求。

### 安裝方式

```bash
npm install express
```

Express.js是針對Node.js的應用框架，建構在Node.js之上，其主要目的是為了對Node.js架設的後端伺服器簡化程式碼，並且增加開發速度(叫做Express的原由)。要使用Express，我們只需要在work directory中做以上指令↑

```js
const express = require('express');
const app = express();
const port = 3000;

// 基本路由
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// 啟動伺服器
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
```

## 中介函式 middleware🚧

## 跨資源共享 CORS🚧

## JSON Web Tokens🚧

## WebSocket🚧
