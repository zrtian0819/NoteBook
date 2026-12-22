# SQL

- [MySQL 官方文件](https://dev.mysql.com/doc/)
- [W3Schools SQL 教學](https://www.w3schools.com/sql/)

::: info 關於方言
SQL 有標準，但各資料庫（MySQL、PostgreSQL、SQL Server、SQLite）都有自己的差異。本頁以 **MySQL** 為主，有明顯不同的地方會特別標示。
:::

## 資料庫與 SQL 是什麼

### 關聯式資料庫

**關聯式資料庫（Relational Database）** 把資料存放在一張張「表格」中，表格之間可以透過欄位互相關聯。

| 名詞 | 意義 | 類比 Excel |
| --- | --- | --- |
| 資料庫（Database） | 一整個專案的資料集合 | 一個活頁簿檔案 |
| 資料表（Table） | 同一類資料，如使用者、訂單 | 一個工作表 |
| 欄位（Column） | 資料的屬性，如 name、email | 一個直欄 |
| 紀錄（Row） | 一筆資料 | 一個橫列 |
| 主鍵（Primary Key） | 能**唯一識別**每一筆資料的欄位，如 id | 每列的編號 |
| 外鍵（Foreign Key） | 指向**另一張表主鍵**的欄位，用來建立關聯 | 「這筆訂單屬於哪位使用者」 |

### SQL

**SQL（Structured Query Language）** 是和關聯式資料庫溝通的語言，依用途分成幾類：

| 分類 | 全名 | 用途 | 常用指令 |
| --- | --- | --- | --- |
| DDL | Data Definition Language | 定義「結構」：建立、修改、刪除資料表 | `CREATE`、`ALTER`、`DROP` |
| DML | Data Manipulation Language | 操作「資料」：新增、修改、刪除 | `INSERT`、`UPDATE`、`DELETE` |
| DQL | Data Query Language | 查詢資料 | `SELECT` |
| DCL | Data Control Language | 權限控制 | `GRANT`、`REVOKE` |
| TCL | Transaction Control Language | 交易控制 | `COMMIT`、`ROLLBACK` |

::: tip 基本規則
- 指令以 `;` 結尾。
- 關鍵字大小寫不拘，習慣上**關鍵字用大寫**、資料表與欄位用小寫，比較好讀。
- 字串用**單引號**包起來：`'Ren'`。
- 註解：`-- 單行註解`、`/* 多行註解 */`。
:::

### 本頁使用的範例資料

後面的範例都用這兩張表：`users`（使用者）與 `orders`（訂單）。一位使用者可以有多筆訂單。

**users**（使用者）

| id | name | age | city | role |
| --- | --- | --- | --- | --- |
| 1 | Ren | 28 | Taipei | admin |
| 2 | Tian | 22 | Taichung | user |
| 3 | Joe | 35 | Taipei | user |
| 4 | Amy | 41 | NULL | user |

**orders**（訂單）

| id | user_id | amount | status |
| --- | --- | --- | --- |
| 1 | 1 | 500 | paid |
| 2 | 1 | 1200 | paid |
| 3 | 2 | 300 | pending |

`orders.user_id` 對應 `users.id`，這就是**外鍵**。Joe 與 Amy 沒有任何訂單。

## 建立資料庫與資料表（DDL）

### 資料庫

```sql
CREATE DATABASE shop;                -- 建立資料庫
CREATE DATABASE IF NOT EXISTS shop;  -- 不存在才建立，避免重複建立報錯
SHOW DATABASES;                      -- 列出所有資料庫
USE shop;                            -- 切換到這個資料庫
DROP DATABASE shop;                  -- 刪除整個資料庫（無法復原！）
```

### 建立資料表

```sql
CREATE TABLE users (
    id      INT           PRIMARY KEY AUTO_INCREMENT,
    name    VARCHAR(50)   NOT NULL,
    email   VARCHAR(100)  UNIQUE,
    age     INT           DEFAULT 18,
    city    VARCHAR(30),
    role    VARCHAR(20)   NOT NULL DEFAULT 'user',
    created_at DATETIME   DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
    id       INT            PRIMARY KEY AUTO_INCREMENT,
    user_id  INT            NOT NULL,
    amount   DECIMAL(10,2)  NOT NULL,
    status   VARCHAR(20)    NOT NULL DEFAULT 'pending',
    FOREIGN KEY (user_id) REFERENCES users(id)   -- 外鍵：user_id 必須是 users 裡存在的 id
);
```

### 常用資料型別

| 類型 | 型別 | 說明 |
| --- | --- | --- |
| 整數 | `INT`、`BIGINT`、`TINYINT` | 整數，範圍由小到大 |
| 小數 | `DECIMAL(10,2)` | **精確**小數，總共 10 位、小數 2 位，**金額請用它** |
| | `FLOAT`、`DOUBLE` | 浮點數，有誤差，不適合金額 |
| 字串 | `VARCHAR(n)` | 可變長度字串，最多 n 個字 |
| | `CHAR(n)` | 固定長度字串 |
| | `TEXT` | 長文字，如文章內容 |
| 日期時間 | `DATE` | 日期，如 `2025-01-31` |
| | `DATETIME`、`TIMESTAMP` | 日期加時間 |
| 布林 | `BOOLEAN` | 真或假（MySQL 實際上是 `TINYINT(1)`） |

### 常用的欄位約束

約束（Constraint）用來限制欄位的資料，由資料庫幫你把關：

| 約束 | 說明 |
| --- | --- |
| `PRIMARY KEY` | 主鍵：唯一且不能為空 |
| `AUTO_INCREMENT` | 自動遞增編號（PostgreSQL 用 `SERIAL`，SQL Server 用 `IDENTITY`） |
| `NOT NULL` | 不能為空 |
| `UNIQUE` | 不能重複，如 email |
| `DEFAULT 值` | 沒給值時使用的預設值 |
| `FOREIGN KEY` | 外鍵：值必須存在於另一張表，維持資料一致性 |
| `CHECK (條件)` | 必須符合條件，如 `CHECK (age >= 0)` |

### 修改與刪除資料表

```sql
SHOW TABLES;                                     -- 列出所有資料表
DESCRIBE users;                                  -- 查看資料表的欄位結構

ALTER TABLE users ADD COLUMN phone VARCHAR(20);  -- 新增欄位
ALTER TABLE users MODIFY COLUMN phone VARCHAR(30);  -- 修改欄位型別
ALTER TABLE users DROP COLUMN phone;             -- 刪除欄位
ALTER TABLE users RENAME TO members;             -- 資料表改名

TRUNCATE TABLE orders;   -- 清空所有資料，但保留資料表結構
DROP TABLE orders;       -- 連資料表一起刪除
```

::: danger DROP 與 TRUNCATE 無法復原
`DROP` 與 `TRUNCATE` 都是直接把資料整批刪除，**沒有確認、也無法復原**。正式環境執行前務必確認目標，並先備份。
:::

## 新增、修改、刪除資料（DML）

### 新增 INSERT

```sql
-- 指定欄位新增（建議的寫法：就算日後欄位順序變動也不會出錯）
INSERT INTO users (name, email, age, city)
VALUES ('Ren', 'ren@example.com', 28, 'Taipei');

-- 一次新增多筆
INSERT INTO users (name, age, city) VALUES
    ('Tian', 22, 'Taichung'),
    ('Joe',  35, 'Taipei'),
    ('Amy',  41, NULL);
```

沒有列出的欄位會使用預設值（`AUTO_INCREMENT` 的 `id` 會自動產生）。

### 修改 UPDATE

```sql
UPDATE users SET age = 29 WHERE name = 'Ren';                -- 修改一個欄位

UPDATE users SET city = 'Taipei', role = 'admin' WHERE id = 2;  -- 同時修改多個欄位

UPDATE orders SET amount = amount * 1.1 WHERE status = 'pending';  -- 可以用欄位自己運算
```

### 刪除 DELETE

```sql
DELETE FROM users WHERE id = 4;
DELETE FROM orders WHERE status = 'cancelled';
```

::: danger UPDATE 與 DELETE 一定要加 WHERE
`UPDATE users SET age = 0;` 或 `DELETE FROM users;` 如果沒有 `WHERE`，會**影響整張表的所有資料**。養成習慣：先用相同條件寫成 `SELECT` 確認會影響哪些資料，確定無誤再改成 `UPDATE` 或 `DELETE`。
:::

## 查詢資料 SELECT

`SELECT` 是 SQL 中最常用、變化也最多的指令。

### 基本查詢

```sql
SELECT * FROM users;                  -- 所有欄位（* 代表全部）
SELECT name, age FROM users;          -- 指定欄位（實務上建議明確列出需要的欄位）
SELECT DISTINCT city FROM users;      -- 去除重複的值
SELECT name AS 姓名, age AS 年齡 FROM users;   -- AS 替欄位取別名
SELECT name, age + 1 AS next_age FROM users;   -- 可以直接做運算
```

### 條件篩選 WHERE

```sql
SELECT * FROM users WHERE city = 'Taipei';
SELECT * FROM users WHERE age >= 30;
SELECT * FROM users WHERE city = 'Taipei' AND age < 30;
SELECT * FROM users WHERE role = 'admin' OR age > 40;
SELECT * FROM users WHERE NOT city = 'Taipei';
```

常用的運算子：

| 運算子 | 說明 | 範例 |
| --- | --- | --- |
| `=`、`<>`（或 `!=`） | 等於、不等於 | `WHERE role <> 'admin'` |
| `>`、`>=`、`<`、`<=` | 比較大小 | `WHERE age >= 30` |
| `AND`、`OR`、`NOT` | 邏輯運算 | `WHERE a = 1 AND b = 2` |
| `BETWEEN … AND …` | 在範圍內（**包含**頭尾） | `WHERE age BETWEEN 20 AND 30` |
| `IN (…)` | 符合清單中任何一個 | `WHERE city IN ('Taipei', 'Taichung')` |
| `LIKE` | 模糊比對 | `WHERE name LIKE 'A%'` |
| `IS NULL`、`IS NOT NULL` | 判斷是否為空值 | `WHERE city IS NULL` |

#### LIKE 的萬用字元

```sql
SELECT * FROM users WHERE name LIKE 'A%';    -- A 開頭
SELECT * FROM users WHERE name LIKE '%n';    -- n 結尾
SELECT * FROM users WHERE name LIKE '%o%';   -- 包含 o
SELECT * FROM users WHERE name LIKE '_o_';   -- 三個字，中間是 o
```

`%` 代表「任意長度（含零個）的任意字元」，`_` 代表「剛好一個任意字元」。

::: warning NULL 不能用 = 比較
`NULL` 代表「未知、沒有值」，它**不等於任何東西，包括它自己**。所以 `WHERE city = NULL` 永遠查不到資料，必須寫成 `WHERE city IS NULL`。
:::

### 排序 ORDER BY

```sql
SELECT * FROM users ORDER BY age;                -- 由小到大（ASC，預設）
SELECT * FROM users ORDER BY age DESC;           -- 由大到小
SELECT * FROM users ORDER BY city ASC, age DESC; -- 先依 city，相同再依 age
```

### 限制筆數 LIMIT

```sql
SELECT * FROM users LIMIT 3;            -- 只取前 3 筆
SELECT * FROM users LIMIT 3 OFFSET 3;   -- 跳過 3 筆，再取 3 筆（第 2 頁，每頁 3 筆）
```

`LIMIT` 搭配 `OFFSET` 就是**分頁**的做法，第 N 頁的 `OFFSET` 是 `(N - 1) * 每頁筆數`。

::: info 其他資料庫的寫法
SQL Server 使用 `SELECT TOP 3 * FROM users`；Oracle 使用 `FETCH FIRST 3 ROWS ONLY`。
:::

## 聚合函式與分組

### 聚合函式

聚合函式把「多筆資料」計算成「一個值」：

| 函式 | 說明 | 範例 |
| --- | --- | --- |
| `COUNT()` | 筆數 | `SELECT COUNT(*) FROM users;` |
| `SUM()` | 總和 | `SELECT SUM(amount) FROM orders;` |
| `AVG()` | 平均 | `SELECT AVG(age) FROM users;` |
| `MAX()`、`MIN()` | 最大、最小值 | `SELECT MAX(age) FROM users;` |

```sql
SELECT COUNT(*)    AS 總人數,
       AVG(age)    AS 平均年齡,
       MAX(age)    AS 最大年齡
FROM users;
```

::: tip COUNT(*) 與 COUNT(欄位)
`COUNT(*)` 計算所有列；`COUNT(city)` 只計算 `city` **不是 NULL** 的列。
:::

### 分組 GROUP BY

`GROUP BY` 把資料依某個欄位分成幾組，再**對每一組**做聚合計算：

```sql
-- 每個城市有幾位使用者
SELECT city, COUNT(*) AS cnt
FROM users
GROUP BY city;

-- 每位使用者的訂單總金額
SELECT user_id, SUM(amount) AS total
FROM orders
GROUP BY user_id;
```

使用 `GROUP BY` 時，`SELECT` 中的欄位必須是「分組的欄位」或「聚合函式」。

### 分組後的篩選 HAVING

```sql
-- 只看訂單總金額超過 1000 的使用者
SELECT user_id, SUM(amount) AS total
FROM orders
WHERE status = 'paid'          -- 分組「之前」先篩掉未付款的訂單
GROUP BY user_id
HAVING SUM(amount) > 1000;     -- 分組「之後」再篩選整組的結果
```

| | `WHERE` | `HAVING` |
| --- | --- | --- |
| 作用時機 | 分組**之前**，篩選每一筆資料 | 分組**之後**，篩選每一組的結果 |
| 能用聚合函式嗎 | ❌ 不行 | ✅ 可以 |

## 多表查詢 JOIN

資料分散在不同表時，用 `JOIN` 透過「外鍵」把它們接起來。例如想知道「每筆訂單是誰下的」，就要把 `orders.user_id` 對上 `users.id`：

```sql
SELECT users.name, orders.amount, orders.status
FROM orders
INNER JOIN users ON orders.user_id = users.id;
```

資料表很多時，可以用**別名**讓語法簡短：

```sql
SELECT u.name, o.amount
FROM orders AS o
JOIN users  AS u ON o.user_id = u.id;
```

### JOIN 的種類

把 `FROM` 後面的表當作「左表」，`JOIN` 後面的表當作「右表」，種類差別在於**對不上的資料要不要保留**：

| 種類 | 結果 | 適合的問題 |
| --- | --- | --- |
| `INNER JOIN` | 只保留兩邊**都對得上**的資料 | 有下過訂單的使用者 |
| `LEFT JOIN` | **左表全部保留**，右邊對不上的欄位是 `NULL` | 所有使用者，包含沒下過單的 |
| `RIGHT JOIN` | **右表全部保留**，左邊對不上的欄位是 `NULL` | 與 LEFT 相反，較少用 |
| `FULL JOIN` | 兩邊全部保留 | MySQL 不支援，可用 `UNION` 合併 LEFT 與 RIGHT |

### 用範例資料看差別

```sql
-- INNER JOIN：Amy 沒有訂單，所以不會出現
SELECT u.name, o.amount
FROM users u
INNER JOIN orders o ON o.user_id = u.id;
```

| name | amount |
| --- | --- |
| Ren | 500 |
| Ren | 1200 |
| Tian | 300 |

```sql
-- LEFT JOIN：沒有訂單的 Joe、Amy 也會出現，amount 是 NULL
SELECT u.name, o.amount
FROM users u
LEFT JOIN orders o ON o.user_id = u.id;
```

| name | amount |
| --- | --- |
| Ren | 500 |
| Ren | 1200 |
| Tian | 300 |
| Joe | NULL |
| Amy | NULL |

::: tip 找出「沒有」訂單的使用者
`LEFT JOIN` 搭配 `IS NULL` 是很常用的技巧：

```sql
SELECT u.name
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;      -- 右邊對不上的就是沒有訂單
```
:::

### JOIN 後再分組

```sql
-- 每位使用者的訂單數與總金額（沒下過單的顯示 0）
SELECT u.name,
       COUNT(o.id)             AS 訂單數,
       COALESCE(SUM(o.amount), 0) AS 總金額
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id, u.name;
```

`COALESCE(值, 預設)` 會回傳第一個不是 `NULL` 的值，常用來把 `NULL` 換成預設值。

## 子查詢

**子查詢（Subquery）** 是寫在另一個查詢裡面的 `SELECT`，括號包起來，先執行子查詢再把結果交給外層使用。

```sql
-- 年齡高於平均年齡的使用者
SELECT name, age
FROM users
WHERE age > (SELECT AVG(age) FROM users);

-- 有下過「已付款」訂單的使用者
SELECT name
FROM users
WHERE id IN (SELECT user_id FROM orders WHERE status = 'paid');
```

很多子查詢都能用 `JOIN` 改寫，一般來說 `JOIN` 的效能與可讀性更好；但「與整體比較」（如上面的平均值）用子查詢最直覺。

## 其他實用語法

### 條件運算 CASE WHEN

類似程式語言的 `if...else`：

```sql
SELECT name, age,
       CASE
           WHEN age < 25 THEN '青年'
           WHEN age < 40 THEN '壯年'
           ELSE '中年'
       END AS 年齡層
FROM users;
```

### 合併結果 UNION

把兩個查詢的結果上下接在一起（欄位數量與型別必須一致）：

```sql
SELECT name FROM users WHERE city = 'Taipei'
UNION
SELECT name FROM users WHERE role = 'admin';   -- UNION 會去除重複；UNION ALL 則保留全部
```

### 常用內建函式

| 類型 | 函式 | 說明 |
| --- | --- | --- |
| 字串 | `CONCAT(a, b)` | 串接字串 |
| | `UPPER(s)`、`LOWER(s)` | 轉大寫、小寫 |
| | `LENGTH(s)`、`TRIM(s)` | 長度、去除前後空白 |
| | `SUBSTRING(s, 起點, 長度)` | 取子字串 |
| 數字 | `ROUND(n, 位數)` | 四捨五入 |
| 日期 | `NOW()`、`CURDATE()` | 現在時間、今天日期 |
| | `DATE_FORMAT(d, '%Y-%m-%d')` | 日期格式化 |
| 空值 | `COALESCE(a, b)`、`IFNULL(a, b)` | 把 NULL 換成預設值 |

## 索引、交易與安全

### 索引 Index

資料表很大時，沒有索引的查詢要**逐列掃描**整張表。索引就像書本的目錄，讓資料庫能直接定位。

```sql
CREATE INDEX idx_users_city ON users (city);   -- 替 city 建立索引
DROP INDEX idx_users_city ON users;            -- 刪除索引
```

- 適合建索引的欄位：常出現在 `WHERE`、`JOIN`、`ORDER BY` 的欄位。
- 主鍵與 `UNIQUE` 欄位會自動建立索引。
- 索引不是越多越好：它會佔空間，並且讓新增、修改、刪除變慢。

### 交易 Transaction

交易把「一連串的操作」視為一個整體：**要嘛全部成功，要嘛全部取消**。典型例子是轉帳，A 扣款與 B 入帳必須同時成功：

```sql
START TRANSACTION;    -- 開始交易（也可以寫 BEGIN）

UPDATE accounts SET balance = balance - 1000 WHERE id = 1;   -- A 扣款
UPDATE accounts SET balance = balance + 1000 WHERE id = 2;   -- B 入帳

COMMIT;               -- 全部成功，正式寫入
-- ROLLBACK;          -- 中途出錯，則改用 ROLLBACK 全部取消
```

交易具備 **ACID** 四個特性：

| 特性 | 說明 |
| --- | --- |
| 原子性（Atomicity） | 全部成功或全部失敗，不會做到一半 |
| 一致性（Consistency） | 交易前後，資料都符合規則（約束） |
| 隔離性（Isolation） | 同時執行的交易互不干擾 |
| 持久性（Durability） | 一旦 COMMIT，資料就不會因當機而遺失 |

### SQL Injection：不要拼接 SQL 字串

::: danger 永遠不要把使用者輸入直接拼進 SQL
假設後端這樣寫：

```js
const sql = "SELECT * FROM users WHERE name = '" + inputName + "'"
```

如果使用者輸入 `' OR '1'='1`，SQL 就變成 `WHERE name = '' OR '1'='1'`，條件永遠成立，整張表都被查出來；更惡意的輸入甚至可以刪除資料。這就是 **SQL Injection**，是最常見的資安漏洞之一。

**正確做法是使用「參數化查詢（Prepared Statement）」**，讓資料庫把輸入當成「資料」而不是「指令」：

```js
// Node.js（mysql2）
const [rows] = await db.execute('SELECT * FROM users WHERE name = ?', [inputName])
```
:::

## SQL 的執行順序

寫的順序與實際執行的順序**不一樣**，理解這點能解釋很多「為什麼這樣寫會錯」：

```txt
寫的順序                  執行的順序
SELECT   ...              1. FROM / JOIN    先決定要從哪些表取資料
FROM     ...              2. WHERE          篩選每一筆
WHERE    ...              3. GROUP BY       分組
GROUP BY ...              4. HAVING         篩選每一組
HAVING   ...              5. SELECT         決定要顯示的欄位（別名在此產生）
ORDER BY ...              6. ORDER BY       排序
LIMIT    ...              7. LIMIT          限制筆數
```

例如 `WHERE` 裡**不能使用** `SELECT` 定義的別名（因為 `SELECT` 還沒執行），而 `ORDER BY` 可以（因為它在 `SELECT` 之後）。

## 指令速查表

| 分類 | 語法 | 說明 |
| --- | --- | --- |
| 資料庫 | `CREATE DATABASE 名稱;` | 建立資料庫 |
| | `USE 名稱;` | 切換資料庫 |
| 資料表 | `CREATE TABLE 名稱 (欄位 型別 約束, …);` | 建立資料表 |
| | `ALTER TABLE 名稱 ADD COLUMN …;` | 修改資料表結構 |
| | `DROP TABLE 名稱;` | 刪除資料表 |
| 資料 | `INSERT INTO 表 (欄位) VALUES (值);` | 新增 |
| | `UPDATE 表 SET 欄位 = 值 WHERE …;` | 修改 |
| | `DELETE FROM 表 WHERE …;` | 刪除 |
| 查詢 | `SELECT 欄位 FROM 表 WHERE …;` | 基本查詢 |
| | `ORDER BY 欄位 DESC` | 排序 |
| | `LIMIT n OFFSET m` | 限制筆數、分頁 |
| | `GROUP BY 欄位 HAVING 條件` | 分組與組後篩選 |
| 多表 | `INNER JOIN 表 ON 條件` | 交集 |
| | `LEFT JOIN 表 ON 條件` | 保留左表全部 |
| 進階 | `CREATE INDEX 名稱 ON 表 (欄位);` | 建立索引 |
| | `START TRANSACTION; … COMMIT;` | 交易 |
