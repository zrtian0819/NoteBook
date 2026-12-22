# Restful API

- [Microsoft REST API 設計指南](https://learn.microsoft.com/zh-tw/azure/architecture/best-practices/api-design)
- [MDN：HTTP 概觀](https://developer.mozilla.org/zh-TW/docs/Web/HTTP/Overview)

## 什麼是 RESTful API

### API

**API（Application Programming Interface）** 是程式之間溝通的「介面」。前端不能直接去讀資料庫，而是向後端提出請求，由後端的 API 決定能提供什麼資料、怎麼提供。

```txt
瀏覽器 / App（前端） ──── HTTP 請求 ────▶ 後端 API ────▶ 資料庫
                     ◀─── HTTP 回應 ────          ◀────
```

前端與後端之間的溝通，靠的就是 [HTTP 協定](/web-basics/internet-http-browser)。

### REST

**REST（Representational State Transfer）** 是一種 API 的**設計風格**（不是協定、也不是套件），由 Roy Fielding 在 2000 年提出。符合這些原則設計出來的 API，就稱為 **RESTful API**。

它的核心想法很簡單：**把所有東西都看成「資源」，用 URL 指出「要操作哪個資源」，用 HTTP Method 說明「要做什麼動作」**。

```txt
GET  /users/1      →  取得 id 為 1 的使用者
POST /users        →  新增一個使用者
```

### 為什麼要遵循 REST 風格

- **一看就懂**：看到 URL 與 Method 就知道在做什麼，不必另外查文件。
- **前後端分工清楚**：前端只管呈現，後端只管資料，雙方只要約定好 API 即可各自開發。
- **可重複使用**：同一組 API 可以同時給網頁、手機 App 使用。

## REST 的設計原則

| 原則 | 說明 |
| --- | --- |
| 客戶端與伺服器分離 | 前端與後端各司其職，互不干涉內部實作 |
| 無狀態（Stateless） | 每個請求都要帶齊所有必要資訊，伺服器不會記得「上一個請求」 |
| 可快取（Cacheable） | 回應要標示能不能被快取，減少重複請求 |
| 統一介面（Uniform Interface） | 用一致的方式操作資源：URL 識別資源、Method 表示動作、固定的資料格式 |
| 分層系統（Layered System） | 客戶端不需要知道中間有沒有代理、負載平衡等其他層 |

::: tip 無狀態與登入
HTTP 本身就是無狀態的，所以登入之後，每一次請求都要主動帶上身分憑證（Cookie、Token），伺服器才認得你。詳見 [HTTP 的無狀態性](/web-basics/internet-http-browser#無狀態性-stateless)。
:::

## 資源與 URL 設計

### 資源（Resource）

資源就是「系統中的東西」：使用者、文章、訂單、商品……每個資源都有一個**獨一無二的 URL**。

```txt
/users          所有使用者（集合）
/users/1        id 為 1 的使用者（單一資源）
/users/1/orders 使用者 1 的所有訂單（子資源）
```

### URL 設計的規則

| 規則 | ✅ 建議 | ❌ 避免 |
| --- | --- | --- |
| 用**名詞**，不要用動詞（動作交給 Method） | `/users` | `/getUsers`、`/createUser` |
| 集合用**複數** | `/articles/5` | `/article/5` |
| 全部**小寫**，單字用 `-` 連接 | `/order-items` | `/OrderItems`、`/order_items` |
| 用**階層**表達從屬關係 | `/users/1/orders` | `/getOrdersByUser?id=1` |
| 不要在 URL 放副檔名 | `/users/1` | `/users/1.json` |
| 階層不要太深（約 2～3 層） | `/orders/9/items` | `/users/1/orders/9/items/3/reviews` |

```txt
❌ 把動作寫在 URL 裡
POST /createUser
GET  /getUserById?id=1
POST /deleteUser

✅ 動作交給 HTTP Method
POST   /users
GET    /users/1
DELETE /users/1
```

## HTTP Method 與 CRUD

資料的基本操作是 **CRUD**（Create、Read、Update、Delete），剛好對應到 HTTP Method：

| 操作 | Method | 範例 | 說明 |
| --- | --- | --- | --- |
| 查詢全部 | `GET` | `GET /users` | 取得使用者列表 |
| 查詢單筆 | `GET` | `GET /users/1` | 取得 id 為 1 的使用者 |
| 新增 | `POST` | `POST /users` | 新增一筆，資料放在 Body |
| 整筆更新 | `PUT` | `PUT /users/1` | 用 Body 的資料**整筆取代** |
| 局部更新 | `PATCH` | `PATCH /users/1` | 只更新 Body 中有給的欄位 |
| 刪除 | `DELETE` | `DELETE /users/1` | 刪除這筆資料 |

### 安全性與冪等性

設計與使用 API 時，有兩個重要的觀念：

- **安全（Safe）**：不會改變伺服器上的資料。`GET` 是安全的。
- **冪等（Idempotent）**：同一個請求**執行一次與執行很多次，結果都一樣**。

| Method | 安全 | 冪等 | 重複送出會怎樣 |
| --- | --- | --- | --- |
| `GET` | ✅ | ✅ | 只是重複讀取 |
| `PUT` | ❌ | ✅ | 每次都是把資料改成同一個樣子 |
| `DELETE` | ❌ | ✅ | 第一次刪除，之後資料已不存在，結果相同 |
| `POST` | ❌ | ❌ | **每送一次就多一筆**，例如重複下單 |
| `PATCH` | ❌ | 視情況 | `+1` 這類操作就不冪等 |

::: warning 為什麼要知道冪等
網路不穩時，使用者可能連點按鈕或系統自動重試。冪等的操作重複送出不會出事；但 `POST` 新增訂單、付款這類操作就必須額外防止重複，例如前端按下後停用按鈕、後端檢查唯一識別碼。
:::

### PUT 與 PATCH 的差別

```http
# 目前資料：{ "id": 1, "name": "Ren", "age": 18, "city": "Taipei" }

PUT /users/1            ← 整筆取代：沒給的欄位會被清掉或變預設值
{ "name": "Ren", "age": 19 }
# 結果：{ "id": 1, "name": "Ren", "age": 19, "city": null }

PATCH /users/1          ← 局部更新：只改有給的欄位
{ "age": 19 }
# 結果：{ "id": 1, "name": "Ren", "age": 19, "city": "Taipei" }
```

## 完整範例：使用者 CRUD

以 `users` 資源示範一整組 API 的請求與回應。

### 查詢列表

```http
GET /users HTTP/1.1
Host: api.example.com
Accept: application/json
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

[
  { "id": 1, "name": "Ren", "email": "ren@example.com" },
  { "id": 2, "name": "Tian", "email": "tian@example.com" }
]
```

### 新增

```http
POST /users HTTP/1.1
Host: api.example.com
Content-Type: application/json

{ "name": "Joe", "email": "joe@example.com" }
```

```http
HTTP/1.1 201 Created
Location: /users/3
Content-Type: application/json

{ "id": 3, "name": "Joe", "email": "joe@example.com" }
```

新增成功回 `201 Created`，並透過 `Location` 標頭告訴客戶端新資源的位置。

### 更新與刪除

```http
PATCH /users/3 HTTP/1.1
Content-Type: application/json

{ "name": "Joe Zhang" }
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{ "id": 3, "name": "Joe Zhang", "email": "joe@example.com" }
```

```http
DELETE /users/3 HTTP/1.1
```

```http
HTTP/1.1 204 No Content
```

刪除成功沒有內容可以回傳，用 `204 No Content`。

## 使用正確的狀態碼

好的 API 會讓客戶端光看**狀態碼**就知道發生什麼事，不要不管成功失敗都回 `200`。各狀態碼的完整說明見 [常見的 HTTP Status Codes](/web-basics/internet-http-browser#常見的-http-status-codes)。

| 情境 | 狀態碼 |
| --- | --- |
| 查詢、更新成功 | `200 OK` |
| 新增成功 | `201 Created` |
| 刪除成功、無內容可回 | `204 No Content` |
| 請求格式或參數錯誤 | `400 Bad Request` |
| 未登入、憑證無效 | `401 Unauthorized` |
| 已登入但沒有權限 | `403 Forbidden` |
| 找不到該資源 | `404 Not Found` |
| 資料衝突（例如 email 已被註冊） | `409 Conflict` |
| 格式正確但內容不合法（例如欄位驗證失敗） | `422 Unprocessable Entity` |
| 請求太頻繁 | `429 Too Many Requests` |
| 伺服器內部錯誤 | `500 Internal Server Error` |

### 錯誤回應的格式

錯誤時除了狀態碼，Body 也應該用一致的格式說明原因，方便前端顯示：

```http
HTTP/1.1 422 Unprocessable Entity
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "欄位驗證失敗",
    "details": [
      { "field": "email", "message": "格式不正確" },
      { "field": "age", "message": "必須大於 0" }
    ]
  }
}
```

## 查詢參數：篩選、排序、分頁

資源集合很大時，不會一次全部回傳。**查詢參數（Query String）** 放在 `?` 之後，用來控制回傳的結果，**資源本身的識別則仍放在路徑**。

```txt
GET /users?role=admin                    篩選：只要管理員
GET /users?sort=-createdAt               排序：依建立時間，- 代表由新到舊
GET /users?page=2&limit=20               分頁：第 2 頁，每頁 20 筆
GET /users?fields=id,name                只回傳指定欄位
GET /users?q=ren                         關鍵字搜尋
GET /articles?role=admin&sort=name&page=1&limit=10   可以組合
```

分頁的回應通常會一併提供總筆數等資訊：

```json
{
  "data": [ { "id": 21, "name": "..." } ],
  "pagination": { "page": 2, "limit": 20, "total": 134 }
}
```

## 資料格式與 Header

REST 沒有限定格式，但現在幾乎都使用 **JSON**。客戶端與伺服器靠 Header 說明彼此使用的格式：

| Header | 方向 | 說明 |
| --- | --- | --- |
| `Content-Type` | 請求、回應 | 「我送的 Body 是什麼格式」，如 `application/json` |
| `Accept` | 請求 | 「我希望收到什麼格式」，如 `application/json` |
| `Authorization` | 請求 | 帶上身分憑證，如 `Bearer eyJhbGciOi...` |
| `Location` | 回應 | 新建立資源的網址 |
| `Cache-Control` | 回應 | 快取規則 |

::: tip 常見錯誤
用 `POST` 送 JSON 卻忘了加 `Content-Type: application/json`，後端會當成別的格式處理，導致讀不到資料。
:::

## 版本管理

API 一旦有人使用，就不能隨意修改欄位或行為，否則會讓舊的客戶端壞掉。所以當有**不相容的改動**時，要發佈新版本，讓舊版繼續運作：

```txt
https://api.example.com/v1/users     ← 舊版，維持不變
https://api.example.com/v2/users     ← 新版，可以改欄位
```

最常見也最直覺的做法是把版本放在 URL 路徑最前面（`/v1/`、`/v2/`）。

## 驗證與授權

API 通常需要知道「是誰在呼叫」以及「他可不可以做這件事」。

- **驗證（Authentication）**：你是誰？（登入）
- **授權（Authorization）**：你可以做什麼？（權限）

| 方式 | 做法 | 適合 |
| --- | --- | --- |
| Session / Cookie | 登入後伺服器記住狀態，用 Cookie 帶 Session ID | 傳統網站 |
| API Key | 在標頭帶一組固定金鑰 | 伺服器對伺服器、第三方串接 |
| JWT（Bearer Token） | 登入後拿到 Token，之後每個請求放在 `Authorization` 標頭 | 前後端分離、手機 App |

```http
GET /users/me HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

::: warning 一定要用 HTTPS
Token 與密碼若用 HTTP 傳送，會以明文暴露在網路上。正式環境的 API 務必使用 HTTPS。
:::

## 在前端呼叫 API

使用瀏覽器內建的 `fetch` 搭配 [async / await](/javascript#async-await)：

```js
const BASE_URL = 'https://api.example.com'

// 查詢（GET）
async function getUsers() {
    const response = await fetch(`${BASE_URL}/users?page=1&limit=20`)
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)   // fetch 遇到 404、500 不會報錯，要自己檢查
    }
    return await response.json()
}

// 新增（POST）
async function createUser(user) {
    const response = await fetch(`${BASE_URL}/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(user),    // 物件要先轉成 JSON 字串
    })
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
    }
    return await response.json()
}

// 更新（PATCH）與刪除（DELETE）
async function updateUser(id, data) {
    const response = await fetch(`${BASE_URL}/users/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return await response.json()
}

async function deleteUser(id) {
    const response = await fetch(`${BASE_URL}/users/${id}`, { method: 'DELETE' })
    return response.ok    // 204 沒有 Body，不需要 .json()
}
```

::: tip 跨網域會遇到 CORS
當前端網頁的網域與 API 的網域不同時，瀏覽器會先發出 `OPTIONS` 預檢請求，後端必須設定 `Access-Control-Allow-Origin` 等標頭允許才行，否則會被瀏覽器擋下。
:::

## 測試 API 的工具

| 工具 | 說明 |
| --- | --- |
| **Postman** / **Insomnia** | 有圖形介面，可以儲存請求、設定環境變數，最常用 |
| **VS Code：REST Client / Thunder Client** | 直接在編輯器裡寫請求並執行 |
| **curl** | 命令列工具，適合快速測試與寫在文件裡 |
| 瀏覽器的 **Network** 面板 | 查看網頁實際送出的請求與回應 |

```bash
# 查詢
curl https://api.example.com/users/1

# 新增：-X 指定 Method、-H 加標頭、-d 放 Body
curl -X POST https://api.example.com/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Joe","email":"joe@example.com"}'
```

## 設計檢查清單

設計完一組 API，可以用這些問題檢查：

- URL 是不是**名詞、複數、小寫**？有沒有把動作寫進 URL？
- 查詢、新增、更新、刪除有沒有用對 **HTTP Method**？
- 回應的**狀態碼**是否準確（201、204、404、422 ...）？
- **錯誤格式**是否一致，前端能不能直接顯示？
- 資料量大的集合有沒有提供**分頁**？
- 有沒有**版本號**，未來改動不會讓舊客戶端壞掉？
- 需要保護的 API 有沒有**驗證與授權**，並且使用 **HTTPS**？
