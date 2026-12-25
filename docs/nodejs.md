# Node.js

- [Node.js 官方文件](https://nodejs.org/docs/latest/api/)
- [Express.js 官方文件](https://expressjs.com/)
- [MDN：CORS（跨來源資源共享）](https://developer.mozilla.org/zh-TW/docs/Web/HTTP/CORS)

## 介紹

**Node.js** 是一個開放原始碼、跨平台的 JavaScript 執行環境，底層使用 Google Chrome 的 **V8** JavaScript 引擎，讓 JavaScript 能夠在瀏覽器之外（例如後端伺服器、命令列工具）運行。

它的核心特色是**事件驅動（Event-driven）**與**非阻塞 I/O（Non-blocking I/O）**：

- **單執行緒 + Event Loop**：Node.js 在單一主執行緒上運行 JavaScript，不會為每個請求建立新的執行緒。
- **非阻塞 I/O**：遇到讀寫檔案、查詢資料庫或發送網路請求時，不會傻傻卡住等待，而是把任務交給底層處理，繼續服務下一個請求；等結果回來再透過 Callback／Promise 恢復執行。
- **前後端同語言**：熟悉 JavaScript 的前端開發者可以直接撰寫後端程式與 API，不必切換語言。
- **不需顧慮舊瀏覽器**：你可以自行決定伺服器的 Node.js 版本，安心使用新版 ECMAScript 語法。

```txt
請求 A ──▶ 查資料庫（耗時 I/O）── 交給底層等待 ──┐
請求 B ──▶ 立刻處理並回應                       │（Event Loop 調度）
結果 A 回來 ◀───────────────────────────────────┘ ──▶ 回應請求 A
```

::: warning 什麼情況不適合交給主執行緒？
因為主執行緒只有一條，如果執行**長時間的 CPU 密集運算**（例如大量影像處理、複雜加密、無窮迴圈），會阻塞 Event Loop，導致所有人的請求一起卡住。這類工作應交給 Worker Threads、子進程或獨立服務處理。
:::

### 第一支 HTTP 伺服器（原生 `node:http`）

Node.js 內建 `node:http` 模組，不用安裝任何套件就能架設 Web 伺服器。將以下程式碼存成 `server.mjs`（或在 `package.json` 設定 `"type": "module"` 後存成 `server.js`），再於終端機執行 `node server.mjs`：

```js
import http from 'node:http'

const hostname = '127.0.0.1'
const port = 3000

const server = http.createServer((req, res) => {
  res.statusCode = 200
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.end('Hello World!')
})

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`)
})
```

每當收到新請求時，`createServer()` 的回呼函式就會被呼叫，並傳入兩個關鍵物件：

| 物件 | 型別 | 用途 |
| --- | --- | --- |
| `req` | `http.IncomingMessage` | 請求資訊（URL、Method、Header、Body） |
| `res` | `http.ServerResponse` | 回應物件（設定狀態碼、Header、送出內容） |

## 動態網頁與靜態網頁

### 靜態網頁（Static Website）

靜態網站由預先寫好的 HTML、CSS 和 JavaScript 檔案組成。每個頁面都儲存為單一檔案，使用者造訪時，伺服器原封不動地把檔案傳送到瀏覽器。

- 內容固定、擴展性較低，每次造訪看到的畫面都相同
- 通常只需 HTML、CSS、前端 JS
- 無需後端即時運算或查資料庫，載入與部署速度快
- 適合形象網站、文件站、作品集等資訊展示
- 若內容需要頻繁更新或個人化，維護成本會變高
- 攻擊面較小，安全性高

![靜態網頁](/img/node/01_靜態網頁.jpg)

### 動態網頁（Dynamic Website）

動態網頁會依據使用者身分、輸入條件、時間或資料庫狀態，在請求當下即時產生內容，能提供個人化體驗與複雜的商業邏輯。

- 內容可變、擴展性高，可即時回應使用者操作
- 需要後端程式（Node.js、PHP、C#、Python 等）與資料庫協作
- 適合電商平台、社群網站、管理後台等應用
- 設計與部署較複雜，需要額外考量效能、快取與資安

![動態網頁](/img/node/02_動態網頁.jpg)

### 靜態 vs 動態比較

| 比較項目 | 靜態網頁 | 動態網頁 |
| --- | --- | --- |
| 內容產生時機 | 事前寫好或建置時產生 | 每次請求時即時產生 |
| 是否需要後端邏輯 | 否 | 是（通常搭配資料庫） |
| 載入速度 | 快（可直接丟 CDN） | 視伺服器與查詢效能而定 |
| 個人化與互動 | 有限（僅前端狀態） | 高（登入、購物車、通知） |
| 常見應用 | 部落格、筆記站、Landing Page | 電商、社群、SaaS 系統 |

## npm 與專案初始化

Node.js 會內建 **npm**（Node Package Manager），用來管理第三方套件與執行腳本。

```bash
npm init -y                 # 建立預設的 package.json
npm install express         # 安裝執行時需要的套件（寫入 dependencies）
npm install -D nodemon      # 安裝開發用套件（寫入 devDependencies）
npm uninstall nodemon       # 移除套件
npm ci                      # 依 package-lock.json 精準安裝（適合 CI / 部署）
```

::: warning 不要提交 `node_modules`
記得在 `.gitignore` 加入 `node_modules` 與 `.env`。專案只要有 `package.json` 和 `package-lock.json`，其他人就能用 `npm install` 或 `npm ci` 還原完全一樣的套件環境。
:::

### 常用的 `package.json` 欄位與內建開發指令

```json
{
  "name": "my-api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node --watch --env-file=.env server.js",
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^5.1.0"
  }
}
```

- `--watch`（Node.js 18.11+）：檔案存檔後自動重啟伺服器，開發時不一定需要額外裝 `nodemon`。
- `--env-file=.env`（Node.js 20.6+）：直接讀取 `.env` 內的環境變數到 `process.env`，簡單情境可免裝 `dotenv`。

```js
// 讀取環境變數（找不到時給預設值）
const port = process.env.PORT ?? 3000
```

## Module Wrapper

在 **CommonJS** 模組系統中，Node.js 在執行每支 `.js` 檔案前，會先用一個函式把整份程式碼包起來（類似 [IIFE](/javascript#iife)），這就叫做 **Module Wrapper（模組包裝器）**：

```js
(function (exports, require, module, __filename, __dirname) {
  // 你的模組程式碼實際上在這裡執行
})
```

假設同一個資料夾中有兩個檔案：

```js
// app1.js
const name = 'app1'
require('./app2')
console.log(name) // 輸出 'app1'，不會被 app2 蓋掉
```

```js
// app2.js
const name = 'app2'
console.log(name) // 輸出 'app2'
```

在終端機執行 `node app1.js` 時，`app2.js` 會被包在獨立的函式作用域（function scope）裡，所以兩邊各自宣告的 `name` 不會互相干擾。

### Module Wrapper 的好處

- **避免全域污染**：模組內宣告的變數屬於該函式的區域作用域，不會意外覆蓋其他檔案的變數。
- **注入模組專用變數**：可以直接使用 `exports`、`require`、`module` 來匯出與引入模組。
- **方便取得路徑資訊**：`__filename`（目前檔案的絕對路徑）與 `__dirname`（目前資料夾的絕對路徑）可直接取用。

::: tip 注意：Module Wrapper 只適用於 CommonJS
ES 模組（ESM）本身就有獨立的模組作用域，不會經過這層包裝，因此**沒有** `__dirname`、`__filename` 與 `require`，路徑要改用 `import.meta.dirname` 與 `import.meta.url`（見下一節）。
:::

## ES 模組 與 CommonJS

Node.js 同時支援兩套模組系統：**CommonJS（CJS）** 是 Node.js 早期的預設標準，**ES Modules（ESM）** 則是 JavaScript 官方標準（瀏覽器與 Node.js 通用）。**新專案建議優先使用 ES 模組。**

- [兩種模組的差別 參考文件](https://hackmd.io/@SkT7-27LSWWQi5G2DJBLkw/ryQ1w-rBi)

### 如何切換模組模式

Node.js 會根據以下順序決定檔案是 CommonJS 還是 ES 模組：

| 設定方式 | `.js` 預設行為 | 強制指定副檔名 |
| --- | --- | --- |
| `package.json` 寫 `"type": "module"` | ES 模組 | `.cjs` 會強制用 CommonJS |
| `package.json` 寫 `"type": "commonjs"`（或未填） | CommonJS | `.mjs` 會強制用 ES 模組 |

### 語法與特性比較

| 比較項目 | CommonJS | ES 模組（ESM） |
| --- | --- | --- |
| 匯出語法 | `module.exports = ...` / `exports.foo = ...` | `export default ...` / `export const foo = ...` |
| 匯入語法 | `const x = require('./x')` | `import x from './x.js'` |
| 副檔名可否省略 | 可省略 `.js` | **必須寫完整副檔名 `.js`** |
| 載入時機 | 執行時同步載入 | 解析階段靜態分析（支援 Tree Shaking） |
| 頂層 `await` | 不支援 | 支援 |
| 目前檔案路徑 | `__filename` / `__dirname` | `import.meta.filename` / `import.meta.dirname` |
| 動態匯入 | 可用 `require(變數)` | 用 `await import(變數)` |

### CommonJS 範例

```js
// math.cjs
const add = (a, b) => a + b
const sub = (a, b) => a - b

module.exports = { add, sub }
```

```js
// index.cjs
const { add, sub } = require('./math')
console.log(add(2, 3)) // 5
```

### ES 模組範例

```js
// math.js（需在 package.json 設 "type": "module"）
export const add = (a, b) => a + b          // 具名匯出（Named Export）
export default function multiply(a, b) {    // 預設匯出（Default Export）
  return a * b
}
```

```js
// index.js
import multiply, { add } from './math.js'   // 注意：必須加 .js
console.log(add(2, 3))      // 5
console.log(multiply(2, 3)) // 6
```

在 ES 模組中取得目前檔案與資料夾路徑（Node.js 20.11+）：

```js
console.log(import.meta.filename) // 目前檔案的絕對路徑
console.log(import.meta.dirname)  // 目前資料夾的絕對路徑
```

::: warning 常見錯誤排查
- `SyntaxError: Cannot use import statement outside a module` → `package.json` 忘記加 `"type": "module"`，或把副檔名改成 `.mjs`。
- `ERR_MODULE_NOT_FOUND` → 使用 ESM 匯入相對路徑的本地檔案時，漏寫了 `.js` 副檔名。
- `ReferenceError: __dirname is not defined` → 在 ESM 中請改用 `import.meta.dirname`。
:::

## 檔案處理

Node.js 內建 **`node:fs`**（檔案系統）與 **`node:path`**（路徑處理）模組，用來讀寫檔案與操作資料夾。

### 為什麼要搭配 `node:path`？

Windows 用反斜線 `\`，macOS / Linux 用正斜線 `/`。直接用字串拼接路徑很容易跨平台出錯，使用 `path.join()` 或 `path.resolve()` 會自動處理斜線與多餘的 `.`、`..`。

```js
import path from 'node:path'

const filePath = path.join(import.meta.dirname, 'data', 'users.json')
console.log(filePath)
console.log(path.basename(filePath)) // 'users.json'
console.log(path.extname(filePath))  // '.json'
```

### 三種呼叫方式

`fs` 的 API 通常有三種寫法，實務上**最推薦使用 `node:fs/promises` 搭配 [async / await](/javascript#async-await)**：

| 寫法 | 引入來源 | 特點 | 適用時機 |
| --- | --- | --- | --- |
| Promise / `async/await` | `node:fs/promises` | 不阻塞 Event Loop、寫法最清楚 | **大多數後端情境（推薦）** |
| Callback | `node:fs` | 不阻塞，但巢狀容易變 Callback Hell | 舊專案維護 |
| 同步（Sync） | `node:fs` | **會卡住主執行緒**直到讀寫完成 | CLI 腳本、伺服器啟動前讀設定檔 |

### 常用讀寫與資料夾操作

```js
import { readFile, writeFile, appendFile, unlink, mkdir, readdir, access } from 'node:fs/promises'
import path from 'node:path'

const dirPath = path.join(import.meta.dirname, 'tmp')
const filePath = path.join(dirPath, 'note.txt')

// 1. 建立資料夾（recursive: true 表示已存在也不報錯，並可一次建立多層）
await mkdir(dirPath, { recursive: true })

// 2. 寫入檔案（檔案不存在會建立，已存在會覆蓋）
await writeFile(filePath, '第一行內容\n', 'utf-8')

// 3. 附加內容到檔案結尾
await appendFile(filePath, '第二行內容\n', 'utf-8')

// 4. 讀取檔案（不給 'utf-8' 會拿到 Buffer）
const content = await readFile(filePath, 'utf-8')
console.log(content)

// 5. 檢查檔案是否存在
try {
  await access(filePath)
  console.log('檔案存在')
} catch {
  console.log('檔案不存在')
}

// 6. 列出資料夾內容
const files = await readdir(dirPath)
console.log(files) // ['note.txt']

// 7. 刪除檔案
await unlink(filePath)
```

### 大檔案處理：Stream（串流）

如果要讀取幾百 MB 甚至數 GB 的檔案，直接用 `readFile()` 會把整個檔案塞進記憶體，可能造成記憶體爆掉（OOM）。此時應該改用 **Stream**，像水管一樣一段一段讀寫：

```js
import { createReadStream, createWriteStream } from 'node:fs'
import { pipeline } from 'node:stream/promises'

// 一邊讀取一邊寫入副本，記憶體佔用極低
await pipeline(
  createReadStream('large-video.mp4'),
  createWriteStream('copy-video.mp4')
)
```

## Express.js

**Express.js** 是基於 Node.js 的輕量級 Web 應用框架。相比原生 `node:http`，它把路由分派、請求解析、回應工具與中介函式都整理好了，能用更少的程式碼快速建構網站與 [RESTful API](/restful-api)。

### 安裝與啟動

```bash
npm install express
```

```js
import express from 'express'

const app = express()
const port = 3000

// 解析 JSON 格式的請求主體（req.body）
app.use(express.json())

// 基本路由
app.get('/', (req, res) => {
  res.send('Hello World!')
})

// 啟動伺服器
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})
```

### 取得請求資料與回傳回應

| 來源 | Express 寫法 | 範例請求 | 取得的值 |
| --- | --- | --- | --- |
| 路徑參數 | `req.params.id` | `GET /users/42`（路由 `/users/:id`） | `'42'`（字串） |
| 查詢參數 | `req.query.page` | `GET /users?page=2&limit=10` | `'2'`（字串） |
| 請求主體 | `req.body` | `POST /users` + JSON Body | 物件（需先掛 `express.json()`） |
| 請求標頭 | `req.headers.authorization` | `Authorization: Bearer xxx` | `'Bearer xxx'` |

常用回應方法：

```js
res.send('純文字或 HTML')
res.json({ message: 'OK', data: [] })      // 自動設定 Content-Type: application/json
res.status(201).json({ id: 1 })            // 搭配 HTTP 狀態碼
res.status(204).end()                      // 無內容回應（常用於 DELETE 成功）
res.redirect('/login')                     // 重新導向
```

### 完整範例：簡易 RESTful CRUD API

```js
import express from 'express'

const app = express()
app.use(express.json())

let users = [
  { id: 1, name: 'Ren', email: 'ren@example.com' },
  { id: 2, name: 'Tian', email: 'tian@example.com' },
]
let nextId = 3

// 取得所有使用者
app.get('/api/users', (req, res) => {
  res.json(users)
})

// 取得單一使用者
app.get('/api/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id))
  if (!user) return res.status(404).json({ error: '找不到使用者' })
  res.json(user)
})

// 新增使用者
app.post('/api/users', (req, res) => {
  const { name, email } = req.body
  if (!name || !email) {
    return res.status(400).json({ error: 'name 與 email 為必填' })
  }
  const newUser = { id: nextId++, name, email }
  users.push(newUser)
  res.status(201).json(newUser)
})

// 局部更新使用者
app.patch('/api/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id))
  if (!user) return res.status(404).json({ error: '找不到使用者' })
  if (req.body.name !== undefined) user.name = req.body.name
  if (req.body.email !== undefined) user.email = req.body.email
  res.json(user)
})

// 刪除使用者
app.delete('/api/users/:id', (req, res) => {
  const index = users.findIndex((u) => u.id === Number(req.params.id))
  if (index === -1) return res.status(404).json({ error: '找不到使用者' })
  users.splice(index, 1)
  res.status(204).end()
})

app.listen(3000)
```

### 模組化路由（`express.Router`）

專案變大時，不要把所有路由塞在同一支 `server.js`，可以依資源拆到 `routes/` 資料夾：

```js
// routes/users.js
import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => res.json([]))
router.get('/:id', (req, res) => res.json({ id: req.params.id }))

export default router
```

```js
// server.js
import usersRouter from './routes/users.js'
app.use('/api/users', usersRouter) // 實際路徑會變成 /api/users、/api/users/:id
```

### 靜態檔案服務

```js
import path from 'node:path'

// 把 public 資料夾內的圖片、CSS、JS 直接對外提供
app.use(express.static(path.join(import.meta.dirname, 'public')))
```

::: tip Express 5 的非同步錯誤處理
從 Express 5 開始，`async` 路由中如果拋出錯誤（或 Promise rejected），會**自動**交給錯誤處理中介函式，不需要每個路由都手動包 `try...catch` + `next(err)`。若專案使用 Express 4，仍建議在 `async` 路由內用 `try...catch` 捕捉後呼叫 `next(err)`。
:::

## 中介函式 middleware

**Middleware（中介函式）** 是 Express 的核心設計。你可以把它想像成**機場的安檢流程**：每個 HTTP 請求進來後，會依序經過一個又一個的關卡（記錄 Log → 解析 JSON → 檢查登入 → 進入真正的路由 → 回傳結果）。

```txt
HTTP 請求
   │
   ▼
[ logger ] ── next() ──▶ [ express.json() ] ── next() ──▶ [ authGuard ] ── next() ──▶ [ 路由處理 ] ──▶ 回應
                                                                 │
                                                          未登入時直接
                                                        res.status(401)
```

一個中介函式通常接收三個參數：`(req, res, next)`。

- **`req`**：請求物件（可以在前一個 middleware 掛上自訂資料，例如 `req.user`）
- **`res`**：回應物件
- **`next`**：把控制權交給下一個 middleware 或路由的函式

::: warning 一定要結束請求或呼叫 `next()`
每個 middleware 都必須二選一：**呼叫 `next()` 往下傳**，或**用 `res.send()` / `res.json()` 等方法直接回應**。如果兩者都沒做，瀏覽器的請求就會永遠轉圈圈直到逾時。
:::

::: tip 執行順序由上而下
Express 會嚴格依照程式碼註冊（`app.use` / `app.get`）的順序執行。例如 `app.use(express.json())` 必須寫在用到 `req.body` 的路由**前面**；`404` 與錯誤處理必須寫在所有路由的**最後面**。
:::

### 常見的 Middleware 類型

| 類型 | 註冊方式 | 常見用途 |
| --- | --- | --- |
| 內建 | `express.json()`、`express.urlencoded()`、`express.static()` | 解析 Body、提供靜態檔案 |
| 應用層 | `app.use(fn)` | 全域 Log、CORS、安全標頭 |
| 路由層 | `app.get('/path', fn1, fn2)` | 針對特定路由做登入檢查、權限驗證 |
| 第三方 | `cors()`、`helmet()`、`morgan()` | 跨域處理、資安標頭、請求日誌 |
| 錯誤處理 | `app.use((err, req, res, next) => ...)` | **固定 4 個參數**，統一捕捉並回傳錯誤 |

### 實戰範例

```js
// 1. 應用層：記錄每個請求的方法、網址與耗時
app.use((req, res, next) => {
  const start = Date.now()
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - start}ms`)
  })
  next()
})

// 2. 路由層：只保護需要權限的路由
function checkApiKey(req, res, next) {
  if (req.headers['x-api-key'] !== process.env.API_KEY) {
    return res.status(401).json({ error: 'API Key 無效' })
  }
  next()
}

app.get('/api/secret', checkApiKey, (req, res) => {
  res.json({ data: '機密資料' })
})

// 3. 404 處理（放在所有路由之後）
app.use((req, res) => {
  res.status(404).json({ error: '找不到此路徑' })
})

// 4. 全域錯誤處理（必須寫滿 4 個參數，且放在最後）
app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({
    error: err.message || '伺服器內部錯誤',
  })
})
```

## 跨資源共享 CORS

開發前後端分離專案時，前端常跑在 `http://localhost:5173`，後端跑在 `http://localhost:3000`。這時候呼叫 API 很容易在瀏覽器 Console 看到這條紅色錯誤：

```txt
Access to fetch at 'http://localhost:3000/api/users' from origin 'http://localhost:5173'
has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

### 同源政策（Same-Origin Policy）

瀏覽器為了保護使用者安全，預設禁止網頁向「不同來源」發送 AJAX / `fetch` 請求。所謂**同源（Same Origin）**，是指以下三項必須**完全相同**：

| 比較項目 | 基準網址 `https://example.com:443/a` | 是否同源？ | 原因 |
| --- | --- | --- | --- |
| 協定（Protocol） | `http://example.com:443/a` | ❌ | `https` ≠ `http` |
| 網域（Host） | `https://api.example.com:443/a` | ❌ | 子網域不同 |
| 連接埠（Port） | `https://example.com:8080/a` | ❌ | `443` ≠ `8080` |
| 路徑（Path） | `https://example.com:443/b/c` | ✅ | 路徑不影響同源判斷 |

::: tip CORS 是瀏覽器的安全機制
用 Postman、curl 或後端呼叫後端都不會遇到 CORS 問題。CORS 請求其實通常**已經送到後端並執行了**，是瀏覽器在收到回應後發現缺乏允許的標頭，才把結果擋下來不給前端 JS 讀取。
:::

### 簡單請求 vs 預檢請求（Preflight）

為了避免不安全的跨來源操作（例如 `DELETE`），瀏覽器會把部分請求分成兩階段處理：

- **簡單請求**（例如單純的 `GET`、`POST` 且無自訂 Header）：直接送出請求，瀏覽器再檢查回應有沒有 `Access-Control-Allow-Origin`。
- **預檢請求**（例如帶了 `Authorization` Header、JSON 內容的 `POST`，或是 `PUT` / `PATCH` / `DELETE`）：

```txt
瀏覽器 ──── 1. OPTIONS /api/users（先問伺服器允不允許） ────▶ 後端伺服器
       ◀─── 2. 204 + Access-Control-Allow-* 標頭 ──────────
瀏覽器 ──── 3. 真正送出 DELETE /api/users ──────────────────▶ 後端伺服器
       ◀─── 4. 200 / 204 真正回應 ──────────────────────────
```

### 常見的 CORS 回應標頭

| 標頭 | 說明 |
| --- | --- |
| `Access-Control-Allow-Origin` | 允許哪些來源存取，例如 `https://my-app.com` 或 `*` |
| `Access-Control-Allow-Methods` | 允許的 HTTP 方法，例如 `GET,POST,PUT,PATCH,DELETE` |
| `Access-Control-Allow-Headers` | 允許的請求標頭，例如 `Content-Type,Authorization` |
| `Access-Control-Allow-Credentials` | 設為 `true` 才允許跨來源攜帶 Cookie 等憑證 |

### 在 Express 中設定 CORS

建議直接安裝官方維護的 `cors` 套件：

```bash
npm install cors
```

```js
import express from 'express'
import cors from 'cors'

const app = express()

// ✅ 開發測試用：允許所有來源（不建議直接上正式環境）
// app.use(cors())

// ✅ 正式環境：只允許白名單來源，且可攜帶 Cookie / Authorization
const allowedOrigins = [
  'http://localhost:5173',
  'https://your-frontend.example.com',
]

app.use(cors({
  origin(origin, callback) {
    // 沒有 origin 代表同源請求或 Postman / curl，直接放行
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true)
    }
    callback(new Error('不允許的跨來源請求'))
  },
  credentials: true,
}))
```

::: warning `credentials: true` 的地雷
只要有開啟 `credentials: true`（例如前端用 `fetch(..., { credentials: 'include' })` 傳 Cookie），`origin` **絕對不能**設成 `'*'`，必須回傳明確的來源網址（如上方的白名單寫法），否則瀏覽器一樣會擋掉。
:::

## JSON Web Tokens

HTTP 是無狀態協定（見 [HTTP 的無狀態性](/web-basics/internet-http-browser#無狀態性-stateless)與 [Restful API 驗證與授權](/restful-api#驗證與授權)），伺服器預設不會記得「上一個請求是誰」。**JWT（JSON Web Token）** 是一種開放標準（RFC 7519），用來在前端與後端之間安全地傳遞經過**數位簽章**的 JSON 身分憑證。

### Session 與 JWT 比較

| 比較項目 | Session（伺服器端狀態） | JWT（無狀態 Token） |
| --- | --- | --- |
| 登入狀態存哪裡 | 存在伺服器記憶體或 Redis | 存在客戶端，每次請求帶上 |
| 伺服器擴展性 | 多台主機需共享 Session 儲存 | 任一台主機只要有密鑰就能驗證 |
| 主動撤銷 / 強制登出 | 容易（刪掉 Session 即可） | 較麻煩（需搭配黑名單或短效期 Token） |
| 憑證體積 | 小（只有一組 Session ID） | 較大（包含 Payload 與簽章） |

### JWT 的結構

JWT 是一段由兩個 `.` 分隔的三段字串：

```txt
xxxxx.yyyyy.zzzzz
Header.Payload.Signature
```

| 區段 | 內容 | 範例 |
| --- | --- | --- |
| **Header** | 演算法與 Token 類型（Base64URL 編碼） | `{ "alg": "HS256", "typ": "JWT" }` |
| **Payload** | 聲明資料 Claims：使用者 ID、角色、過期時間 `exp`（Base64URL 編碼） | `{ "sub": "42", "role": "user", "exp": 1735140000 }` |
| **Signature** | 用伺服器密鑰對前兩段做簽章，防止內容被竄改 | `HMACSHA256(base64(header) + "." + base64(payload), secret)` |

::: warning Base64URL 不是加密！
任何人拿到 JWT 都能輕易解碼出 Header 與 Payload 的明文內容。**絕對不要**把密碼、身分證字號、信用卡號等敏感資料放進 Payload。簽章只保證「內容沒被偷改過」，不保證「別人看不到」。
:::

### 驗證流程

```txt
1. 使用者登入 ── POST /api/login (帳密) ───────────────────▶ 後端驗證帳密正確
              ◀─ 回傳 JWT (jwt.sign) ──────────────────────

2. 呼叫 API   ── GET /api/profile ─────────────────────────▶ authMiddleware
                 Header: Authorization: Bearer <token>       用 jwt.verify() 驗簽
              ◀─ 回傳使用者資料（無效或過期則回 401）───────
```

### 在 Node.js / Express 中實作

```bash
npm install jsonwebtoken
```

```js
import express from 'express'
import jwt from 'jsonwebtoken'

const app = express()
app.use(express.json())

// 正式環境請務必放在環境變數，並使用夠長且隨機的字串
const JWT_SECRET = process.env.JWT_SECRET

// 登入：驗證帳密後簽發 Token（實務上密碼要用 bcrypt 雜湊比對）
app.post('/api/login', (req, res) => {
  const { email, password } = req.body

  // 假設驗證成功，取得 user 資料
  const user = { id: 42, email, role: 'user' }

  const token = jwt.sign(
    { sub: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: '1h' } // 設定有效期限
  )

  res.json({ token })
})

// 驗證 Middleware：保護需要登入的 API
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: '缺少登入憑證' })
  }

  const token = authHeader.slice(7) // 去掉 'Bearer '
  try {
    req.user = jwt.verify(token, JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ error: 'Token 無效或已過期' })
  }
}

// 受保護的路由
app.get('/api/profile', authenticate, (req, res) => {
  res.json({ userId: req.user.sub, role: req.user.role })
})
```

### 安全性重點

- **密鑰不寫死在程式碼**：放進 `.env` 或雲端密鑰管理服務，且不要 commit 進 Git。
- **一定要設 `expiresIn`**：一般 Access Token 建議設短效期（例如 15 分鐘～1 小時），再搭配 **Refresh Token** 續期。
- **儲存位置的取捨**：
  - **`HttpOnly` + `Secure` + `SameSite` Cookie**：JavaScript 讀不到，可有效降低 XSS 竊取 Token 的風險（但需注意 CSRF）。
  - **`localStorage`**：實作簡單，但只要網站存在 XSS 漏洞，攻擊者就能直接讀走 Token。

## WebSocket

HTTP 是典型的「一問一答」：一定要前端先問，後端才能答。如果要做聊天室、即時通知、股票行情、多人協作編輯等**需要後端主動推播**的功能，傳統 HTTP 就不太夠用。

### 即時通訊方式比較

| 方式 | 傳輸方向 | 原理 | 適用場景 |
| --- | --- | --- | --- |
| 輪詢（Polling） | 單向（前端一直問） | 前端每隔幾秒就發一次 HTTP 請求 | 簡易、更新頻率低的需求 |
| SSE（Server-Sent Events） | 單向（後端 → 前端） | 維持一條 HTTP 連線，伺服器持續推文字流 | 通知列、AI 串流回答、進度條 |
| **WebSocket** | **雙向全雙工** | 升級成獨立長連線，雙方隨時都能主動傳訊息 | 聊天室、即時對戰、協作編輯、即時儀表板 |

### 運作原理

WebSocket（協定開頭為 `ws://` 或加密的 `wss://`）會先透過一次普通的 HTTP 請求進行**握手（Handshake）**，要求升級協定；伺服器同意後回傳 `101 Switching Protocols`，之後這條 TCP 連線就變成雙向長連線，不再需要每次重複送 HTTP Header。

```txt
前端 ──── GET /ws (Upgrade: websocket) ────▶ 後端
     ◀─── HTTP/1.1 101 Switching Protocols ─
     ◀═══ 雙向全雙工長連線（雙方隨時收發訊息）═══▶
```

### 使用 `ws` 套件建立 WebSocket 伺服器

Node.js 最輕量常見的 WebSocket 套件是 `ws`：

```bash
npm install ws
```

**後端（`server.js`）**——可與 Express 共用同一個 HTTP Server 與 Port：

```js
import http from 'node:http'
import express from 'express'
import { WebSocketServer, WebSocket } from 'ws'

const app = express()
const server = http.createServer(app)
const wss = new WebSocketServer({ server })

wss.on('connection', (socket) => {
  console.log('新使用者已連線，目前人數：', wss.clients.size)

  socket.send(JSON.stringify({ type: 'system', text: '歡迎加入聊天室！' }))

  socket.on('message', (rawData) => {
    const message = rawData.toString()

    // 廣播給所有仍在連線中的客戶端
    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message)
      }
    }
  })

  socket.on('close', () => {
    console.log('使用者已離線，目前人數：', wss.clients.size)
  })
})

server.listen(3000, () => {
  console.log('HTTP & WebSocket server running at http://localhost:3000')
})
```

**前端（瀏覽器原生 WebSocket API）**：

```js
const ws = new WebSocket('ws://localhost:3000')

ws.addEventListener('open', () => {
  ws.send(JSON.stringify({ user: 'Ren', text: '大家好！' }))
})

ws.addEventListener('message', (event) => {
  console.log('收到訊息：', event.data)
})

ws.addEventListener('close', () => {
  console.log('連線已關閉')
})
```

### 原生 `ws` vs `Socket.IO`

| 比較項目 | 原生 `ws` | Socket.IO |
| --- | --- | --- |
| 協定 | 標準 WebSocket | 自訂封包層（底層優先用 WebSocket） |
| 前端支援 | 瀏覽器內建 `new WebSocket()` | 需額外安裝 `socket.io-client` |
| 進階功能 | 需自行實作 | 內建自動重連、房間（Rooms）、自訂事件名稱、斷線降級 |
| 體積與彈性 | 極輕量、適合跨語言客戶端 | 功能完整、開發聊天室等應用很快 |

::: tip 上線注意事項
- 正式環境請使用 **`wss://`**（搭配 [SSL / TLS](/web-basics/ssl-tls)），避免訊息被竊聽或竄改。
- WebSocket 連線可能因網路切換或代理伺服器逾時而無預警中斷，實務上需要實作**心跳偵測（ping / pong）**與前端**斷線自動重連**。
- 驗證身分時，記得在握手階段或第一則驗證訊息確認使用者 Token，不要放任未授權連線收發資料。
:::
