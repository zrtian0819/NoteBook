# JavaScript🧩

## 介紹

JavaScript（簡稱 JS）是一種跨平台、面向對象的腳本語言，它在 Web 頁面中實現互動功能，例如動畫、可點擊的按鈕、菜單等，是 Web 開發人員必須學習的三門語言之一，它控制網頁的行為，並與 HTML 和 CSS 一起工作。此外，它還有高級的服務端版本，例如 「Node.js」，可以在 Web 上添加更多功能，不僅僅是下載文件，還包括多台電腦之間的協同合作。以下式一些特點:

- 輕量級：JavaScript 是一種輕量級的編程語言。
- 可插入 HTML 頁面：我們可以將 JavaScript 插入到 HTML 頁面中，並由所有現代瀏覽器執行。
- 動態、弱型別、基於原型的物件導向程式語言：JavaScript 具有這些特性，使其適合用於 Web 開發。

## 宣告變數與常數

### var



==全域變數== ==可重複宣告== ==Hoisting==

宣告的變數具有函數作用域(function scope)，也就是說，變數在函數內部是局部的，在函數外部是全局的。同一作用域內可以重複宣告同名變數。宣告的變數會被提升到作用域的頂部，但變數初始化不會提升。

```js
function example() {
    console.log(x); // undefined
    var x = 5;
    console.log(x); // 5
}
example();
```

### let



==區塊變數== ==不可重複宣告== ==Hoisting==

宣告的變數具有塊作用域（block scope），也就是說，變數在其宣告的代碼塊內是局部的。同一作用域內不能重複宣告同名變數。宣告的變數也會提升，但在變數宣告前使用會導致引用錯誤（ReferenceError）。

```js
function example() {
    console.log(x); // ReferenceError: x is not defined
    let x = 5;
    console.log(x); // 5
}
example();
```

### const



==區塊常數== ==不可重複宣告== ==不可重新賦值== ==Hoisting==

宣告的變數也具有塊作用域（block scope），類似於 let，同一作用域內不能重複宣告同名變數。宣告的變數必須在宣告時賦值，且之後不能重新賦值。宣告的變數也會提升，但在變數宣告前使用會導致引用錯誤（ReferenceError）。

```js
const myConst; // 這行會報錯，因為沒有初始化
const myConst = 10; // 正確的宣告方式


const myConst2 = 10;
myConst2 = 20; // 這行會報錯，因為不能重新賦值

if (true) {
    const myConst3 = 10;
    console.log(myConst3); // 10
}
console.log(myConst3); // 這行會報錯，因為 myConst3 在這裡是未定義的
```

## 資料型別

### 型別判斷 typeof()

typeof 是 JavaScript 中的運算符，用於檢查變數或表達式的數據類型。它返回一個字符串，表示操作數的數據類型。

```js
let a =10;
console.log(a,typeof(a));    //number

let b =false;
console.log(b,typeof(b));    //boolean

let c ='Hello';
console.log(c,typeof(c));    //string

let d =[];
console.log(d,typeof(d));    //object

let e ={};
console.log(e,typeof(e));    //object
```

### 轉換字串 toString()

用於將數據轉換為字符串。

```js
//轉換數字
let num = 123;
let str = num.toString();
console.log(str); // '123'

//轉換布林值
let bool = true;
let str = bool.toString();
console.log(str); // 'true'

//轉換物件
let obj = { key: 'value' };
let str = obj.toString();
console.log(str); // '[object Object]'
```

### 轉換數值 Number()

用於將一個值轉換為數字類型。它可以處理各種類型的輸入，如字符串、布林值和其他數字類型。

```js
//轉換字串
let str = '123';
let num = Number(str); // 123

//可以處理小數點
let str = '123.45';
let num = Number(str); // 123.45

//布林值會被轉成0或1
let boolTrue = true;
let boolFalse = false;
let numTrue = Number(boolTrue); // 1
let numFalse = Number(boolFalse); // 0

//處理非數字的數
let str = 'abc';
let num = Number(str); // NaN (Not-a-Number)

//其它
let nullValue = null;
let num = Number(nullValue); // 0

let undefinedValue;
let num = Number(undefinedValue); // NaN
```

### 與parseInt()和parseFloat的區別

**parseInt()**

會解析字符串並返回整數，而 Number() 則會嘗試轉換整個字符串。

**parseFloat()**

會解析字符串並返回浮點數，而 Number() 會嘗試轉換整個字符串。

```js
let str = '123abc';
let numParseInt = parseInt(str); // 123
let numParseFloat = parseFloat(str); // 123
let numNumber = Number(str); // NaN
```

## 運算符 Operator

運算符 (Operators) 用於執行數值運算、字符串運算、比較和邏輯運算。

### 算數運算符

```js
//加法
let sum = 5 + 3; // 8
let concatenated = 'Hello' + ' ' + 'World'; // 'Hello World'

//減法
let difference = 5 - 3; // 2

//乘法
let product = 5 * 3; // 15

//除法
let quotient = 6 / 3; // 2

//取餘數
let remainder = 5 % 2; // 1

//求指數
let power = 2 ** 3; // 8
let power2 = Math.pow(2,3) // 8，此方法同上
```

### 賦值運算符

賦值 (=)：將右側的值賦給左側的變量。

```js
//將10賦予給x
let x = 10;


let x = 10;
x += 5;  // x = x + 5的意思,x = 15
```

減法賦值 (-=)、乘法賦值 (\*=)、除法賦值 (/=)、取餘賦值 (%=)、指數賦值 (\*\*=) 類似。

### 比較運算符

通常回傳布林值。

```js
//(==)檢查是否相等
let isEqual = (5 == '5'); // true

//(===)檢查是否相等以外還檢查型別是否相同
let isStrictEqual = (5 === '5'); // false

//(!=)值不相等與
let isNotEqual = (5 != '5'); // false

//(!==)值或型別完全不相等
let isStrictNotEqual = (5 !== '5'); // true
```

大於 (>)、小於 (\<)、大於或等於 (>=)、小於或等於 (\<=)：進行數值比較。

### 邏輯運算符

```js
//And 兩個都是
let andResult = (true && false); // false

//OR 其中一個是
let orResult = (true || false); // true

//NOT 反轉布林
let notResult = (!true); // false
```

### 三元運算符 Ternary Operator

又稱作條件運算符

```js
//條件 ? 條件成立回傳 : 條件不成立回傳 

//範例
let age = 18;
let canVote = (age >= 18) ? 'Yes, you can vote.' : 'No, you cannot vote.';
console.log(canVote); // 输出: Yes, you can vote.
```

### 擴展運算符 Spread Operator

擴展運算符（spread operator）是三個點 (...) 的語法形式，用來展開可迭代物件（如陣列或字串）或對象。擴展運算符的用途非常多樣化，以下是常見的場景。

```js
//用於陣列合併
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = [...arr1, ...arr2];
console.log(combined); // 輸出: [1, 2, 3, 4, 5, 6]

//用於複製陣列
let arr = [1, 2, 3];
let copy = [...arr];  //淺拷貝
console.log(copy); // 輸出: [1, 2, 3]

//用於添加陣列元素
let arr = [2, 3];
let newArr = [1, ...arr, 4];
console.log(newArr); // 輸出: [1, 2, 3, 4]

//用於將陣列拆給函數的參數用
function sum(x, y, z) {
  return x + y + z;
}

let numbers = [1, 2, 3];
console.log(sum(...numbers)); // 輸出: 6

//用於字串轉陣列
let str = 'hello';
let chars = [...str];
console.log(chars); // 輸出: ['h', 'e', 'l', 'l', 'o']

//用於擴展物件
let obj1 = { a: 1, b: 2 };
let obj2 = { c: 3, ...obj1 };
console.log(obj2); //輸出: { c: 3, a: 1, b: 2 }

//用於解構賦值
let [first, ...rest] = [1, 2, 3, 4];
console.log(first); // 輸出: 1
console.log(rest);  // 輸出: [2, 3, 4]

//用於合併物件
let obj1 = { a: 1 };
let obj2 = { b: 2 };
let merged = { ...obj1, ...obj2 };
console.log(merged); // 輸出: { a: 1, b: 2 }

//用於陣列插入
let arr1 = [1, 2, 5, 6];
let arr2 = [3, 4];
arr1.splice(2, 0, ...arr2);
console.log(arr1); // 輸出: [1, 2, 3, 4, 5, 6]

//用於取得物件屬性
let obj = { a: 1, b: 2, c: 3 };
let { a, ...rest } = obj;
console.log(a);    // 輸出: 1
console.log(rest); // 輸出: { b: 2, c: 3 }
```

## 條件判斷 if & switch

### if

if 語句根據條件的布爾值來決定是否執行代碼塊。

**語法**

```js
if (條件) {
    // 當條件為真時執行的代碼
} else if (其他條件) {
    // 當其他條件為真時執行的代碼
} else {
    // 當上述條件都不為真時執行的代碼
}
```

**範例**

```js
let x = 10;

if (x > 10) {
  console.log('x is greater than 10');
} else if (x === 10) {
  console.log('x is 10');
} else {
  console.log('x is less than 10');
}
```

### switch

switch 語句根據表達式的值來執行對應的代碼塊。

**語法**

```js
switch (表達式) {
    case 值1:
        // 當表達式的值等於 值1 時執行的代碼
        break;
    case 值2:
        // 當表達式的值等於 值2 時執行的代碼
        break;
    // 其他 case
    default:
        // 當表達式的值不匹配任何 case 時執行的代碼
}
```

**範例**

```js
let fruit = 'apple';

switch (fruit) {

  case 'apple':
    console.log('It's an apple');
    break;  //如果此處忘記break則會導致此區塊不中斷，讓下面的banana會一起輸出

  case 'banana':
    console.log('It's a banana');
    break;

  default:
    //類似if判斷式的else
    console.log('Unknown fruit');

}
```

## 迴圈 loop

在 JavaScript 中，迴圈（loop）是用來重複執行一段程式碼的結構。不同的迴圈可以用來遍歷陣列、物件或執行重複的計算。

### for

for 迴圈是最常用的迴圈之一，用於在知道迴圈執行次數的情況下進行迭代。

```js
// 基本語法
for (initialization; condition; increment) {
    // 迴圈內的程式碼
}

//initialization：初始化變數。
//condition：每次迭代前檢查的條件。
//increment：每次迭代後的增量（或減量）。

// 範例
for (let i = 0; i < 5; i++) {
    console.log(i); // 輸出: 0 1 2 3 4
}
```

### for...in

for...in 迴圈用於遍歷物件的可列舉屬性。

```js
// 基本語法
for (let key in object) {
    // 迴圈內的程式碼
}

//key：物件的每個屬性名稱。
//object：要遍歷的物件。

// 範例
let person = { name: 'Alice', age: 25 };
for (let key in person) {
    console.log(key + ': ' + person[key]);
}
// 輸出:
// name: Alice
// age: 25
```

### for...of

for...of 迴圈用於遍歷可迭代物件（如陣列、字串、Map、Set 等）的值。

```js
// 基本語法
for (let value of iterable) {
    // 迴圈內的程式碼
}

//value：可迭代物件中的每個值。
//iterable：要遍歷的可迭代物件。

// 範例
let numbers = [1, 2, 3, 4, 5];
for (let number of numbers) {
    console.log(number); // 輸出: 1 2 3 4 5
}
```

### while

while 迴圈在條件為 true 時執行迴圈內的程式碼。當條件為 false 時，迴圈停止。

```js
// 基本語法
while (condition) {
    // 迴圈內的程式碼
}

//condition：每次迭代前檢查的條件。如果條件為 true，則執行迴圈內容。

// 範例
let i = 0;
while (i < 5) {
    console.log(i); // 輸出: 0 1 2 3 4
    i++;
}
```

### do...while

do...while 迴圈至少執行一次，然後再檢查條件。

```js
// 基本語法
do {
    // 迴圈內的程式碼
} while (condition);

//condition：每次迭代後檢查的條件。如果條件為 true，則繼續執行迴圈內容。

// 範例
let i = 0;
do {
    console.log(i); // 輸出: 0 1 2 3 4
    i++;
} while (i < 5);
```

## 函式 function

在 JavaScript 中，函數 (function) 是一段可以被多次調用的程式碼。

```js
function callName(name='Jack', name2='Sue'){      // name可以設定預設值 沒有設定則會出現undefined
            console.log(`Hello, ${name}, I'm ${name2}`);
}

callName()  //呼叫函數的方法
callName('Joe','Steven')
callName('May')
```

使用return能將函式內的資料往外丟。

==return==

```js
function callName(name){
    let welcome= `Hello, ${name}.`;
return welcome;     //return可以將函式內的資料丟出函式
}

let str1 = callName('Joe')
console.log(str1);  //'Hello, Joe'
```

另外一種的函式宣告方式:

==default value==

```js
//另外一種的宣告方式
let callName = function( name1='Jack' , name2='May' ){
    //可以利用上方括號內方法設定預設值，若沒有傳值進來則函數會用預設值替代。

    console.log(`Hello, ${name1}, I'm ${name2}.`);
}

callName();
callName('Tom','Sam');
```

### IIFE

IIFE（Immediately Invoked Function Expression，即時執行函數表達式）是一種 JavaScript 函數，這種函數在定義後立即執行。IIFE 通常用來創建一個新的作用域，避免變量污染全局空間。

**語法**

```js
(function() {
    // 函數主體
})();
// 或者
(function() {
    // 函數主體
}());
```

**範例**

```js
//立即執行function的方法
let hello = function(name){
    console.log(`Hello, ${name}.`);
}('Jack');

//可直接不定義名稱
(function(){
    console.log('IIFE');
})();
```

**創建獨立作用域，可避免變量汙染全局的命名空間**

```js
let result = (function() {
    let privateVariable = 'I am private';
    return privateVariable;
})();

console.log(result); // 輸出: I am private
```

### bind()

bind 是 JavaScript 中 Function 對象的一個方法，用於創建一個新的函數，當這個新函數被調用時，其 this 關鍵字會被設置為指定的值，並且可以在創建時為新函數預先設定一部分參數。

```js
fun.bind(thisArg[, arg1[, arg2[, ...]]])

/*
thisArg: 調用綁定函數時，this 關鍵字的值。
arg1, arg2, ...: 預設的參數，這些參數會在綁定函數被調用時，依次作為參數傳入。
*/
```

**範例**

```js
let objA={
    name: 'Joe',
}

let objB={
    name: 'Jack',
    writeName(age){
        console.log(`${this.name}'s age is ${age} years old.`);
    }
}

objB.writeName(20);

//將 objB 的function給 objA 用,並可以帶入參數。
let func = objB.writeName.bind(objA,22);  
console.log(func);

func();
console.log(objA);


//可以定義好function再帶參數進去
let func1 = objB.writeName.bind(objA);
func1(15);
func1(10);
console.log(func1);
```

## 字串 string

JavaScript 的字串就像是一串文字，你可以用單引號 ' 或雙引號 ' 將它們包起來。這些字串可以包含任何文字、數字、甚至是特殊符號。你可以想像它們就像是一個盒子，裡面裝著一段文字。

## 進階字串操作

### padStart()

padStart() 是 JavaScript ES2017 新增的一個字串方法，主要用於在字串的開頭（左側）填充特定字元，直到達到指定的長度。

```js
str.padStart(targetLength, padString)
```

- str: 要進行填充的原始字串。
- targetLength: 目標字串的長度。如果這個長度小於或等於原始字串的長度，則返回原始字串。
- padString: 用於填充的字串。如果未提供，則默認填充空格。

```js
// 將 'hello' 填充到長度為 10，用 'x' 填充
let str = 'hello';
let paddedStr = str.padStart(10, 'x');
console.log(paddedStr); // 输出：xxxxxhello
```

## 陣列 array

在 JavaScript 中，陣列（Array）是一種用於存儲多個值的資料結構。陣列可以包含任何類型的資料，包括數字、字串、物件、甚至其他陣列。

### 陣列的宣告

```js
let arr = []; // 宣告一個空陣列
let numbers = [1, 2, 3, 4, 5]; // 宣告一個包含數字的陣列
let mixed = [1, 'two', true, null, undefined, {name: 'Alice'}, [6, 7]]; // 宣告一個混合類型的陣列
```

**使用構造函數**

```js
let arr = new Array(); // 宣告一個空陣列
let numbers = new Array(1, 2, 3, 4, 5); // 宣告一個包含數字的陣列
```

### 訪問與修改陣列中的元素

**訪問**

```js
let numbers = [1, 2, 3, 4, 5];
console.log(numbers[0]); // 輸出: 1
console.log(numbers[2]); // 輸出: 3
```

**修改**

```js
numbers[0] = 10;
console.log(numbers); // 輸出: [10, 2, 3, 4, 5]
```

### length

length 屬性可以獲取陣列的長度(即陣列中元素的數量)。

```js
let numbers = [1, 2, 3, 4, 5];
console.log(numbers.length); // 輸出: 5
```

## 基本陣列操作

JavaScript 的陣列（Array）對象提供了許多方法來操作和處理數據。

### push()、pop()

==操作最後一個元素==

**push：在陣列末尾添加一個或多個元素，並返回新的陣列長度。**

**pop：移除陣列的最後一個元素，並返回該元素。**

```js
const array = [1, 2, 3];
array.push(4); // [1, 2, 3, 4]
const lastElement = array.pop(); // [1, 2, 3], lastElement = 4
```

### shift()、unshift()

==操作第一個元素==

**shift：移除陣列的第一個元素，並返回該元素。**

**unshift：在陣列開頭添加一個或多個元素，並返回新的陣列長度。**

```js
const array = [1, 2, 3];
const firstElement = array.shift(); // [2, 3], firstElement = 1
array.unshift(0); // [0, 2, 3]
```

### concat()

==合併陣列==

**concat：合併兩個或多個陣列，不改變原始陣列，並返回新陣列。**

```js
const array1 = [1, 2];
const array2 = [3, 4];
const newArray = array1.concat(array2); // [1, 2, 3, 4]
```

### slice()

==切割陣列==

**slice：返回陣列的一部分，從 start 到 end（不包括 end），不改變原始陣列。**

```js
const array = [1, 2, 3, 4, 5];
const slicedArray = array.slice(1, 3); // [2, 3]
```

### splice()

==從中插入或刪除元素==

**splice：從陣列中添加或移除元素，並返回被移除的元素。**

```js
//splice(索引,要移除的元素個數[,要插入的第一筆資料,要插入的第二筆資料...])

const array = [1, 2, 3, 4, 5];
const removedElements = array.splice(2, 2); // [3, 4], array = [1, 2, 5]
array.splice(1, 0, 'a', 'b'); // array = [1, 'a', 'b', 2, 5]
```

## 進階陣列操作

### forEach()

forEach 方法是一種遍歷陣列的方法。它允許你為陣列中的每一個元素執行指定的回調函數。forEach 方法不會返回新的陣列，而是對每一個元素執行回調函數。

**基本語法**

```js
array.forEach(function(currentValue, index, array) {
    // 你的代碼
});

//currentValue: 當前處理的元素。
//index（可選）：當前處理元素的索引。
//array（可選）：正在遍歷的陣列。
```

**範例**

```js
const fruits = ['apple', 'banana', 'mango'];

fruits.forEach(function(fruit, index) {
    console.log(`${index}: ${fruit}`);
});
```

**注意事項**

::: tip
1\. forEach無法使用break跳出迴圈，如果須要此種行為，請改用for迴圈或some、every。2.forEach方法不會影響或改變原始陣列。
:::

### filter()

filter 方法用於創建一個新陣列，該陣列包含所有通過指定回調函數測試的元素。這個方法不會改變原始陣列。

**基本語法**

```js
const newArray = array.filter(function(element, index, array) {
    // 測試條件，返回 true 或 false
});

//element: 當前處理的元素。
//index（可選）：當前處理元素的索引。
//array（可選）：正在遍歷的陣列。
```

**範例**

```js
numbers = [1, 2, 3, 4, 5];
let nums = numbers.filter(function (myNum) {
    return myNum > 3;
});

console.log(nums);  //[4,5]
```

**注意事項**

::: tip
1\. filter方法返回的新陣列可能是空的，如果沒有任何元素通過回調函數的測試。2. 回調函數中的邏輯需要返回布林值 true 或 false，以決定當前元素是否應包含在新陣列中。
:::

### find()

find 方法用於遍歷陣列並返回第一個符合提供的測試函數的元素。如果沒有符合條件的元素，則返回 undefined。

**基本語法**

```js
const foundElement = array.find(function(element, index, array) {
    // 測試條件，返回 true 或 false
});

//element: 當前處理的元素。
//index（可選）：當前處理元素的索引。
//array（可選）：正在遍歷的陣列。
```

**範例**

```js
const numbers = [5, 12, 8, 130, 44];

const found = numbers.find(function(number) {
    return number > 10;
});

console.log(found); // 12
```

**注意事項**

::: tip
1\. find 方法不會改變原始陣列。2. 回調函數中的邏輯需要返回布林值 true 或 false，以決定當前元素是否符合條件。3. 如果陣列中有多個元素符合條件，find 僅返回第一個符合條件的元素。
:::

### map()

map 方法用於建立一個新陣列，這個新陣列中的每個元素都是通過調用提供的函數對原陣列中的每個元素進行處理後得到的結果。map 不會改變原始陣列。

**基本語法**

```js
const newArray = array.map(function(element, index, array) {
    // 你的處理邏輯
    return newElement;
});

//element: 當前處理的元素。
//index（可選）：當前處理元素的索引。
//array（可選）：正在遍歷的陣列。
```

**範例**

```js
let scores = [51, 21, 62, 63, 36, 78];
let newScores = scores.map(function (score) {
    return score * 2;
});
console.log(newScores);  //[102,42,124,126,72,156]
```

**注意事項**

::: tip
1\. map 方法返回的新陣列長度與原始陣列相同。2. map 方法不會改變原始陣列，但回調函數中的操作可以改變原始陣列的元素。3. 回調函數需要有一個返回值，這個返回值將構成新陣列的元素。
:::

==大陣列縮減成小陣列==

有時候我們從別處獲取的陣列通常資料量非常大，我們可以重新map一次，將需要的部分重新轉換成一個新的陣列加以利用，以方便閱讀及節省效能。

```js
//資料縮減的方法

let people2 = people.map(function (user) {
    let newPerson = {};
    newPerson.name = user.name;
    newPerson.gender = user.gender;
    return newPerson;
});
```

### reduce()

reduce 是 JavaScript 陣列上的一個高階方法，用於對陣列中的每個元素執行一個 reducer 函數，最終將其彙總為單個值。reduce 可以用來實現從簡單的加總到複雜的資料結構轉換等多種操作。

**基本語法**

```js
array.reduce(callback(accumulator, currentValue, currentIndex, array), initialValue)


//callback：一個在陣列的每個元素上執行的函數，包含四個參數：

//accumulator（累加器）：回調函數的返回值的累積。
//currentValue（當前值）：正在處理的陣列元素。
//currentIndex（當前索引）：正在處理的陣列元素的索引。
//array（原始陣列）：調用 reduce 的陣列。

//initialValue（初始值）：作為第一次調用回調函數時 accumulator 的值。如果未提供初始值，則將使用陣列中的第一個元素，並從第二個元素開始執行回調函數。
```

**範例**

```js
let numbers = [1, 2, 3, 4, 5];

//陣列中值的加總
let sum = numbers.reduce(function(accumulator, currentValue) {
    return accumulator + currentValue;
}, 0);

console.log(sum); // 輸出: 15

//陣列中值的乘積
let product = numbers.reduce(function(accumulator, currentValue) {
    return accumulator * currentValue;
}, 1);

console.log(product); // 輸出: 120
```

==將陣列中的基數偶數分開==

```js
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let grouped = numbers.reduce(function(accumulator, currentValue) {
    if (currentValue % 2 === 0) {
        accumulator.evens.push(currentValue);
    } else {
        accumulator.odds.push(currentValue);
    }
    return accumulator;
}, { evens: [], odds: [] });

console.log(grouped);
// 輸出: { evens: [2, 4, 6, 8], odds: [1, 3, 5, 7, 9] }
```

==陣列中重複值的計數器==

以下以水果陣列為範例

```js
let fruits = ['apple', 'banana', 'orange', 'apple', 'orange', 'banana', 'banana'];
let fruitCount = fruits.reduce(function(accumulator, currentFruit) {
    if (accumulator[currentFruit]) {    //判斷累加的物件中是否有此水果
        accumulator[currentFruit]++;
    } else {
        accumulator[currentFruit] = 1;
    }
    return accumulator;
}, {});

console.log(fruitCount);
// 輸出: { apple: 2, banana: 3, orange: 2 }
```

::: tip
reduce 非常靈活，可以用來實現多種資料處理需求，但由於其功能強大，可能會增加代碼的複雜度。<br>使用 reduce 時，確保你了解每次迭代中 accumulator 和 currentValue 的變化，以免邏輯錯誤。
:::

### some()

在 JavaScript 中，some 是一個陣列方法，用於測試陣列中的至少一個元素是否通過提供的測試函數。只要有一個元素通過測試，some 方法就會返回 true，否則返回 false。

**基本語法**

```js
array.some(callback(element, index, array), thisArg)


//callback：一個用來測試每個元素的函數，接收三個參數：

//element：當前處理的元素。
//index（可選）：當前處理的元素的索引。
//array（可選）：正在操作的陣列。
//thisArg（可選）：執行 callback 時，用作 this 的值。
```

**範例**

```js
let numbers = [1, 2, 3, 4, 5];

let hasEven = numbers.some(function(element) {
    return element % 2 === 0;
});

console.log(hasEven); // 輸出: true (因為有偶數)
```

==使用thisArg==

```js
let validator = {
    minAge: 18,
    isValid: function(element) {
        return element.age >= this.minAge;
    }
};

let people = [
    { name: 'John', age: 16 },
    { name: 'Jane', age: 22 }
];

let allValid = people.some(validator.isValid, validator);

console.log(allValid); // 輸出: true (因為至少有一個人的年齡大於或等於18歲)
```

::: tip
some 方法不會改變原始陣列。<br>一旦 callback 函數返回 true，some 方法會立即返回 true，不會繼續檢查後面的元素。<br>如果陣列是空的，some 方法將直接返回 false。
:::

### every()

every 方法是 JavaScript 中用於檢查陣列中所有元素是否都滿足指定條件的一個方法。當所有元素都滿足條件時，它返回 true，否則返回 false。

**基本語法**

```js
array.every(callback(element[, index[, array]])[, thisArg])

/*
element: 當前處理的元素。
index（可選）: 當前處理元素的索引。
array（可選）: 調用 every 方法的陣列。
thisArg（可選）: 執行回調函數時用作 this 的值。
*/
```

**範例**

```js
//檢查陣列中的值是否皆大於0
const numbers = [1, 2, 3, 4, 5];

const allPositive = numbers.every(function(number) {
  return number > 0;
});

console.log(allPositive); // 輸出: true


//檢查陣列中的值是否皆為字串格式
const items = ['apple', 'banana', 'cherry'];

const allStrings = items.every(function(item) {
  return typeof item === 'string';
});

console.log(allStrings); // 輸出: true
```

::: tip
every方法並不會改變原始陣列。如果處理的是空陣列則方法會直接回傳 true 因為沒有違反任何條件。every方法遇到第一個不滿足條件的元素時停止迭代不會繼續檢查後面的元素。
:::

### includes()

includes 方法是 JavaScript 中用於判斷陣列或字串是否包含指定元素的一個方法。當包含時，它返回 true，否則返回 false。這個方法對於檢查元素或子字串是否存在非常有用。

**基本語法**

```js
array.includes(searchElement[, fromIndex])

/*
searchElement: 需要查找的元素。
fromIndex
*/
```

**範例**

```js
const fruits = ['apple', 'banana', 'mango', 'orange'];

const hasBanana = fruits.includes('banana');
console.log(hasBanana); // 輸出: true

const hasGrapes = fruits.includes('grapes');
console.log(hasGrapes); // 輸出: false


//從特定索引開始搜尋
const fruits = ['apple', 'banana', 'mango', 'orange'];

const hasBananaFromIndex2 = fruits.includes('banana', 2);
console.log(hasBananaFromIndex2); // 輸出: false
```

::: tip
字串也可以使用includes方法。其大小寫是敏感的，若搜尋的對象有大小寫之分，還是會視為false。如果傳入的fromIndex索引值為-1則會從陣列或字串的末尾開始。
:::

### join()

join 方法是 JavaScript 中用於將陣列的所有元素連接成一個字串的一個方法。它通過指定的分隔符來連接每個元素，並返回一個新的字串。

**基本語法**

```js
array.join([separator])

/*
separator（可選）: 用於分隔陣列元素的字串。如果省略，默認使用逗號（,）。
*/
```

**範例**

```js
const elements = ['Fire', 'Wind', 'Earth', 'Water'];

const result = elements.join();  //默認為逗號
console.log(result); // 輸出: 'Fire,Wind,Earth,Water'



//另外一種結果
const elements = ['Fire', 'Wind', 'Earth', 'Water'];

const result = elements.join(' - ');
console.log(result); // 輸出: 'Fire - Wind - Earth - Water'
```

::: tip
join 方法不會改變原陣列，它僅返回一個新的字串。分隔符號可以是空字串，則陣列元素將直接連接在一起，沒有任何分隔符。陣列元素為 undefined 或 null：這些元素在連接時會被轉換為空字串。
:::

### sort()

sort 方法是 JavaScript 中用於對陣列中的元素進行排序的一個方法。默認情況下，sort 會按照字串的Unicode碼點順序對元素進行排序，但可以通過傳入比較函數來實現自定義排序。

**基本語法**

```js
array.sort([compareFunction])

/*
compareFunction（可選）：用來指定排序順序的函數。如果省略，元素將按照字串的Unicode碼點順序進行排序。
*/
```

**範例**

```js
const fruits = ['banana', 'apple', 'cherry'];
fruits.sort();
console.log(fruits); // 輸出: ['apple', 'banana', 'cherry']
```

**自定義排序**

==升序排序數字==

```js
const numbers = [4, 2, 5, 1, 3];
numbers.sort((a, b) => a - b);
console.log(numbers); // 輸出: [1, 2, 3, 4, 5]
```

==降序排序數字==

```js
const numbers = [4, 2, 5, 1, 3];
numbers.sort((a, b) => b - a);
console.log(numbers); // 輸出: [5, 4, 3, 2, 1]
```

==按字串長度排序==

```js
const words = ['banana', 'apple', 'cherry', 'date'];
words.sort((a, b) => a.length - b.length);
console.log(words); // 輸出: ['date', 'apple', 'banana', 'cherry']
```

::: tip
此方法會改變原陣列，排序過程中，undefined 元素通常會被移到陣列末尾。sort 方法的實現因瀏覽器而異，某些情況下可能會導致不穩定排序（即相同元素的相對順序可能會改變）。然而，現代瀏覽器中大多數實現都是穩定的。對於較大的陣列，使用高效的比較函數非常重要，以避免性能問題。
:::

### reverse()

reverse 方法是 JavaScript 中用於反轉陣列中元素順序的方法。它會改變原陣列，將陣列中元素的順序顛倒過來。

**基本語法**

```js
array.reverse()
```

**範例**

```js
const numbers = [1, 2, 3, 4, 5];
numbers.reverse();
console.log(numbers); // 輸出: [5, 4, 3, 2, 1]


const fruits = ['apple', 'banana', 'cherry'];
fruits.reverse();
console.log(fruits); // 輸出: ['cherry', 'banana', 'apple']
```

::: tip
reverse 方法會直接改變原陣列，並返回被反轉的陣列。這意味著操作是不可逆的，原陣列的元素順序將被永久改變，除非再進行一次 reverse 操作如果陣列中包含 undefined 元素，這些元素在反轉過程中也會被正常處理。
:::

### indexOf()

indexOf 方法是 JavaScript 中用於在數組或字串中查找指定元素或子字串第一次出現位置的一個方法。當找到匹配元素時，它返回該元素的第一個索引，否則返回 -1。

**基本語法**

```js
array.indexOf(searchElement[, fromIndex])

/*
searchElement: 需要查找的元素。
fromIndex（可選）: 開始搜索的索引。默認值為 0。如果為負數，則從數組末尾開始計算索引。
*/
```

**範例**

```js
const fruits1 = ['apple', 'banana', 'cherry', 'banana'];
const index = fruits1.indexOf('banana');
console.log(index); // 輸出: 1


//找不到元素時
const fruits2 = ['apple', 'banana', 'cherry'];
const index = fruits2.indexOf('grape');
console.log(index); // 輸出: -1

//從特定索引開始搜尋
const fruits3 = ['apple', 'banana', 'cherry', 'banana'];
const index = fruits3.indexOf('banana', 2);
console.log(index); // 輸出: 3
```

::: tip
indexOf 在字串中也可以使用，其也是大小寫敏感的。indexOf 方法在查找數組中 NaN 時會返回 -1，因為 NaN 與自身不相等。如果 fromIndex 是負數，則計算開始位置將從數組或字串的末尾開始。在陣列中查找 undefined 時，indexOf 可以正常找到。
:::

### findIndex()

findIndex 是 JavaScript 中 Array 對象的一個方法，用於找到第一個滿足提供的測試函數的陣列元素的索引。若找不到符合條件的元素，則返回 -1。

**基本語法**

```js
arr.findIndex(callback(element[, index[, array]])[, thisArg])

/*
callback: 用於測試每個元素的函數，接受三個參數：
element: 當前正在處理的元素。
index（可選）：當前正在處理的元素的索引。
array（可選）：調用 findIndex 的數組。
thisArg（可選）：執行回調時用作 this 的對象。
*/
```

**範例**

```js
//範例1
const array = [5, 12, 8, 130, 44];

// 找到第一個大於 10 的元素的索引
const index = array.findIndex(element => element > 10);

console.log(index); // 輸出: 1
console.log(array[index]); // 輸出: 12


//範例2
const inventory = [
  { name: 'apple', quantity: 2 },
  { name: 'banana', quantity: 0 },
  { name: 'cherry', quantity: 5 }
];

// 找到第一個數量為 0 的水果的索引
const index = inventory.findIndex(item => item.quantity === 0);

console.log(index); // 輸出: 1
console.log(inventory[index]); // 輸出: { name: 'banana', quantity: 0 }
```

### lastIndexOf()

lastIndexOf 是 JavaScript 中 Array 對象和 String 對象的一個方法，用於查找元素在數組或字符串中的最後一次出現的位置。

**基本語法**

```js
arr.lastIndexOf(searchElement[, fromIndex])

/*
searchElement: 要查找的元素。
fromIndex（可選）：從該索引開始向前搜索，默認為數組的最後一個索引。
*/
```

**範例**

```js
const array = [2, 5, 9, 2];

// 查找元素 2 最後一次出現的位置
console.log(array.lastIndexOf(2)); // 輸出: 3

// 查找元素 7 最後一次出現的位置
console.log(array.lastIndexOf(7)); // 輸出: -1

// 從索引 2 開始向前查找元素 2
console.log(array.lastIndexOf(2, 2)); // 輸出: 0

// 從索引 -2（即倒數第二個元素）開始向前查找元素 2
console.log(array.lastIndexOf(2, -2)); // 輸出: 0
```

::: tip
字串型別的資料也可以使用 lastIndexOf。這些方法是大小寫敏感的。fromIndex 參數是可選的，如果省略，默認從數組或字符串的末尾開始搜索。對於數組，searchElement 使用嚴格相等（\=\=\=）進行比較；對於字符串，searchValue 是子字符串匹配。
:::

## 解構賦值👍

解構賦值（Destructuring Assignment）是 JavaScript 中的一個新特性，它允許我們從陣列或物件中提取資料並賦值給獨立的變數。

### 1.陣列解構

```js
const colors = ['red', 'green', 'blue'];
const [firstColor, secondColor, thirdColor] = colors;
console.log(firstColor); // 'red'
console.log(secondColor); // 'green'
console.log(thirdColor); // 'blue'
```

### 2.物件解構

```js
const person = { name: 'Alice', age: 30 };
const { name, age } = person;
console.log(name); // 'Alice'
console.log(age); // 30
```

### 3.預設值

```js
let a, b;
[a = 5, b = 7] = [1];
console.log(a); // 1
console.log(b); // 7
```

### 4.其餘元素

```js
const [a, ...b] = [1, 2, 3];
console.log(a); // 1
console.log(b); // [2, 3]
```

## JSON

==輕量級== ==易讀性== ==語言無關性==

JSON（JavaScript Object Notation）是一種輕量級的數據交換格式，易於人類閱讀和編寫，也易於機器解析和生成。JSON 是基於 JavaScript 語法，但獨立於語言，並且支持多種現代編程語言，JSON 已成為現代網絡應用和 API 的主要數據交換格式，因其簡單、靈活和高效的特性，受到了開發者的廣泛青睞。JSON主要由兩種結構組成:

```jsonc
//物件
{
    'name': 'Alice',
    'age': 25,
    'isStudent': false,
    'courses': ['Math', 'Science'],
    'address': {
        'city': 'Wonderland',
        'zip': '12345'
    }
}

//陣列
[
    'Apple',
    'Banana',
    'Cherry',
    42,
    true,
    null,
    {
        'name': 'Bob',
        'age': 30
    }
]
```

**常用函式**

```js
//以此JSON為例
let user = {
      name: 'Jack',
      height: 100,
      weight: 72,
};
```

### JSON.stringify()

```js
//物件轉換為字串
let userString = JSON.stringify(user);
console.log(userString);
console.log(userString.name); //undefined
```

### JSON.parse()

```js
//字串再轉換為陣列
let parseUser = JSON.parse(userString);
console.log(parseUser);
console.log(parseUser.name);
```

## 內建的JavaScript物件

### 聲音物件 Audio

利用new Audio建立一個聲音物件，並利用事件監聽將播放完的sound記憶體清空，避免佔用記憶體，利用play()方法可以進行播放。如以下程式碼。

```js
let sound = new Audio('./sounds/shoot.mp3');

sound.addEventListener('ended', (e) => {
  e.currentTarget = null;
});

sound.play();
```

**鍵盤事件播放音訊的範例**

以下範例利用物件格式整理了聲音物件的名稱與來源,並利用鍵盤事件去觸發聲音的播放。

```js
let soundObj = {
  shoot: './sounds/shoot.mp3',
  expolosion: './sounds/explo.mp3'
};

window.addEventListener('keyup', (e) => {
  if (e.key == ' ') {
    playSound('shoot');
  } else if (e.key == 'Enter') {
    playSound('expolosion');
  }
});

function playSound(key) {
  let shoot = new Audio(soundObj[key]);
  shoot.addEventListener('ended', (e) => {
    // 清空記憶體
    e.currentTarget = null;
  });
  shoot.play();
}
```

### 時間物件 Time

```js
// 取得目前時間的方法
let now = new Date();

//利用js內建的時間函數可以取得該計時單位的值
let year = now.getFullYear();
let date = now.getDate();
let month = now.getMonth() + 1;
let weekday = now.getDay();
let hrs = now.getHours();
let min = now.getMinutes();
let sec = now.getSeconds();

//做成格式為: 2024/07/22(Mon) 15:34:00
month = month < 10 ? '0' + month : month;
hrs = hrs < 10 ? '0' + hrs : hrs;
min = min < 10 ? '0' + min : min;
sec = sec < 10 ? '0' + sec : sec;

let weekdaysName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
weekday = weekdaysName[weekday];
console.log(`${year}/${month}/${date}(${weekday}) ${hrs}:${min}:${sec}`);
```

### 正規表達式 Regular Expression

JavaScript 的正規表達式（Regular Expressions, 簡稱 Regex）是一種強大且靈活的模式匹配工具，常用於字串的檢查、查找、替換等操作。正規表達式由模式和修飾符組成，透過這些模式可以用來對字串進行匹配。

[正規表達式參考文件 | MDN](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Regular_expressions)

**正規表達式的創建：**

```js
const regex = /pattern/flags;  //用斜線表示正規表達式的模式。

const regex = new RegExp('pattern', 'flags');  //使用構造函數(動態生成時使用)
```

**常用的正規表達式：**

==手機號碼==

```js
function isValidPhoneNumber(phone) {
    const phoneRegex = /^09\d{8}$/;
    return phoneRegex.test(phone);
}
console.log(isValidPhoneNumber('0912345678')); // true
```

==電子信箱==

```js
function isValidEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return  emailRegex.test(email);
}

console.log(isValidEmail('test@example.com')); // true
```

### 錯誤物件 Error

在 JavaScript 中，錯誤物件 (Error object) 用於處理和捕捉程式中的錯誤。當程序遇到異常情況時，會拋出錯誤物件來通知開發者，這些錯誤可以由 try...catch 語句來捕捉和處理。JavaScript 提供了多種類型的錯誤物件，並且開發者還可以自定義錯誤物件來處理特定情況。以下為一些常見的物件類型：

- Error：基礎的錯誤物件，所有其他錯誤類型都繼承自此。
- ReferenceError：當引用的變數不存在時拋出。
- TypeError：當操作數或變量與預期的類型不符時拋出。
- RangeError：當數字超出合法範圍時拋出。
- SyntaxError：當 JavaScript 語法無效時拋出。
- EvalError：與 eval() 函數相關的錯誤。
- URIError：當 URI 操作失敗時（例如 decodeURIComponent）拋出。

==常見方法==

```js
//可以使用 throw 關鍵字手動拋出錯誤，通常是 Error 類型的物件或它的子類。

function divide(a, b) {
  if (b === 0) {
    throw new Error('除數不能為零');
  }
  return a / b;
}

try {
  console.log(divide(10, 0));
} catch (error) {
  console.error(error.message); // 輸出: 除數不能為零
}
```

==try...catch...finally 語句==

try 塊用來包裹可能會拋出錯誤的代碼，catch 塊用來處理錯誤。無論錯誤是否發生，finally 塊中的代碼都會執行。

```js
function riskyFunction() {
  throw new Error('發生錯誤');
}

try {
  riskyFunction();
} catch (error) {
  console.error('錯誤訊息:', error.message);
} finally {
  console.log('無論如何都會執行這段代碼');
}
```

==錯誤物件的屬性==

```js
try {
  throw new Error('Something went wrong');
} catch (error) {
  console.log(error.message); // 輸出: Something went wrong
  console.log(error.name);    // 輸出: Error
  console.log(error.stack);   // 輸出: 堆疊資訊
}
```

## 建構函式 Constructor Function

在 JavaScript 中，建構函式（Constructor Function）是用來創建並初始化物件的特殊函式。使用建構函式可以創建具有相同結構和方法的多個物件。

### 建構函式的特點與慣例

**1\. 名稱慣例**

建構函式的名稱通常以大寫字母開頭（例如 Person），這是 JavaScript 的命名慣例，表示這是一個可以用來創建物件的函式。

**2\. this 關鍵字**

在建構函式內，this 代表的是新創建的物件實例。建構函式中的屬性和方法都會被賦值給這個新實例。

**3\. new 關鍵字**

當使用 new 關鍵字調用建構函式時，會創建一個新物件，並將這個物件設為建構函式中的 this。最後，建構函式會自動返回這個物件。

### 建構函式範例

```js
function Person(name, age) {
  this.name = name;
  this.age = age;

  this.sayHello = function() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  };
}

// 使用建構函式創建兩個新物件
let person1 = new Person('Alice', 25);
let person2 = new Person('Bob', 30);

person1.sayHello(); // 輸出: Hello, my name is Alice and I am 25 years old.
person2.sayHello(); // 輸出: Hello, my name is Bob and I am 30 years old.
```

在這裡，Person 是一個建構函式，當使用 new Person('Alice', 25) 時，JavaScript 會創建一個新物件，並將 name 和 age 設置到新物件的屬性上。

### 使用原型方法

將方法放在建構函式的 prototype 上，而不是直接在建構函式內定義，可以節省記憶體，因為所有實例將共享這些方法，而不會每個實例都創建一個新方法。

```js
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// 將方法放在原型上，所有實例都可以共用這個方法
Person.prototype.sayHello = function() {
  console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
};

let person1 = new Person('Alice', 25);
let person2 = new Person('Bob', 30);

person1.sayHello(); // 輸出: Hello, my name is Alice and I am 25 years old.
person2.sayHello(); // 輸出: Hello, my name is Bob and I am 30 years old.
```

### 使用class定義建構函式

在 ECMAScript 6 (ES6) 中，引入了 class 語法，這是一種更清晰的方式來定義建構函式，但背後的機制與傳統建構函式相同。

```js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  sayHello() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  }
}

let person1 = new Person('Alice', 25);
let person2 = new Person('Bob', 30);

person1.sayHello(); // 輸出: Hello, my name is Alice and I am 25 years old.
person2.sayHello(); // 輸出: Hello, my name is Bob and I am 30 years old.
```

### 避免漏掉new關鍵字

::: tip
如果你忘記使用 new 調用建構函式，this 會指向全域對象（在瀏覽器中是 window），而不是一個新物件。這會導致意外行為。可以通過在建構函式中檢查 this 是否正確指向新實例來避免這種情況：
:::

```js
//漏掉的解決辦法
function Person(name, age) {
  if (!(this instanceof Person)) {
    return new Person(name, age); // 如果忘記使用 `new`，自動補上
  }
  this.name = name;
  this.age = age;
}
```

## 時間套件 | Moment.js

Moment.js 是一個非常受歡迎的 JavaScript 庫，用來解析、驗證、操作和顯示日期和時間。儘管 Moment.js 現在已被官方建議改用其他現代化替代方案（如 Day.js 或原生的 JavaScript API），但它仍然在許多專案中廣泛使用。

### 匯入方式

```js
//cdn引入moment.js 2.29.1版本
<script src='https://cdn.jsdelivr.net/npm/moment@2.29.1/moment.min.js'></script>  

npm install moment  //使用npm安裝的方式
const moment = require('moment');    //在需要的文件引入
```

### 使用方式

以下是一些常用的方法。

```js
const now = moment();
console.log(now.format()); // 輸出當前時間

/*格式化日期*/
console.log(now.format('YYYY-MM-DD')); // 2024-10-03
console.log(now.format('MMMM Do YYYY, h:mm:ss a')); // October 3rd 2024, 2:30:00 pm

/*自訂格式解析*/
const customDate = moment('03-10-2024', 'DD-MM-YYYY');
console.log(customDate.format('YYYY-MM-DD')); // 2024-10-03

/*時間的加減*/
const future = now.add(7, 'days');
console.log(future.format('YYYY-MM-DD')); // 當前日期加 7 天

const past = moment().subtract(1, 'month');
console.log(past.format('YYYY-MM-DD')); // 當前日期減 1 個月

/*時間的比較*/
const tomorrow = moment().add(1, 'day');
console.log(now.isBefore(tomorrow)); // true

const yesterday = moment().subtract(1, 'day');
console.log(now.isAfter(yesterday)); // true

const date1 = moment('2024-10-03');
const date2 = moment('2024-10-03');
console.log(date1.isSame(date2)); // true

const start = moment('2024-10-01');
const end = moment('2024-10-03');
console.log(end.diff(start, 'days')); // 2

/*時間的設定與取得*/
date.set('year', 2025);  // 設置年份
date.set('month', 0);    // 設置為一月（0 是一月）
console.log(date.format('YYYY-MM-DD')); // 2025-01-03

console.log(now.get('year'));  // 獲取年份
console.log(now.get('month')); // 獲取月份 (0 是一月)
```

[Moment.js 官方文檔](https://momentjs.com/)

## 瀏覽器物件模型 BOM

BOM(Browser Object Model)又稱作「瀏覽器物件模型」，是瀏覽器所有功能的核心，與網頁的內容無關。早期沒有規範時，各家瀏覽器廠商自行開發瀏覽器的功能，非常混亂。 直到最近幾年， W3C 把各家瀏覽器統一集合起來納入了 HTML5 的標準中。因為在DOM Level 1標準定制前，BOM已經存在了，所以也可以稱作Level 0 DOM。

[Meduim | BOM和DOM筆記 →](https://medium.com/%E5%BF%AB%E6%A8%82%E5%AD%B8%E7%A8%8B%E5%BC%8F/javascript%E5%85%A5%E9%96%80%E7%B3%BB%E5%88%97-%E4%BD%95%E8%AC%82bom%E5%92%8Cdom-b6eeab2ee5fd)



### Window Object

代表目前程式碼正在運作的電腦視窗(通常是指我們的瀏覽器視窗)，其常見的method如下：

**常見的方法**

```js
window.alert( )    //在視窗顯示對話框

window.prompt( )    //return用戶在提示對話框輸入的文字

window.setInterval(執行的函式,輸入毫秒)    //每次經過給定的毫秒數時安排一個函式執行

window.clearInterval(要暫停的函示)    //將setInterval所重複執行的程式暫停

window.addEventListener( )    //將事件監聽附加到Window Object
```

[MDN Window.Object 的 methods](https://developer.mozilla.org/en-US/docs/Web/API/Window#instance_methods)



### 物件導向程式設計概念

一個物件可以是另一個物件的屬性。例如，人的配偶也是一個人。Window Object可使用的常見Properties包含：

```js
window.console    //對瀏覽器的控制台進行訪問

console.log( )    //將括弧內的內容輸出到控制台。
console.error( )    //將括弧內的錯誤訊息輸出到控制台。

window.document    //回傳window包含的文檔，就是HTML。

window.localStorage    //回傳一個local storage物件。

window.sessionStorage    //回傳一個session storage物件。
```

### 取得目前所選取的文字

```js
 window.getSelection();
```

此方法搭配mouseup事件監聽可以有效地取得到所選取的內容，請參照以下範例:

```html
<!DOCTYPE html>
<html lang='zh-Hant'>
<head>
  <meta charset='UTF-8'>
  <meta name='viewport' content='width=device-width, initial-scale=1.0'>
  <title>Contenteditable 範例</title>
  <style>
    .editor {
      border: 2px solid #ccc;
      padding: 10px;
      min-height: 100px;
      width: 300px;
      font-size: 16px;
    }
  </style>
</head>
<body>

<h1>在可編輯區域中選取內容並加上標記</h1>

<div class='editor' contenteditable='true'>
  這裡的文字是可編輯的。你可以選取一些文字，並且它們將被高亮顯示。
</div>

<script>
  document.querySelector('.editor').addEventListener('mouseup', () => {
    const selection = window.getSelection();
    const text = selection.toString().trim();

    if (text.length <= 0) {
      return;
    }
    
    // 確認選取範圍
    const range = selection.getRangeAt(0);

    // 創建一個 <mark> 元素
    const mark = document.createElement('mark');
    mark.appendChild(range.extractContents());

    // 插入 <mark> 標籤包裹選取的內容
    range.insertNode(mark);

    // 清除選取狀態
    selection.removeAllRanges();
  });
</script>

</body>
</html>
```

## 文件物件模型 DOM⭐

DOM（文件物件模型） 是用來表示和與任何 HTML 或 XML 文件互動的 API。它在瀏覽器中以樹狀結構的形式表達，其中每個節點代表著文件的一部分，例如元素、文字或留言。DOM 提供了操作 HTML 元素的能力，讓開發人員能夠使用 JavaScript 來修改 HTML 元素的內容、屬性和樣式等。

簡單來說，DOM 將 HTML 元素轉換成 JavaScript 物件，使得我們可以通過 JavaScript 來操作和修改網頁的內容。它是 Web 開發中最常用的 API 之一，讓我們能夠動態地操作網頁，例如新增、刪除、修改元素，或是綁定事件等...

![DOM TREE](/img/4_DOM-TREE.jpg)

透過DOM我們可以：

- 獲取元素
- 移除元素
- 創建元素
- 添加元素到頁面
- 綁定事件
- 修改、增加、刪除物件屬性
- 添加CSS樣式
- 添加 CSS 的 class 或 id 等等

所謂的Document Object Model，顧名思義可知HTML也被視為是物件，這種架構也被稱為模型(Model)。在DOM這顆樹上的每個點被稱之為節點(Node)。節點分為三種：

- HTML元素節點(稱為element nodes or element objects)
- 文字節點(text node)
- 註解節點(comment node)

::: tip
⚠️DOM提供2種節點集合：「HTMLCollection」 以及「NodeList」。其中HTMLCollection僅包含上面第一個元素節點，NodeList則包含以上三種。
:::

## DOM物件的選取

### document.getElementById(id)

getElementById()此介面的方法傳回Document一個對象，表示其屬性與指定字串匹配的Element元素。id由於元素 ID 在指定時必須是唯一的，因此它們是快速存取特定元素的有用方法。

```html
<h1 id='myHeading1'>我的標題</h1>

<script>
    let myHeading = document.getElementById('myHeading1');    //將id叫做myHeading1的物件取得並放入變數myHeading中
    console.log(myHeading)    //顯示取得的h1物件
    
</script>
```

### document.querySelector()

通過 CSS 選擇器語法來選擇第一個符合條件的元素。

```js
let element = document.querySelector('.myClass'); // 選擇第一個匹配的元素
```

### document.querySelectorAll()

通過 CSS 選擇器語法來選擇所有符合條件的元素，返回一個 NodeList。

```js
let elements = document.querySelectorAll('.myClass');
```

## DOM物件的修改

### innerHTML

設定或獲取元素的 HTML 內容。

```js
element.innerHTML = '<p>這是新內容</p>';
```

### textContent & innerText

只操作純文字內容，不會解析 HTML。

```js
element.textContent = '這是新的純文字內容';
```

::: tip
「textContent」的功能與「innerText」大致相同，但他們有一些關鍵的差異，textContent 會返回元素中所有的文字內容，不管它們是否被顯示或隱藏，完全不受 CSS 樣式的影響有別於innerText； textContent 不會觸發重繪和重排，所以性能比 innerText 更好，尤其在大量 DOM 操作時。
:::

### getAttribute() & setAttribute()

獲取或設定元素的屬性值。

```js
// 獲取屬性
let src = element.getAttribute('src');

// 設定屬性
element.setAttribute('src', 'newImage.png');
```

刪除元素的指定屬性。

```js
element.removeAttribute('src');
```

### style

直接修改元素的CSS樣式。

```js
element.style.color = 'red';
element.style.fontSize = '20px';
```

### classList

操作元素的類別(class)，以下皆為常用的classList方法。

```js
element.classList.add('active');    //元素class新增active。
element.classList.remove('hidden');   //元素class移除hidden。
element.classList.toggle('highlight');    //元素class開關highlight (無則新增,有則移除)。
classList.contains('cover');    //檢查元素class是否含有cover。
```

\[157. get element by id or class 7:50🚧\]

## 進階概念👍

### 閉包 (closure)

想像一下，你家裡就像一個 JavaScript 的「作用域」，裡面有不同的房間 (函式)。有些東西 (變數) 你可以放在客廳 (全域變數)，大家都可以用。但有些東西你可能只想放在自己的房間 (函式內的變數)，只有自己能用。

::: tip
閉包就像是一個「小幫手」，它可以讓你即使離開了自己的房間，還是可以偷偷回去拿東西。
:::

```js
function 我家() {
  const 客廳的東西 = '電視'; // 全域變數，大家都可以用

  function 我的房間() {
    const 我的東西 = '玩具'; // 函式內的變數，只有自己能用
    console.log('我在房間裡玩' + 我的東西); // 我在房間裡玩玩具
    console.log('我也在客廳看' + 客廳的東西); // 我也在客廳看電視
  }

  return 我的房間; // 把「我的房間」這個小幫手交出去
}

const 小明 = 我家(); // 小明拿到了「我的房間」這個小幫手
小明(); // 小明即使不在「我家」了，還是可以回去拿「我的東西」和「客廳的東西」
```

**簡單來說**

- 閉包就是一個函式，它可以記住自己被創造時周圍的環境 (變數)。
- 即使函式已經離開了它原本的作用域，它還是可以存取那些被記住的變數。

**閉包有什麼用處?**

- 保持變數的私有性： 可以把一些變數藏在函式裡面，不讓外面的人隨便改動。
- 延長變數的生命週期： 有些變數在函式結束後就應該消失，但閉包可以讓它們繼續存在。
- 實現一些特殊的功能： 像是一些計數器、延遲執行等等。

**範例**

在這個範例中，outerFunction 是一個外部函式，它定義了一個變數 outerVar 和一個內部函式 innerFunction。 innerFunction 可以訪問 outerVar。  當 outerFunction 返回 innerFunction，並將返回的函式賦值給 closureExample 時，即使 outerFunction 已經執行完畢，closureExample (也就是 innerFunction) 仍然可以記住並存取 outerVar。

```js
function outerFunction() {
  let outerVar = '我來自外部函式';

  function innerFunction() {
    console.log(outerVar);
  }

  return innerFunction;
}

let closureExample = outerFunction();
closureExample(); // 輸出: 我來自外部函式
```

閉包常用於創建私有變數和資料封裝。  在下面的例子中，createCounter 函式返回一個物件，這個物件包含兩個方法：increment 和 getValue。  變數 count 被定義在 createCounter 函式的作用域內，外部無法直接訪問 count。  但是，透過 increment 和 getValue 這兩個閉包函式，我們可以間接地操作和訪問 count，實現了類似私有變數的效果。

```js
function createCounter() {
  let count = 0; // 私有變數

  return {
    increment: function() {
      count++;
    },
    getValue: function() {
      return count;
    }
  };
}

let counter = createCounter();
counter.increment();
counter.increment();
console.log(counter.getValue()); // 輸出: 2
console.log(counter.count); // 輸出: undefined (無法直接訪問 count)
```

這個範例示範了在使用迴圈和閉包時，var 和 let 的不同行為。  var 宣告的變數具有函式作用域，而 let 宣告的變數具有塊級作用域。  在使用 var 的情況下，所有的閉包都會共享同一個 i 變數，導致輸出都是最後的 i 值。 而使用 let 時，每次迴圈迭代都會創建一個新的 i 變數，每個閉包都記住的是當次迭代的 i 值。

```js
// 使用 var
function varExample() {
  for (var i = 1; i <= 3; i++) {
    setTimeout(function() {
      console.log('var 迴圈 i:', i);
    }, 1000);
  }
}

varExample(); // 輸出三次 'var 迴圈 i: 4' (因為 var i 是函式作用域，迴圈結束後 i 的值變成了 4)


// 使用 let
function letExample() {
  for (let i = 1; i <= 3; i++) {
    setTimeout(function() {
      console.log('let 迴圈 i:', i);
    }, 1000);
  }
}

letExample(); // 輸出 'let 迴圈 i: 1', 'let 迴圈 i: 2', 'let 迴圈 i: 3' (因為 let i 是塊級作用域，每次迴圈都產生新的 i)
```

### Proxy 與 Reflect

Proxy 和 Reflect 是 ES6 引入的用於元編程 (meta-programming) 的 API。

**Proxy**

Proxy 物件可以攔截並自訂物件的基本操作 (例如屬性訪問、賦值、函式呼叫等)。你可以使用 Proxy 創建物件的代理，並在這些操作發生時執行自訂的行為。

**Reflect**

Reflect 是一個內建物件，提供了一組與 Proxy 處理器方法相對應的靜態方法。Reflect 的方法與物件的預設行為相同，但它們可以被 Proxy 攔截和自訂。

::: tip
Proxy 和 Reflect 提供了強大的元編程能力，可以用於實現各種高級模式，例如資料驗證、追蹤物件訪問、實現虛擬物件、建立高效的框架和庫等。
:::

```js
const target = {
  name: '原始物件'
};

const handler = {
  get: function(target, property, receiver) {
    console.log(`正在訪問屬性: ${property}`);
    return Reflect.get(target, property, receiver); // 使用 Reflect.get 獲取原始行為
  },
  set: function(target, property, value, receiver) {
    console.log(`正在設定屬性: ${property} 為 ${value}`);
    return Reflect.set(target, property, value, receiver); // 使用 Reflect.set 設定原始行為
  }
};

const proxy = new Proxy(target, handler);

console.log(proxy.name);   // 輸出: 正在訪問屬性: name, 然後輸出: 原始物件
proxy.name = '代理物件'; // 輸出: 正在設定屬性: name 為 代理物件
console.log(proxy.name);   // 輸出: 正在訪問屬性: name, 然後輸出: 代理物件
```

### Generators 與 Iterators

**生成器(Generators)**

生成器是一種特殊的函式，可以使用 function\* 語法定義。生成器函式可以暫停執行 (使用 yield 關鍵字) 並在之後恢復執行。生成器函式返回一個迭代器。

**迭代器(Iterators)**

迭代器是一種讓你可以遍歷 (iterate) 集合 (例如陣列、字串、Map, Set 等) 的機制。迭代器物件有一個 next() 方法，每次調用 next() 方法會返回一個包含 value 和 done 屬性的物件，value 是當前迭代的值，done 是一個布林值，指示迭代是否完成。

::: tip
迭代器和生成器提供了更強大的控制流程，特別是在處理大量數據或需要延遲計算 (lazy evaluation) 的場景。生成器可以簡化異步程式碼的編寫，例如處理異步迭代。
:::

```js
function* numberGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const generator = numberGenerator();

console.log(generator.next()); // 輸出: { value: 1, done: false }
console.log(generator.next()); // 輸出: { value: 2, done: false }
console.log(generator.next()); // 輸出: { value: 3, done: false }
console.log(generator.next()); // 輸出: { value: undefined, done: true }

// 可以用 for...of 循環迭代生成器
for (const number of numberGenerator()) {
  console.log(number); // 輸出: 1, 2, 3
}
```





### ES 模組

ES 模組是 JavaScript 官方的模組化系統，它允許你將程式碼分割成獨立的模組 (檔案)，然後在需要時匯入和匯出模組。 ES 模組使用 import 和 export 語法。

::: tip
模組化是大型專案的基礎。ES 模組讓程式碼更有組織、更容易維護、並且可以更好地重用程式碼。
:::

**範例**

```js
//moduleA.js

// 匯出變數和函式
export const message = '來自模組 A 的訊息';

export function greet(name) {
  console.log(`你好, ${name}!`);
}
```

```js
//main.js

// 從 moduleA.js 匯入
import { message, greet } from './moduleA.js';

console.log(message); // 輸出: 來自模組 A 的訊息
greet('使用者');    // 輸出: 你好, 使用者!
```

## Ajax

AJAX即「Asynchronous JavaScript and XML」(非同步的JavaScript與XML技術)，指的是一套綜合了多項技術的瀏覽器端網頁開發技術。

AJAX在客戶端使用各種Web技術來創建異步(asynchronous)Web應用程序。應用程序可以在背景從服務器發送和獲得數據,而不干擾現有頁面的顯示和行為。通過將數據交換層與表示層分離,Ajax允許網頁以及擴展的Web應用程序動態地更改內容,而無需重新加載整個頁面。在實踐中,數據的傳送通常使用JSON而不是XML。

常見的Ajax應用的例子是,我們在YouTube或是Google搜尋時,網站會根據我們前面打的幾個字,猜想我們想要搜尋的關鍵字是什麼。這就是不干擾現有頁面的顯示和行為的情況下,從服務器發送和獲得數據,並且更新網頁的方法。

### 同步與異步

在計算機程式中，異步(asynchronous)代表著一個程式process獨立於其他process運行，而同步(synchronous)代表著一個process僅在某個其他process完成或移交後而運行。

JavaScript有內建的asynchronous function，例如:

```js
setTimeout( code, delay )
```

此函數會設置一個計時器，一旦計時器時間到，計時器就會執行一個函數或指定的一段代碼；其中code是delay結束時要執行的程式碼，delay是在執行指定的函數或代碼之前計時器等待的時間(以毫秒為單位)，如果省略此參數則預設值為0，表示立即執行。

**異步函數範例:**

```js
console.log('start');

setTimeout(( )=>{
console.log('Here is the code');
},2000)

console.log('end');


//程式碼結果如下
//start
//end
//Here is the code
```

## Promise

==超重要!!!==

Promise是一個由asynchronous function所return的特殊物件，主要功能是，Promise會代理一個建立時不用預先得知結果的值，且它有三種狀態:。

- pending(處理中)：初始狀態擱置中。
- fullfilled(已完成)：表示操作成功地完成。
- rejected(已拒絕)：表示操作失敗了。

### 流程圖

當上述任一狀態轉換發生時，Promise物件可以調用兩個函數。一個叫做.then()，一個叫做.catch()。

![Promise狀態流程](/img/3_Promise狀態流程.png)

### .then()

以下範例中，fetch是一個可以向網址發送HTTP requests的異步函數，當promiseObject從pending狀態變為fullfilled之後，.then()內部的callback function就會被js自動執行。執行時帶入的參數就是從URL獲得的HTTP Response內容(通常會得到一些數據)。

```js
let promiseObject = fetch(URL);

promiseObject.then((response)=>{

    console.log(response);    //獲得接收到的數據

    let jsonPromise = response.json().then((data)=>{          //可將文字部分做成JSON物件
         console.log(data);
   });    
    
})
```

其中.json()是一個可以將data轉換成JSON格式的函數，其本身也是一個異步函數，故也會回傳一個promise物件。所以要再加一個.then()才能取出裡面的json物件。也可以改寫成:

```js
promiseObject
    .then( (response) => response.json( ) )
    .then( (data) => {
        console.log(data);
    });
```

### .catch()

.catch()函數是在調用當Promise物件狀態轉換為rejected時，會去調用的函數。如果將catch()添加調Promise Chain的末尾，那麼當任何異步函數調用失敗時都會調用它。如以下範例:

```js
let promiseObject = fetch(URL);   //錯誤或不存在的URL或者網路異常

promiseObject
    .then( (response) => response.json( ) )
    .then( (data) => {
        console.log(data);
    })
    .catch((e) => {
        console.log(promiseObject);   //顯示status:rejected
        console.log(e);   //顯示錯誤訊息
    });
```

## Combining Multiple Promise

當我們的操作由多個異步函數組成時，我們需要用到promise chaining，讓我們在開始下一個函數之前完成前一個函數。這種情況下，每個Promise都互相依賴。有時，我們需要所有Promise都被fulfilled，但它們並不相互依賴。在這種情況下，將它們全部一起啟動，然後在它們全部fulfilled時收到通知會更有效。JavaScript當中，提供了Promise.all()這個static method，它接受一個promisearray並返回一個promise。

```js
let p1 = fetch(URL1).then((res) => res.json());
let p2 = fetch(URL2).then((res) => res.json());

// 兩個請求同時發出，等「全部」完成才會進到 then
Promise.all([p1, p2])
    .then(([data1, data2]) => {    // 結果的順序和陣列的順序相同
        console.log(data1, data2);
    })
    .catch((e) => {                // 只要有一個失敗，就會直接進到 catch
        console.log(e);
    });
```

除了 `Promise.all()`，還有幾個常用的組合方式：

| 方法 | 何時完成 | 適合的情境 |
| --- | --- | --- |
| `Promise.all()` | 全部成功才成功；只要一個失敗就失敗 | 多個請求缺一不可，例如同時載入使用者與訂單 |
| `Promise.allSettled()` | 全部都結束（不論成功失敗）才完成，並回傳每一個的結果 | 想知道每個請求各自的下場，失敗的不影響其他 |
| `Promise.race()` | 第一個結束（成功或失敗）就完成 | 搭配計時器實作請求逾時 |
| `Promise.any()` | 第一個「成功」的就完成 | 同一份資料有多個來源，誰先到就用誰 |

## async / await

`.then()` 串得越長，程式碼就越像一條斜斜往右的階梯，錯誤處理也散在各處。**async / await** 是 Promise 的語法糖（syntactic sugar）：底層仍然是 Promise，只是讓非同步的程式碼讀起來像是一行接著一行的同步程式碼。

### 基本用法

同樣是「取得資料並顯示」，兩種寫法的比較：

```js
// Promise 鏈的寫法
function getUser() {
    return fetch(URL)
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
        });
}

// async / await 的寫法
async function getUser() {
    const response = await fetch(URL);    // 等 fetch 完成，直接拿到結果
    const data = await response.json();   // 等 json() 完成
    console.log(data);
}
```

使用上有三條規則：

- **async**：寫在函式前面，這個函式就**一定會回傳 Promise**。例如 `return 5` 會被包成「resolve 為 5 的 Promise」。
- **await**：寫在 Promise 前面，會等它變成 fulfilled，並把結果值直接交給你；如果變成 rejected，則會**拋出例外**（所以可以用 `try...catch` 接）。
- **await 只能用在 async 函式裡面**。在一般函式內使用會報語法錯誤。

箭頭函式與物件方法也可以加上 `async`：

```js
const getUser = async () => { /* ... */ };

const api = {
    async getUser() { /* ... */ },
};
```

### await 只暫停函式本身

`await` 暫停的只有「這個 async 函式」，並不會卡住整個頁面或後面的程式。函式在等待的期間，JavaScript 會先去執行其他的程式碼，等 Promise 完成後再回來繼續。

```js
async function run() {
    console.log('1 run 開始');
    await new Promise((resolve) => setTimeout(resolve, 1000));   // 等 1 秒
    console.log('3 一秒後，run 繼續執行');
}

run();
console.log('2 run() 之後的程式碼，不會被卡住');

//程式碼結果如下
//1 run 開始
//2 run() 之後的程式碼，不會被卡住
//3 一秒後，run 繼續執行
```

::: tip 為什麼 run() 之後的程式會先執行？
因為 `run()` 本身回傳的是 Promise。呼叫它之後，函式內遇到 `await` 就先讓出執行權，外面的 `console.log('2…')` 因此先跑。這也解釋了為什麼 async 函式的結果必須用 `.then()` 或在另一個 async 函式內 `await` 才拿得到。
:::

### 錯誤處理 try...catch

`await` 的 Promise 一旦失敗就會拋出例外，所以可以用熟悉的 `try...catch...finally` 統一處理，不必再接 `.catch()`：

```js
async function getUser(id) {
    try {
        const response = await fetch(`https://api.example.com/users/${id}`);

        if (!response.ok) {                          // 404、500 等狀態碼要自己檢查
            throw new Error(`HTTP ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('取得失敗：', error);
    } finally {
        console.log('不論成功或失敗都會執行');         // 例如關閉「載入中」動畫
    }
}
```

::: warning fetch 不會因為 404 或 500 而失敗
`fetch` 只有在「網路中斷、網址無法連線」這類情況才會 rejected；伺服器回傳 404、500 時，Promise 仍然是 fulfilled，只是 `response.ok` 為 `false`。所以一定要自己檢查 `response.ok` 或 `response.status`，詳見 [HTTP 狀態碼](/web-basics/internet-http-browser#常見的-http-status-codes)。
:::

### 循序與並行

連續寫多個 `await`，它們會**一個接一個**執行；如果這些請求彼此沒有依賴，就浪費了時間。這時要把它們一起發出，再用 `Promise.all()` 一起等：

```js
// 循序：總時間 = 兩個請求的時間相加
const user = await getUser();
const posts = await getPosts();

// 並行：同時發出，總時間 = 最慢的那一個
const [user2, posts2] = await Promise.all([getUser(), getPosts()]);
```

判斷的原則很單純：**後一個請求需要用到前一個的結果，就循序；彼此不相干，就並行。**

### 常見陷阱

**1. 忘記寫 await**

忘了 `await`，拿到的會是 Promise 物件，而不是你要的資料：

```js
async function demo() {
    const response = await fetch(URL);
    const data = response.json();    // ❌ 少了 await，data 是 Promise
    console.log(data);               // Promise { <pending> }
}
```

**2. 在 forEach 裡面使用 await**

`forEach` 不會等待 callback 裡的 Promise，所以迴圈外面的程式會先往下跑：

```js
// ❌ forEach 不會等待
ids.forEach(async (id) => {
    await getUser(id);
});

// ✅ 一個接一個（循序）：使用 for...of
for (const id of ids) {
    await getUser(id);
}

// ✅ 同時發出（並行）：map 產生 Promise 陣列，再用 Promise.all 等
await Promise.all(ids.map((id) => getUser(id)));
```

**3. 頂層 await**

在一般的 `<script>` 裡不能直接在最外層寫 `await`；但在 ES 模組（`<script type="module">` 或 `.mjs`）中可以：

```js
// 在 ES 模組的最外層
const response = await fetch(URL);
const data = await response.json();
```











## 推薦的函式庫

### 動畫函式庫

[GSAP](https://gsap.com/)



### 圖表函式庫

- [Chart.js](https://www.chartjs.org/)
- [D3.js](https://d3js.org/)



### 3D函式庫

[Three.js](https://threejs.org/)



### 地圖函式庫

[leaflet.js](https://leafletjs.com/)
