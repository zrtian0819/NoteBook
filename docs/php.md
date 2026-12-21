# PHP🚧

[以下僅記錄重要知識點，其餘請查閱php文檔→](https://php.golaravel.com/langref.html)

## 介紹

PHP（Hypertext Preprocessor）是一種廣泛使用的開源腳本語言，特別適合於網頁開發並可以嵌入到 HTML 中。PHP 於 1994 年由 Rasmus Lerdorf 創建，最初作為一套簡單的 CGI 腳本，用於跟蹤他個人首頁的訪問者。隨著時間的推移，PHP 逐漸發展成為一個強大的服務器端腳本語言，並成為動態網站開發的首選工具之一。

==嵌入式設計==

PHP 可以直接嵌入到 HTML 中，使得開發人員能夠輕鬆地生成動態內容。

==跨平台==

PHP 能夠運行在多種操作系統上，包括 Windows、Linux、macOS 等。

==廣泛的資料庫支持==

PHP 支持多種資料庫系統，如 MySQL、PostgreSQL、SQLite、Oracle 等。

==豐富的函數庫==

PHP 提供了大量內建函數和擴展，能夠方便地處理文件、數據庫、圖像、會話等各種任務。

### 基本語法

```php
<?php
echo 'Hello, World!<br>';
echo '現在的日期和時間是：' . date('Y-m-d H:i:s') . '<br>';
?>
```

代碼塊以 \<?php 開頭，以 ?> 結尾。變量以 $ 符號開頭，並且不需要明確的聲明類型，類型是動態決定的。使用分號 ; 來結束每一條語句。

## XAMPP

[XAMPP 下載頁面](https://www.apachefriends.org/zh_tw/download.html)

XAMPP 是一個開源的跨平台網頁伺服器解決方案，主要用於在本地環境中測試和開發網站。XAMPP 的主要目的是提供一個易於安裝和配置的本地伺服器環境，使得開發人員能夠在不需要連接到遠端伺服器的情況下，進行網站和應用程式的測試和開發。它包含了多個組件，主要功能包括：

**1\. Apache: 一個開放源碼的網頁伺服器，用來提供和管理網頁內容。**

**2\. MySQL/MariaDB: 資料庫管理系統，用於儲存和管理資料。MariaDB 是 MySQL 的一個分支，通常是 XAMPP 的預設資料庫系統。**

**3\. PHP: 一種伺服器端腳本語言，用於生成動態網頁內容。**

**4\. Perl: 另一種腳本語言，通常用於網頁開發和系統管理。**

**5\. phpMyAdmin: 一個用於管理 MySQL/MariaDB 資料庫的網頁介面工具，可以方便地進行資料庫的建立、管理和查詢。**

## 代碼引入

### include

include 語句用來引入和執行指定的檔案。如果檔案不存在或發生錯誤，include 會發出警告（警告並不會終止程式的執行）。

### require

require 語句與 include 類似，但在檔案無法找到或發生錯誤時，require 會發出致命錯誤並終止程式的執行。

### include_once

include_once 會檢查指定的檔案是否已經被引入過，如果已經引入過則不會再次引入。這有助於避免重複包含同一個檔案。

### require_once

require_once 與 include_once 類似，會檢查檔案是否已經被引入過，但當檔案不存在或發生錯誤時，require_once 會發出致命錯誤並終止程式的執行。

以下有一些引入的範例:

### 建立資料連線

```php
<?php
// 連動資料庫

$servername = 'localhost'; // 資料庫伺服器地址，這裡使用的是本地伺服器
$username = 'admin';       // 資料庫用戶名
$password = '12345';       // 資料庫密碼
$dbname = 'my_test_db';    // 要連接的資料庫名稱

// 建立資料庫連線 Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// 檢查連線
if ($conn->connect_error) {
    die('連線失敗: ' . $conn->connect_error); // 如果連線失敗，輸出錯誤訊息並終止程式
} else {
    // echo '連線成功'; // 這行被註解掉了，如果取消註解，將會顯示「連線成功」
}
?>
```

以上程式碼主要目的是驗證和建立與 MySQL 資料庫的連線，如果連線失敗則會顯示錯誤信息。為了讓各項開發的頁面皆能夠連線並操作資料庫，此程式碼會獨立為一個php檔讓其它頁面透過 require_once('\[此檔案路徑.php\]'); 去引入，即可在其它頁面操作資料庫，不須要每次連線資料庫都重打一次這串程式碼。以下的範例皆會把此段檔案名稱視為「db_connect.php」。

### 引入外來的程式碼

```php
<head>
    <title>Product-list</title>
    <!-- Required meta tags -->
    <meta charset='utf-8' />
    <meta
        name='viewport'
        content='width=device-width, initial-scale=1, shrink-to-fit=no'
    />

    <!--引入外來檔案的語法避免重複撰寫-->
    <?php include('../css.php');?>
</head>
```

## 變數函式

可以利用組合字串的方式將函式名組合出來，並利用組合出來的字串執行函式，如以下範例。

```php
<h2>變數函式</h2>
<?php 

function myFunc_1(){
    echo 'in function 1<br>';
}

function myFunc_2(){
    echo 'in function 2<br>';
}

$template = 'myFunc_';
$func_array = [1,2];

//function 可以透過將函式名稱字串組合來執行。
foreach($func_array as $func){
    $calling = $template.$func;
    $calling();
}
```

## 資料表的操作

### CREATE TABLE | 建立資料表

```php
<?php

//連動重複的程式碼為了登入資料庫
require_once('../db_connect.php');

//建立資料表的字串
$sql ='CREATE TABLE users (
id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(30) NOT NULL,
phone VARCHAR(30),
email VARCHAR(30)
)';


//建立資料表並判定成功與否
if ($conn->query($sql) === TRUE) {
    echo '資料表 users 建立完成';
} else {
    echo '建立資料表錯誤: ' . $conn->error;
}

//關閉資料庫連結
$conn->close();
```

以上程式碼將SQL語法嵌入在$sql變數中(以下範例皆不贅述)，並利用$conn->$sql去執行SQL語法，若執行成功則會回傳TRUE好讓程式能依照建立成功或者失敗回饋訊息給開發者

### DROP TABLE | 刪除資料表

```php
$sql= 'DROP TABLE users;';
```

以上程式碼會刪除叫做users的資料表。此程式碼會移除所有欄位的資料務必小心使用。

### ALTER TABLE ... ADD COLUMN | 新增欄位

ALTER TABLE ... ADD COLUMN 用於新增欄位並設定格式。

```php
$sql = 'ALTER TABLE users ADD COLUMN age INT(3)';
```

以上方程式碼為例，ALTER TABLE ... ADD 會新增一個名為age的欄位，其為整數(INT)型別，且只能容納3個字元。

### ALTER TABLE ... CHANGE COLUMN | 改變欄位

ALTER TABLE ... CHANGE COLUMN 用於修改現有資料表的結構之用。

```php
$sql = 'ALTER TABLE users CHANGE COLUMN userName name VARCHAR(30);';
```

以上方程式碼為例，CHANGE COLUMN 是用來修改資料表中的欄位名稱及其資料型別的子句。它告訴 SQL 引擎要變更的欄位名稱和資料型別。並將原為「userName」的欄位名稱改為「name」，並設定資料為一種最多可以儲存30個字元的VARCHAR(長字串)。

### ALTER TABLE ... DROP | 刪除欄位

ALTER TABLE ... DROP 用於刪除欄位之用。

```php
$sql = 'ALTER TABLE users DROP COLUMN age;';
```

以上方程式碼為例，會刪除叫做age的欄位。

### INSERT INTO | 插入資料

```php
$sql = 'INSERT INTO users (name, phone, email)
VALUES ('John', '0900000222', 'John@example.com');';
```

以上方程式碼為例，INSERT INTO 用來告訴 SQL 引擎，需要插入的資料欄位及對應的資料內容，切記欄位名稱及內容之順序位置必須對應不可錯位。

**插入很多筆資料**

```php
$now = date('Y-m-d H:i:s');

$sql = 'INSERT INTO users (name, phone, email, created_at)
VALUES ('May', '0900000000', 'may@example.com', '$now');';

$sql .= 'INSERT INTO users (name, phone, email, created_at)
VALUES ('Sue', '0900000000', 'sue@example.com', '$now');';

$sql .= 'INSERT INTO users (name, phone, email, created_at)
VALUES ('Lucy', '0900000000', 'lucy@example.com', '$now')';
```

如果要插入很多筆資料，則可以利用以上組合字串的方法，先將SQL語法組合完成後再一次執行。

### UPDATE ... WHERE | 條件更新資料

```php
$sql = 'UPDATE users SET phone='0987654321', email='zrt3311@gmail.com' WHERE id=3';
```

以上程式碼會將users資料表內id為3的資料的欄位資訊改掉。如果不用WHERE指令，則整個資料表都會被phone和email都會被改掉，非常危險。

### DELETE FROM ... WHERE | 條件刪除資料

```php
$sql = 'DELETE FROM users WHERE id = '13'';
```

以上程式碼會將users資料表內id為13的資料整列刪除。如果不下WHERE指令則整個資料表內的資料皆會被刪除，但資料表還會留著。但還是要謹慎使用。

## 資料的選取

### SELECT \* FROM ... | 選取所有資料

```php
//選取users資料表中的所有欄位
$sql = 'SELECT * FROM users';

//執行SQL語法並將結果用$result變數將物件接住
$result = $conn->query($sql);

//利用num_rows屬性將資料筆數傳給$userCount
$userCount = $result->num_rows;

//將變數字樣呈現在頁面
echo '<div> 共 $userCount 個使用者 </div>';
```

### WHERE | 篩選

WHERE子句用於過濾記錄。它允許您指定條件來選擇符合特定標準的記錄。通常放在FROM子句之後，格式為：WHERE 條件。合適的WHERE子句可以提高查詢效率，特別是與索引結合使用時。WHERE子句中還可以包含子查詢，進行更複雜的條件篩選。

```sql
SELECT * FROM customers WHERE age > 18;
SELECT * FROM products WHERE price BETWEEN 10 AND 20;
SELECT * FROM employees WHERE name LIKE 'J%';
SELECT * FROM customers WHERE phone IS NULL;    //查詢沒有電話的顧客資料
```

### LIKE | 模糊搜尋

==搜尋方法==

```php
$sql = 'SELECT * FROM users WHERE account LIKE '%ja%'';
```

以上語法能從users資料表中選取欄位account中含有「ja」字串的所有資料列。其中必須要用「%」來代表零個或多個任意字符，以達到模糊搜尋的效果。底線「\_」則代表任意字符例如「\_b%」則代表搜尋第二個字符為b的資料。

```sql
SELECT * FROM 表格名 WHERE 欄位名 LIKE '%100\%%' ESCAPE '\';
```

順帶一提，如果我們要搜尋的字符中有「%」，則我們須要使用ESCAPE方法，如以上範例，會匹配所有包含「100%」的字串。

### LIMIT | 取出指定的資料量

==分頁方法==

LIMIT 子句用於限制查詢結果返回的行數。這對於控制查詢結果的數量、實現分頁功能非常有用。

```php
$sql = 'SELECT * FROM users WHERE valid=1 LIMIT 20';
```

以上語法能篩選出users資料表內valid=1的資料中的其中20筆資料。這是給予LIMIT一個參數的情況。

```php
$sql = 'SELECT * FROM users WHERE valid=1 LIMIT 15 , 20';
```

如果給予兩個參數，第一個參數代表跳過幾筆資料開始查詢，第二個參數則代表從符合條件的資料中抓出的資料筆數，以上述語法為例，此條件會從第16筆開始查詢，並篩選出users資料表內 valid=1 的資料中的其中20筆資料。

```php
<?php 

$per_page = 4;  //代表每頁筆數
$page = 1;    //代表當前頁碼
$start_item = ($page-1)*$per_page;  //算出每個分頁第一筆資料的索引

require_once('../db_connect.php');   //資料連線


$sql = 'SELECT * FROM users WHERE valid=1 LIMIT $start_item, $per_page';

$result = $conn->query($sql);
$rows= $result->fetch_all(MYSQLI_ASSOC);

var_dump($rows);

$conn->close();
```

以上方範例為例，我們可以利用表單方式讓使用者傳入$perpage及$page變數來分別代表每頁顯示的筆數及當前頁碼，如此一來就可以實現分頁。

::: tip
頁碼效果還未寫入...
:::









### ORDER BY | 排序方式

ORDER BY 子句用來對查詢結果進行排序。可以按一個或多個欄位排序，並且可以選擇升序（ASC）或降序（DESC）。一般預設情況下皆為升序排序。

**升序排序**

```sql
SELECT * FROM 表格名 ORDER BY 欄位名;
```

**降序排序**

```sql
SELECT * FROM 表格名 ORDER BY 欄位名 DESC;
```

**按多個欄位排序**

```sql
SELECT * FROM 表格名 ORDER BY 欄位1 ASC, 欄位2 DESC;
```

## 軟刪除(soft delete)

是一種在資料庫管理中處理刪除操作的技術，與傳統的硬刪除（Hard Delete） 相對。軟刪除的主要目的是避免物理刪除資料，而是將資料標記為已刪除，這樣可以在需要時恢復或查詢這些資料。這種方法對於需要保留歷史數據、審計或恢復功能的系統特別有用。

```php
$sql = 'UPDATE users SET valid = 0 WHERE id = '9'';
```

以上述方法為例，假設我們已經先給予users資料表一個valid欄位，來代表此資料的有效性，並預設每一欄位都是valid=1，以上語法為例可以把id為9的資料valid改為0，代表標記刪除，如果我們在介面上僅限撈取valid=1的資料，就能實現好像已經刪除的效果。優點是能讓管理員恢復數據、審視紀錄、防止意外刪除，缺點是數據會膨脹、增加查詢複雜性、需要額外維護。

## 網頁資料儲存

常見的網頁儲存機制有三種，分別是cookie和session storage和local storage，他們有一些重要的區別，然而php無法直接操作local storage故在此筆記。

### cookie

cookie 是一種在 Web 瀏覽器中存儲用戶數據的技術。它們由伺服器發送到用戶的瀏覽器並存儲在客戶端，之後每次發送請求時，這些 cookie 都會隨著請求一起發送回伺服器。cookie 用於許多用途，如用戶身份驗證、跟蹤會話、保存用戶設置等。

==存到伺服器== ==安全性低== ==可設定期效== ==容量小==



```php
setcookie('cookie名', 'cookie值', 過期時間(秒), cookie路徑);


//設定一個名為 'user' 的 cookie，值為 'John Doe'，有效期為 1 小時，並且整個網站路徑都能訪問。
setcookie('user', 'John Doe', time() + 3600, '/');

//取得cookie
echo $_COOKIE['user'];
```

### session storage

sessionStorage 是 Web 存儲 API 的一部分，專門用於在單次瀏覽器會話中存儲數據。它與 localStorage 類似，但具有一些獨特的特點和用途。

==存於客戶端== ==安全性高== ==期效短== ==容量大==

Session Storage有一些特點，其只能由客戶端JavaScript設置、數據不會發送到服務器、容量限制通常更大,約5MB、數據只在當前瀏覽器會話期間有效,關閉標籤頁後自動清除、常用於存儲暫時性的數據,如表單內容。

在 PHP 中，session 是一種用來在不同的頁面請求之間儲存用戶數據的方式。這裡是如何操作 PHP 的 session：

```php
//使用前必須先啟動
session_start();

/*
利用全局變量$_SESSION儲存資料
其中key和value是自訂義的
*/
$_SESSION['key'] = 'value';

//讀取值的方法
$value = $_SESSION['key'];

//刪除特定session的方法
unset($_SESSION['key']);

//清空所有session的方法
session_unset();

//完全銷毀session的方法
session_destroy();
```

## 暫停/終止程式

### 終止程式

PHP 中的 exit() 和 die() 實際上是同一個函數的兩個別名，它們的功能完全相同。這兩個函數用於立即終止當前腳本的執行。選擇使用哪一個主要是個人偏好問題。一些開發者認為在錯誤處理時使用 die() 更形象，而在正常的腳本終止時使用 exit() 更合適。

```php
if (!file_exists('important_file.php')) {
    die('重要文件不存在，腳本無法繼續執行');
}

// 或者

if ($error_condition) {
    exit('發生錯誤：{$error_message}');
}
```

### 暫停程式

php中使用sleep()並傳入秒數，可以暫停程式的執行，以下方範例，此迴圈每跑一次會暫停一秒鐘直到跑完，頁面才會被更新。

```php
for($i=0 ; $i<5 ; $i++){
    echo date('H:i:s').'<br>';
    sleep(1);   //暫停一秒鐘(同步函式:所以會等跑完才更新結果)
}
```

## 時間函式

### date()

利用date()函式並傳入格式我們可以取得當前時間，若在輸出date之前先利用ini_set()更改時區，則可以印出當前該時區的時間如以下範例。

```php
<h2>Current location Time</h2>
<?php
//在頁面上印出指定格式的現在時間
echo date('H:i:s');
?>

<h2>Tokyo</h2>
<?php
//將時區改為東京(僅限此程式)
ini_set('date.timezone','Asia/Tokyo');
echo date('H:i:s');
?>

<h2>London</h2>
<?php
//將時區改為倫敦(僅限此程式)
ini_set('date.timezone','Europe/London');
echo date('H:i:s');
?>
```




















