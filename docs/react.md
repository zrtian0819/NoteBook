# React.js🚧

## 介紹

React 是由 Facebook（現為 Meta）開發並維護的一個用於構建使用者介面的 JavaScript 庫。它最常用於構建單頁應用（SPA），以及處理複雜的 UI 組件和狀態管理。React 的核心概念是組件化設計，讓開發者能夠將 UI 分解成獨立、可重用的組件，使得應用程式結構更加模組化和易於維護。

### 主要特點

**組件化**

React 的應用是由小的、獨立的組件構成的。每個組件可以封裝自己的狀態和邏輯，組件之間可以像積木一樣組合形成更大的 UI。組件化的優勢在於模組化開發，方便重用，並且使代碼維護更加簡單。

**虛擬 DOM**

React 使用虛擬 DOM（Virtual DOM）技術來提高應用的性能。虛擬 DOM 是在內存中的一個輕量級副本，當狀態變更時，React 會更新虛擬 DOM，並只將必要的更改同步到真實的 DOM 中，減少了不必要的 DOM 操作，從而提升性能。

**單向數據流**

React 採用單向數據流，即數據從父組件傳遞到子組件。這樣可以使數據流更加清晰，便於追蹤數據如何隨著應用的變化而變化，從而避免了傳統雙向數據綁定帶來的複雜性。

**聲明式 UI**

React 的設計理念是聲明式，即開發者只需要關注應該「呈現」的內容，而不必手動處理 DOM 更新。React 會根據狀態的改變自動更新 UI。

**JSX 語法**

JSX 是 React 的一種語法擴展，允許在 JavaScript 中直接書寫 HTML 樣式的語法。這讓 UI 的表達更加直觀，並且可以直接與 JavaScript 邏輯進行互動。

### 創建React專案

React 通常與 create-react-app 一起使用，這是官方提供的構建工具，可以快速搭建 React 項目

```bash
npx create-react-app my-app
cd my-app
npm start
```

## JSX語法

==直觀性== ==可組合性== ==提升開發效率==

JSX（JavaScript XML）是一種用來在 React 中編寫 HTML 樣式語法的擴展語法。它允許你在 JavaScript 代碼中寫類似 HTML 的標記，讓編寫 React 元件時更加直觀。

### 轉換器

==HTML TO JSX== [🔗](https://transform.tools/html-to-jsx)



### 範例

```jsx
function Welcome() {
  return <h1>歡迎來到 React 世界！</h1>;
}
```

```jsx
import React from 'react';
import ReactDOM from 'react-dom';

function App() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>This is a simple React app.</p>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));
```

以上這段代碼定義了一個簡單的 App 組件，返回了一個包含標題和段落的 JSX 模板，並將這個組件渲染到 DOM 中的 #root 元素上。

### Fragment

React 要求每個元件的返回值只能有一個根元素，因此開發者通常會使用 `<div>` 等元素來包裹多個子元素。然而，這樣會在 DOM 結構中增加不必要的節點，可能會影響性能或造成無意的樣式問題。使用 Fragment 可以避免這種情況。

```jsx
return (
  <>
    <h1>標題</h1>
    <p>這是一段描述文字</p>
  </>
);
```

## 套用CSS





## 條件式渲染

有時候你的 component 會需要根據不同的條件來顯示不同的內容。在 React 中，你可以使用 JavaScript 中 if 陳述式、&& 以及 ? : 運算子等語法來根據條件 render 不同的 JSX。

### Truthy & Falsy

首先我們要先了解，在 JavaScript 中，Truthy 和 Falsy 是用來描述在布林值上下文中被視為 true 或 false 的值。

![Truthy and Falsy](/img/react/01_Truthy-and-Falsy.png)

### if/else 陳述式🚧



### 三元運算符🚧



### 邏輯運算符🚧



## useState🚧

useState 是 React 中的一個 Hook，用來在函式型元件中管理狀態。它讓你能夠在函式元件內定義和使用狀態，而不需要轉換為 class 元件。

```jsx
const [state, setState] = useState(initialValue);

/*
useState 接受一個初始值作為參數，返回一個狀態值和一個更新狀態的函數。

state 是當前狀態的值。
setState 是用來更新狀態的函數。
initialValue 是狀態的初始值。
*/
```

### 範例

**計數器**

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);  // 初始值為 0

  return (
    <div>
      <p>計數: {count}</p>
      <button onClick={() => setCount(count + 1)}>增加計數</button>
    </div>
  );
}
```

**切換狀態（布林值）**

```jsx
import { useState } from 'react';

function Toggle() {
  const [isOn, setIsOn] = useState(false);  // 初始值為 false

  return (
    <div>
      <p>狀態: {isOn ? '開啟' : '關閉'}</p>
      <button onClick={() => setIsOn(!isOn)}>切換</button>
    </div>
  );
}
```

**管理字串狀態**

```jsx
import { useState } from 'react';

function InputComponent() {
  const [text, setText] = useState('');  // 初始值為空字串

  return (
    <div>
      <input
        type='text'
        value={text}
        onChange={(e) => setText(e.target.value)}  // 每次輸入更新狀態
      />
      <p>輸入的文字: {text}</p>
    </div>
  );
}
```

**管理物件狀態**

```jsx
import { useState } from 'react';

function Profile() {
  const [profile, setProfile] = useState({ name: 'Alice', age: 25 });

  const updateAge = () => {
    setProfile({ ...profile, age: profile.age + 1 });  // 使用展開運算符更新部分狀態
  };

  return (
    <div>
      <p>姓名: {profile.name}</p>
      <p>年齡: {profile.age}</p>
      <button onClick={updateAge}>增加年齡</button>
    </div>
  );
}

//這裡使用了展開運算符 ... 來更新物件中的某個屬性，並保持其他屬性的值不變。
```

::: tip
useState 是用來在函式元件內部定義狀態的工具。<br>每當你使用 setState 函數更新狀態時，React 會重新渲染元件並顯示最新的狀態值。<br>狀態可以是任何類型，如數字、字串、布林值、物件、陣列等。
:::

## useEffect

useEffect 是 React 中的一個 Hook，允許你在函式型元件中執行副作用（如資料請求、訂閱、DOM 操作等）。它相當於 class 元件中的 componentDidMount、componentDidUpdate 和 componentWillUnmount 的組合。

```jsx
useEffect( function , array )

/*
第一個參數：一個函數，會在元件渲染後執行。

第二個參數（可選）：一個依賴項陣列，指定何時重新執行這個副作用函數。
如果沒有提供依賴項，useEffect 在每次渲染後都會執行。
如果依賴項為空陣列，則只在元件首次渲染時執行一次。
*/
```

### 範例

**只在元件渲染時執行（相當於 componentDidMount）**

```jsx
import { useEffect } from 'react';

function MyComponent() {
  useEffect(() => {
    console.log('元件已掛載');
  }, []);  // 空依賴陣列，表示只在元件掛載時執行

  return <div>我的元件</div>;
}
```

**依賴某個狀態更新（相當於 componentDidUpdate）**

```jsx
import { useState, useEffect } from 'react';

function MyComponent() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(`當前計數是 ${count}`);
  }, [count]);  // 依賴 count，當 count 改變時執行

  return (
    <div>
      <p>計數: {count}</p>
      <button onClick={() => setCount(count + 1)}>增加計數</button>
    </div>
  );
}
```

**清理副作用（相當於 componentWillUnmount）**

```jsx
//有時需要在元件卸載或某些狀態更新時清理副作用，例如取消訂閱或清理定時器。
import { useEffect } from 'react';

function TimerComponent() {
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('每秒運行一次');
    }, 1000);

    // 返回一個函數作為清理副作用的邏輯
    return () => {
      clearInterval(timer);
      console.log('計時器已清除');
    };
  }, []);  // 空依賴陣列，表示只在元件掛載和卸載時執行

  return <div>計時器元件</div>;
}
```

**進行資料請求**

```jsx
import { useState, useEffect } from 'react';

function DataFetchingComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then((response) => response.json())
      .then((data) => setData(data));

  }, []);  // 空依賴陣列，表示只在元件掛載時進行一次資料請求

  return (
    <div>
      {data ? <h3>{data.title}</h3> : <p>載入中...</p>}
    </div>
  );
}
```

::: tip
useEffect 可以讓你在函式型元件中方便地處理副作用。<br>可選的依賴項陣列決定了副作用的執行時機。<br>返回清理函數可以處理副作用的清理工作（例如定時器、訂閱）。
:::

## Props













## useContext🚧
























