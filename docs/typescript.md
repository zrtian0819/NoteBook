# TypeScript🥑

## 介紹

![tsc封面](/img/tsc/01_tsc封面.png)

TypeScript 是一種由 Microsoft 開發的開源程式語言，它是 JavaScript 的一個超集。這意味著，任何合法的 JavaScript 程式碼都是合法的 TypeScript 程式碼。TypeScript 在 JavaScript 的基礎上添加了靜態型別系統，這使得開發者可以在編寫程式碼時就捕獲潛在的錯誤，提高程式碼的可讀性、可維護性和可靠性。

- 靜態型別系統：在編寫程式碼時就明確地指定變數、函數參數和返回值的型別，有助於防止運行時錯誤。
- 介面（Interface）： 定義物件的結構，確保物件具有特定的屬性和方法。
- 類別（Class）： 支持面向物件程式設計，可以創建類別、繼承和多型。
- 模組（Module）： 將程式碼分隔成不同的模組，提高程式碼的組織性和可重用性。
- 泛型（Generic）： 創建可重用的程式碼，適用於不同型別的資料。
- 裝飾器（Decorator）： 為類別、方法、屬性等添加額外的元數據。

### TypeScript的優勢

- 大型應用程式開發： TypeScript 的靜態型別系統和面向物件特性非常適合開發大型複雜的應用程式。
- 前端開發： TypeScript 可以與流行的前端框架（如 Angular、React、Vue）無縫集成，提高前端開發的效率和質量。
- 後端開發： TypeScript 可以用於 Node.js 後端開發，提供強大的型別檢查和編譯功能。
- 混合應用開發： TypeScript 可以用於開發混合應用程式，如 React Native。

## 開發環境的建立🚧

後續再新...

## 類型的宣告(與類型章節再合併整理)

### 型別註記

TypeScript 允許我們為變數指定型別，這有助於編譯器在編譯期間檢查型別是否匹配，避免運行時錯誤。

```ts
let age: number = 30; // 數字型別
let name: string = 'Alice'; // 字串型別
let isStudent: boolean = true; // 布林型別
```

### 型別推論

TypeScript 有強大的型別推論能力，在很多情況下，我們不需要顯式地指定型別，編譯器可以根據初始化的值自動推斷出變數的型別。

```ts
let message = 'Hello'; // 型別為 string
let count = 10; // 型別為 number
```

### 類別的定義

**基本類別**

Animal 類別定義了一個基礎的動物類別，它具有一個 name 屬性，並在建構函式 (constructor) 中初始化該屬性。此外，它還包含 move 方法，該方法可選擇性地接收一個 distance 數值參數，並在控制台中輸出動物移動的距離。這個類別可以作為其他類別的基礎，讓其子類別繼承並擴展功能。

```ts
class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  move(distance: number = 0) {
    console.log(`${this.name} moved ${distance} meters.`);
  }
}
```

**繼承與覆寫**

Dog 類別繼承 (extends) Animal 類別，表示 Dog 是 Animal 的一種。在 Dog 類別中，新增了一個 bark 方法，該方法在執行時會輸出 'Woof! Woof!'，模擬狗叫聲。當我們使用 new Dog('Buddy') 創建一個 Dog 物件時，可以呼叫 bark() 來讓狗叫，或使用 move(10) 來讓狗移動 10 公尺。這展示了繼承的概念，讓 Dog 類別能夠使用 Animal 的方法並擴展自己的功能。

```ts
class Dog extends Animal {
  bark() {
    console.log('Woof! Woof!');
  }
}

const dog = new Dog('Buddy');
dog.bark();
dog.move(10);
```

**存取修飾符（public, private, protected）**

Person 類別展示了 public、private 和 protected 三種存取修飾符的應用：

- public name: 這個屬性是公開的，任何地方都可以訪問與修改它。
- private age: 這個屬性只能在 Person 類別內部訪問，無法在類別外部或其子類別中存取。
- protected gender: 這個屬性只能在 Person 本身和其子類別中訪問，外部無法直接存取。

Employee 類別繼承了 Person，並且增加了一個 public jobTitle 屬性。它可以存取 protected 的 gender，並透過 getGender() 方法回傳該值，說明 protected 屬性可供子類別存取但不能從外部直接訪問。

```ts
class Person {
  public name: string; // 任何地方都可訪問
  private age: number; // 只有在類內部可訪問
  protected gender: string; // 只能在類及其子類內訪問

  constructor(name: string, age: number, gender: string) {
    this.name = name;
    this.age = age;
    this.gender = gender;
  }
}

class Employee extends Person {
  constructor(name: string, age: number, gender: string, public jobTitle: string) {
    super(name, age, gender);
  }

  getGender() {
    return this.gender; // 可以訪問 protected 屬性
  }
}
```

**存取器（getter / setter）**

Employee 類別示範了 getter 和 setter 的使用方式。它有一個私有屬性 \_salary，只能在類別內部訪問。get salary() 方法允許從外部讀取 \_salary，而 set salary(value: number) 方法允許修改 \_salary，但只有當新值大於 0 時才會更新，否則會拋出錯誤。這種方式可以保護數據，防止非法值被設定。

在範例中，我們創建了一個 Employee 物件 emp，初始薪資為 5000，並透過 console.log(emp.salary) 來讀取薪資，結果輸出 5000。接著，我們修改 emp.salary = 6000，成功更新薪資，展示了 getter 和 setter 的作用，即在確保數據安全的前提下，控制屬性的讀取和修改。

```ts
class Employee {
  private _salary: number;

  constructor(salary: number) {
    this._salary = salary;
  }

  get salary(): number {
    return this._salary;
  }

  set salary(value: number) {
    if (value > 0) {
      this._salary = value;
    } else {
      throw new Error('Salary must be positive.');
    }
  }
}

const emp = new Employee(5000);
console.log(emp.salary); // 5000
emp.salary = 6000; // 設定新的薪水
```

### 函數的型別宣告

在 TypeScript 中，函數不僅可以有參數，還可以明確地指定參數的型別和返回值的型別。這種做法稱為 函數型別宣告，它能大幅提升程式碼的可讀性，並讓 TypeScript 編譯器能更好地進行型別檢查。

```ts
// 函式型別的定義方式
let myFunction: (param1: type1, param2: type2) => returnType;
```

**範例**

```ts
function sum(a:number, b:number):number{
    return a+b
}

let result = sum(3, 5);
console.log(result); // 输出：8
```

這個範例展示了 TypeScript 如何使用型別來定義函數，提高程式碼的可靠性和可讀性。通過指定參數和返回值的型別，可以讓編譯器在編譯階段就發現潛在的錯誤，避免在運行時出現問題。

### 字面量的類型宣告

字面量類型 是一種非常特殊的型別，它將一個具體的值（字面量）本身作為一個型別。這意味著，被賦予這個型別的變數只能接受這個特定的值，不能是其他任何值。

**使用字面量的原因?**

- 提高程式碼的精確性： 能夠更精確地描述變數的值的範圍，減少潛在的錯誤。
- 增強型別檢查： 編譯器可以更嚴格地檢查變數的賦值是否正確。
- 改善程式碼可讀性： 明確地表示變數的可能值，讓程式碼更容易理解。

```ts
// 字符串字面量
let direction: 'up' | 'down' | 'left' | 'right' = 'up';
// 數字字面量
let statusCode: 200 | 404 | 500 = 200;
// 布林字面量
let isLoading: true | false = false;
```

## 類型

### 布林值(boolean)

表示真或假。

```ts
let isDone: boolean = false;
```

### 數字 (number)

表示整數或浮點數。

```ts
let decimal: number = 6; 
let hex: number = 0xf00d;
```

### 字串 (string)

表示文本。

```ts
let color: string = 'blue'; 
let fullName: string =Bob Bobbington;
```

### 任意型別 (any)

表示任意型別，但不建議使用。

```ts
let notSure: any = 4;
```

::: tip
如果我們不確定變數的型別，可以使用 any 型別，但這會關閉型別檢查，因此建議盡量避免使用。
:::

### 任意型別 (unknown)

在 TypeScript 中，unknown 是 比 any 更安全 的動態類型，表示變數的類型在編譯時是未知的，但需要進一步的類型判斷才能使用。

**unknown vs any**

- any：可以直接賦值給任何變數，TypeScript 不會進行型別檢查，容易造成錯誤。
- unknown：只能被賦值給 unknown 或 any，不能直接使用，需要額外的類型檢查才能操作。

**unknown 的使用範例**

```ts
let value: unknown;

value = 'Hello';
value = 42;
value = true;

// ❌ 不能直接執行這些操作
console.log(value.toUpperCase()); // Error: Object is of type 'unknown'
let num: number = value; // Error: Type 'unknown' is not assignable to type 'number'.
```

變數 value 被標記為 unknown，所以不能直接操作或賦值給其他確定類型的變數。要使用 unknown 的變數，必須先確認類型 (Type Narrowing)，例如 typeof 或 instanceof:

```ts
let value: unknown = 'Hello';

// ✅ 先進行類型檢查
if (typeof value === 'string') {
    console.log(value.toUpperCase()); // 成功：HELLO
}
```

透過 typeof value \=\=\= 'string'，TypeScript 確認 value 是字串，然後才能安全地使用 toUpperCase()。

**使用 assertion 斷言類型**

如果開發者 確定 unknown 變數的類型，可以使用 類型斷言 (as)：

```ts
let value: unknown = 'TypeScript';
let strLength: number = (value as string).length;
console.log(strLength); // 10
```

(value as string).length 告訴 TypeScript '我確定 value 是 string，請允許我使用 length'

::: tip
注意：使用 as 斷言時，必須確保類型正確，否則可能導致執行時錯誤。
:::

```ts
let value: unknown = 42;
console.log((value as string).toUpperCase()); // ❌ 會在執行時出錯！
```

**搭配 never 處理不可能的情況**

當 unknown 的值確定不應該被使用時，可以利用 never 來處理：

```ts
function assertNever(x: never): never {
    throw new Error('Unexpected value: ' + x);
}

function process(value: unknown) {
    if (typeof value === 'string') {
        console.log('It's a string:', value);
    } else if (typeof value === 'number') {
        console.log('It's a number:', value);
    } else {
        assertNever(value as never); // 強制 TypeScript 檢查所有可能情況
    }
}
```

assertNever() 確保 如果 value 的類型不符合已知的類型 (string 或 number)，就會拋出錯誤，讓 TypeScript 檢測可能的類型錯誤。

### 空值 (null 和 undefined)

表示變數沒有值。

```ts
let u: undefined = undefined; 
let n: null = null;
```

### 物件(Object)

在 TypeScript 中，我們通常 不會使用 Object 作為型別，而是選擇更具體的型別，如介面 (interface)、型別別名 (type) 或直接指定物件的結構。

**Object 型別過於寬鬆，無法獲得型別檢查**

當你宣告變數的型別為 Object，TypeScript 只會知道它是一個物件，但無法檢查內部的屬性。

```ts
let obj: Object = { name: 'Alice', age: 25 };

console.log(obj.name); // ❌ 報錯：Property 'name' does not exist on type 'Object'
```

**Object 無法限制屬性**

如果使用 Object，你無法指定物件的結構，因此 TypeScript 無法提供型別保護。

```ts
function printPerson(person: Object) {
    console.log(person.name); // ❌ 報錯：Property 'name' does not exist on type 'Object'
}

printPerson({ name: 'Bob', age: 30 });


function printPerson(person: Object) {
    console.log(person.name); // ❌ 報錯：Property 'name' does not exist on type 'Object'
}

printPerson({ name: 'Bob', age: 30 });
```

**Object 無法提供自動補全**

```ts
let obj: Object = { name: 'Charlie', age: 28 };
obj.name; // ❌ TypeScript 不知道 name 存不存在，無法自動補全


let obj: { name: string; age: number } = { name: 'Charlie', age: 28 };
console.log(obj.name); // ✅ 正確，不會報錯
```

**Object 無法使用方法 (Object ≠ {})**

Object 代表所有非 null 和 undefined 的值，但 TypeScript 並不認為 Object 就是一般物件 {}。

```ts
//TypeScript 不認為 obj 是 string，因此 toUpperCase() 不能用。
let obj: Object = { name: 'Daisy' };
obj.toUpperCase(); // ❌ 報錯：Property 'toUpperCase' does not exist on type 'Object'

let obj: string = 'Hello';
console.log(obj.toUpperCase()); // ✅ 正確
```

### 陣列 (array)

一組有序的值，有著以下兩種聲明方式：

```ts
let list1: number[];
list1 =  [1, 2, 3];    //✅

let list2: Array<number>
list2 =  [1, 2, 3];    //✅
```

### 元組 (tuple)

一種固定長度的陣列(效能較好)，其元素的型別和數量都是固定的。

```ts
let x: [string, number]; 
x = ['hello', 10];
```

### 列舉 (enum)

一組命名常量。

```ts
enum Color {Red, Green, Blue}
let c: Color = Color.Green;
```

### 介面(interface) ⭐

**定義物件結構**

介面定義了物件的結構，可以確保物件具有特定的屬性和方法。

```ts
interface Person {
    firstName: string;
    lastName: string;
}

let user: Person = {
    firstName: 'Jane',
    lastName: 'User'
};
```

**可選屬性（Optional Properties）**

```ts
interface User {
  name: string;
  age?: number; // 可選
}

let user: User = { name: 'Bob' }; // 不必提供 age
```

**readonly（唯讀屬性）**

```ts
interface Point {
  readonly x: number;
  readonly y: number;
}

let p: Point = { x: 10, y: 20 };
// p.x = 5; // 錯誤，x 為唯讀
```

定義物件的結構。如前節所提到的。

### 函數型別(Function Types)

在 TypeScript 中，我們可以使用函數型別來描述函數的結構，包括參數的型別以及返回值的型別。

```ts
let add: (x: number, y: number) => number;
add = function (a: number, b: number): number {
    return a + b;
};
```

### void

void 表示函數沒有返回值，通常用於只執行某些動作但不回傳結果的函數。

```ts
function logMessage(message: string): void {
    console.log(message);
}
```

### never

never 代表函數不會有返回值，常見於拋出錯誤或進入無窮迴圈的函數。

```ts
function throwError(message: string): never {
    throw new Error(message);
}
```

### null 和 undefined

null 和 undefined 是 TypeScript 的基本型別，表示變數可能沒有值。

```ts
let u: undefined = undefined;
let n: null = null;
```

### 聯合型別 (Union Types)

聯合型別允許變數擁有多種可能的型別，使用 | 來表示。

```ts
let value: string | number;
value = 'Hello';
value = 42;
```

### 交集型別 (intersection)

交集型別 (&) 允許變數同時擁有多個型別的屬性。

```ts
interface Person {
    name: string;
}
interface Employee {
    employeeId: number;
}
type EmployeePerson = Person & Employee;
let emp: EmployeePerson = { name: 'John', employeeId: 1234 };
```

### 字面量型別 (Literal Types)

字面量型別允許變數只能擁有特定的值，通常用於限定可選擇的範圍。

```ts
let direction: 'up' | 'down' | 'left' | 'right' = 'up';
```

### 型別別名 (Type Alias)

型別別名允許為複雜的型別定義一個簡短的名稱，提升可讀性與重用性。

```ts
type Point = {
    x: number;
    y: number;
};
let p: Point = { x: 10, y: 20 };
```

### 泛型 (Generics)⭐

泛型允許我們為函數、介面或類別提供靈活的型別，使其適應不同的資料類型。

**基本泛型函數**

```ts
function identity<T>(arg: T): T {
    return arg;
}
let output = identity<string>('Hello');
```

==泛型 (`<T>`)==

- T 是一個類型變數 (Type Variable)，代表一個未指定的類型。
- 當函式被呼叫時，T 會被具體的類型取代（例如 string、number、boolean 等）。

==函式定義(identity`<T>`(arg: T): T)==

- arg: T：參數 arg 的類型是 T。
- : T：表示該函式的回傳值型別也是 T。
- return arg;：回傳與輸入相同類型的值。

**泛型介面**

```ts
interface Box<T> {
  value: T;
}

let box: Box<number> = { value: 10 };
```

**泛型約束（Constraints）**

```ts
interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(arg: T): void {
  console.log(arg.length);
}

logLength(42); // ❌ 錯誤：數字沒有 length 屬性
logLength('Hello'); // ❌ 錯誤：字串沒有 length 屬性（字串不是物件
logLength({ length: 100, name: 'Alice' }); // ✅ 合法，因為有 length 屬性，這樣T就會被推導為:{ length: number; value: string; }
logLength({ length: 5 }); // ✅ 只要有 length 就可以
```

==泛型 (`<T>`)==

- T 是一個 未確定的型別，但它必須符合 Lengthwise 介面。
- T extends Lengthwise：這表示 T 必須是一個 擁有 length: number 屬性的物件。

==函式定義(identity`<T>`(arg: T): T)==

- arg: T：表示 arg 是 T 類型的值。
- console.log(arg.length);：因為 T 具有 length 屬性，所以可以安全地存取 arg.length 並輸出它的值。

### 索引型別 (Indexed Types)

索引型別允許我們從物件中擷取特定屬性的型別。

```ts
interface Person {
    name: string;
    age: number;
}
type PersonName = Person['name']; // 取得 name 屬性的型別
```


















