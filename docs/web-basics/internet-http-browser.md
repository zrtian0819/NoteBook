# 網際網路、HTTP 與瀏覽器運作

這三個主題是前端技能樹最頂端的基石。把它們串在一起看，其實就是：**「當你在瀏覽器輸入一個網址並按下 Enter 後，背後到底發生了什麼事？」**

## 先看全貌

1. **DNS 查詢**：把網域名稱翻譯成伺服器的 IP 位址。
2. **TCP 三次握手**：與伺服器建立可靠的連線。
3. **TLS 握手**（HTTPS 才有）：協商加密金鑰，讓傳輸內容無法被竊聽。
4. **HTTP 請求與回應**：瀏覽器送出 Request，伺服器回傳 Response。
5. **瀏覽器渲染**：解析 HTML、CSS、JavaScript，畫出可以互動的畫面。

下面依序說明：前三步屬於「網際網路」，第四步是「HTTP」，第五步是「瀏覽器」。

## 網際網路是如何運作的

網際網路本質上是一個**全球性的大型電腦網絡**，透過光纖、海底電纜、路由器等實體硬體，把全世界的設備串連在一起。它運作的核心是 **Client-Server（客戶端－伺服器）架構** 與 **封包交換（Packet Switching）**。

### IP 位址與 DNS

- 每台連上網路的設備都有一個獨一無二的 **IP 位址**（如 `142.250.196.78`），就像實體世界的門牌號碼。
- 人類不擅長記數字，所以有了 **Domain Name（網域）**（如 `google.com`）。**DNS**（網域名稱系統）就像是網際網路的電話簿，負責把你輸入的網址「翻譯」成伺服器真正的 IP 位址。

### 封包與路由

- 資料在網路上傳輸時，不會一整包直接丟過去，而是會被切成很多小塊（封包，Packets）。
- 每個封包上都寫著「寄件人 IP」與「收件人 IP」，透過沿途的**路由器（Router）**尋找最暢通的路徑送往目的地，最後再由接收端重新組裝起來。

### 底層通訊協定

| 協定 | 負責什麼 |
| --- | --- |
| **IP**（Internet Protocol） | 定址與送信，確保封包知道要去哪裡 |
| **TCP**（Transmission Control Protocol） | 確認送達與順序。會透過著名的**三次握手（Three-Way Handshake）**先跟伺服器建立連線，確保封包沒有遺漏、沒有亂序，如果掉了就會要求重傳 |
| **TLS/SSL**（加密層） | HTTPS 網站才有。TCP 連線建立後，還會多一次 TLS 握手，用來協商加密金鑰，防止傳輸資料被中間人竊聽或竄改 |

## 什麼是 HTTP？

**HTTP（HyperText Transfer Protocol，超文本傳輸協定）** 是客戶端（例如瀏覽器）與伺服器之間「溝通的語言與規則」。它是建立在 TCP/IP 之上的**應用層協定**。

### 無狀態性 Stateless

HTTP 天生「記不住」你。每一次的請求都是完全獨立的，伺服器不會因為你上一秒剛登入過，下一秒就自動認得你。

::: tip 實務解法
為了維持登入狀態或購物車內容，開發上必須搭配 **Cookie**、**Session** 或 **JWT（Token）**，在每次請求時主動把身分憑證帶給伺服器。
:::

### 請求與回應的結構

每次溝通都是由客戶端發起 **Request**，伺服器回傳 **Response**。兩者的結構都包含三個部分：

| 部分 | 說明 |
| --- | --- |
| 請求行／狀態行 | 例如 `GET /api/users HTTP/1.1` 或 `HTTP/1.1 200 OK` |
| Headers（標頭） | 夾帶額外資訊，見下表 |
| Body（主體） | 實際要傳送的資料，例如 POST 的 JSON 資料，或是伺服器回傳的 HTML／JSON |

常見的 Headers：

| Header | 用途 |
| --- | --- |
| `Content-Type` | 資料格式，如 `application/json` |
| `Authorization` | 權限憑證 |
| `Cache-Control` | 快取規則 |
| `Access-Control-Allow-Origin` | CORS 跨來源允許設定 |

```http
POST /api/users HTTP/1.1
Host: example.com
Content-Type: application/json
Authorization: Bearer <token>

{ "name": "Ren" }
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{ "id": 1, "name": "Ren" }
```

### 常見的 HTTP Methods

| 方法 | 說明 |
| --- | --- |
| `GET` | 取得資料（不應修改伺服器狀態） |
| `POST` | 新增資料 |
| `PUT` | 更新資料，通常為整筆覆蓋 |
| `PATCH` | 更新資料，局部更新 |
| `DELETE` | 刪除資料 |
| `OPTIONS` | 瀏覽器在發送某些跨域請求（CORS）前，會自動先發出的「預檢請求（Preflight）」，確認伺服器是否允許該請求 |

### 常見的 HTTP Status Codes

| 類別 | 狀態碼 | 說明 |
| --- | --- | --- |
| **2xx** 成功 | `200 OK` | 請求成功 |
| | `201 Created` | 新增成功 |
| | `204 No Content` | 成功，但沒有內容可回傳 |
| **3xx** 重新導向／快取 | `301` | 永久轉址 |
| | `302` | 暫時轉址 |
| | `304 Not Modified` | 資料沒變，直接用瀏覽器快取 |
| **4xx** 客戶端錯誤 | `400 Bad Request` | 參數錯誤 |
| | `401 Unauthorized` | 未登入／驗證失敗 |
| | `403 Forbidden` | 已登入但沒權限 |
| | `404 Not Found` | 找不到資源 |
| **5xx** 伺服器錯誤 | `500 Internal Server Error` | 後端程式碼爆了 |
| | `502 Bad Gateway` | 反向代理連不上後端 |
| | `504 Gateway Timeout` | 後端處理逾時 |

### 版本演進

| 版本 | 重點 |
| --- | --- |
| **HTTP/1.1** | 支援 Keep-Alive 連線重用，但同一個連線一次只能處理一個請求（容易塞車，稱為隊頭阻塞） |
| **HTTP/2** | 改用二進位框架與多工（Multiplexing），一條 TCP 連線可以同時收發多個請求與回應，大幅加速網頁載入 |
| **HTTP/3** | 底層從 TCP 改用基於 UDP 的 **QUIC** 協定，進一步減少連線建立延遲，在網路不穩的環境（如手機切換 Wi-Fi／5G）表現更好 |

## 瀏覽器以及它們是如何運作的

瀏覽器（Chrome、Edge、Safari、Firefox）的本質是一個**「解析器與繪圖引擎」**。它負責向伺服器拿回一堆純文字檔案（HTML、CSS、JS），然後把它變成你眼睛看到的互動畫面。

### 瀏覽器的主要核心架構

| 元件 | 說明 |
| --- | --- |
| 使用者介面（UI） | 網址列、上一頁、書籤等 |
| 瀏覽器引擎與渲染引擎（Rendering Engine） | 負責解析 HTML／CSS 並畫出畫面，見下表 |
| JavaScript 引擎 | 負責編譯並執行 JS 程式碼，例如 Chrome 的 **V8 引擎** |
| 網路層與資料儲存 | 負責發送 HTTP 請求，以及管理 LocalStorage、SessionStorage、IndexedDB 和 Cookie |

| 瀏覽器 | 渲染引擎 |
| --- | --- |
| Chrome、Edge | **Blink** |
| Safari | **WebKit** |
| Firefox | **Gecko** |

### 關鍵渲染路徑 CRP

Critical Rendering Path：程式碼如何變成像素？

1. **解析 HTML 建立 DOM 樹**：把 HTML 標籤轉成瀏覽器看得懂的樹狀結構（Document Object Model）。
2. **解析 CSS 建立 CSSOM 樹**：把 CSS 樣式規則轉成樣式樹。
3. **合併成 Render Tree（渲染樹）**：將 DOM 與 CSSOM 結合，只保留「真正需要顯示在畫面上」的節點，例如 `display: none` 的元素不會進入 Render Tree。
4. **Layout（排版／Reflow）**：根據螢幕尺寸與盒模型（Box Model），精確計算每個元素在畫面上的**幾何位置與寬高**。
5. **Paint（繪製／Repaint）**：把文字、顏色、邊框、陰影、圖片等像素填進去。
6. **Composite（合成）**：如果有 `transform`、`opacity` 等屬性，瀏覽器會把頁面拆成不同圖層（Layer），最後交由 **GPU** 合成並顯示在螢幕上。

### 影響前端效能的兩個關鍵概念

#### JS 會阻塞渲染

因為 JS 有可能修改 DOM 或 CSS，所以渲染引擎在解析 HTML 時，如果遇到 `<script>` 標籤，預設會先暫停解析，等 JS 下載並執行完畢後才繼續。這也是為什麼現代寫法通常會加上 `defer` 或 `async` 屬性（或使用 ESM `type='module'`），詳見 [HTML 的 defer 與 async](/html#defer-與-async)。

#### Reflow 與 Repaint

| 階段 | 觸發的修改 | 效能成本 |
| --- | --- | --- |
| **Reflow**（重排） | 改變元素的寬高、位置，如 `width`、`top`、`margin` | 最高。瀏覽器必須重新計算受影響元素（甚至整頁）的排版 |
| **Repaint**（重繪） | 只改變外觀，如 `color`、`background-color` | 中等。不需要重新排版，只重畫 |
| **Composite**（合成） | `transform`、`opacity` | 最低。只在 GPU 重新合成，完全跳過 Layout 與 Paint |

::: tip 做動畫的原則
做動畫時盡量使用 `transform` 和 `opacity`，因為它們只觸發最後的 Composite，畫面最流暢。避免在動畫中修改 `width`、`top`、`margin` 這類會觸發 Reflow 的屬性。
:::

## 總結：實戰除錯與架構思考

掌握這三個概念後，未來你在寫程式或看 AI 生成的程式碼時，就能很清楚地判斷：

- API 呼叫失敗時，該先看 DNS、TCP、CORS 還是 4xx／5xx 狀態碼？
- 網頁載入很慢時，是 HTTP 請求阻塞、沒做快取，還是 CSS／JS 導致了頻繁的 Reflow？
