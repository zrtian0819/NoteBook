# Vue.js🚧

- [vue官方文檔](https://vuejs.org/)
- [尚硅谷禹神新版Vue3](https://www.youtube.com/watch?v=d5mrJfl6UWM&list=PLmOn9nNkQxJEnGM4Jf0liBcyedAtuQq-O)

## 介紹

![Vue](/img/vue/3_Vue.png)

Vue是一套用於構建用戶界面的 JavaScript 框架。它基於標準 HTML、CSS 和 JavaScript 構建，並提供了一套宣告式的、組件化的編程模型，幫助你高效地開發用戶界面。無論是簡單還是複雜的界面，Vue 都可以勝任。

::: info 本頁的學習脈絡
1. **建立專案與基礎**：專案怎麼建、單檔元件長什麼樣子。
2. **setup**：Vue3 組合式 API 的入口。
3. **響應式數據**：`ref`、`reactive`、`toRefs`，讓數據變動時畫面自動更新。
4. **計算與監視**：`computed`、`watch`、`watchEffect`，依賴數據產生新值或執行動作。
5. **元件的運作**：生命週期、模板引用、元件之間的通信。
6. **Pinia**：跨元件共用的狀態管理。
7. **Nuxt.js**：以 Vue 為基礎的全端框架。
:::

## 建立專案與基礎

### 創建方法

Vue3 官方推薦使用 Vite 新一代構建工具。其輕量快速能實現快速服務，支援 TypeScript、JSX、CSS，按需求編譯不用像 webpack 等待整個應用編譯完成。以下為使用 Vite 構建工具的創建命令。

```bash
npm create vue@latest
```

### 運行方法

```bash
npm run dev
```

終端機中使用此語法能夠像是 Live Server 一樣，開啟瀏覽器檢視所撰寫的網頁。

### main.js 或 main.ts 程式碼架構

```js
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
```

| 程式碼 | 說明 |
| --- | --- |
| `import { createApp } from 'vue'` | 從 Vue.js 框架中導入 `createApp` 函數。`createApp` 是 Vue 3 中用於創建應用程式實例的入口函數 |
| `import App from './App.vue'` | 從當前目錄下的 App.vue 文件中導入 `App` 組件。App.vue 通常是一個單文件組件，它包含了應用程式的根組件 |
| `createApp(App).mount('#app')` | 使用 `createApp` 創建一個新的 Vue 應用程式實例，並將 `App` 組件作為根組件，然後調用 `mount` 方法將應用程式掛載到 DOM 中的 `#app` 元素 |

### Vue 元件的基礎架構

一個 `.vue` 檔案就是一個「單文件組件」，把結構、邏輯、樣式放在同一個檔案中：

```vue
<template>
  <!--HTML-->
</template>

<script lang='ts'>
  // lang='ts' 代表使用 TS 語言；不寫則是 JS
  export default {      // 使用暴露才能在其他地方被 import
    name: 'App'
  }
</script>

<style>
  /*CSS*/
</style>
```

### 將 Vue 子元件引入 App.vue

[【极简Vue3】005 一个简单的效果](https://youtu.be/UgT78vtiKUo?si=N0jfj-GTOTUHZ2aL)

必須讓根元件認識子元件（以 Person.vue 為例），必須在根元件（App.vue）的 `<script></script>` 內撰寫以下語法：

```vue
<script lang='ts'>
import Person from './components/Person.vue'  // 引入元件

export default {
    name: 'App',   // 根元件名
    components: { Person }    // 註冊元件
}
</script>
```

- `'./components/Person.vue'`：告訴 App.vue（根元件）子元件從哪裡取用。
- `components: { Person }`：用來註冊子元件，多個子元件需要用逗號隔開。

這麼一來就可以在根元件的 `<template></template>` 中使用 `<Person/>` 來放入 Person 元件了！

```vue
<template>
    <Person/>  <!--使用子元件-->
</template>
```

## setup

setup 是 Vue3 中的一個新的配置項，值是一個函數，它是 Composition API（組合式 API）的表演舞台，組件中所用到的數據、方法、計算屬性、監視等等都配置在 setup 中，其有以下特點：

- setup 函數返回的對象中的內容可直接在模板中使用。
- setup 中訪問的 `this` 是 `undefined`。
- setup 會在 `beforeCreate` 之前調用，它是領先所有鉤子執行的。

```vue
<script lang='ts'>
import Person from './components/Person.vue'

export default {
    name: 'App',
    components: { Person },
    setup() {
      // 將數據、方法配置於此處

      return { }  // 將配置好的數據方法等放於 return 內交出去
    }
}
</script>
```

::: warning 不要混用 Vue2 與 Vue3 語法
Vue3 的語法中，其實還是可以撰寫 Vue2 的 `data()` 來配置數據或方法。其中 setup() 中寫的數據是可以被 Vue2 的 `data()` 讀取到的；但因為 setup() 比 data() 更早執行，所以 setup() 中是讀取不到 `data()` 的。為了避免混亂，建議 Vue3 語法不要跟 Vue2 語法混用。

```js
export default {
  data() {
    return {
      c: this.name   // 會讀取到 '張三'
    }
  },
  setup() {
    let name = '張三'
    return { name }
  }
}
```
:::

### setup 的語法糖

setup() 語法使用到的數據等資料在配置時都一定要使用 `return` 才能讓模板讀取，所以 Vue 官方提供了一個語法糖，能夠讓寫法變得更單純簡單。撰寫方法如下，我們需要另外寫一處 setup 的標籤，且內部不用再寫 `setup()` 和 `return`，直接寫數據和方法即可達到自動回傳數據到模板的功能。

```vue
<script lang='ts'>
export default {
    name: 'App'
}
</script>

<script lang='ts' setup>
    let a = 123

    function SayHello() {
        console.log('Hello')
    }
</script>
```

::: tip 語法糖也省了註冊元件
在 `<script setup>` 中，用 `import` 引入的元件可以直接在模板使用，不需要再寫 `components: { Person }` 註冊。
:::

### setup 定義元件名的插件

使用語法糖後，元件名稱需要另外寫一個 `<script>` 標籤。在尚硅谷中提供一個辦法，就是安裝插件。我們可以在終端機視窗中打以下安裝指令：

```bash
npm i vite-plugin-vue-setup-extend -D
```

並且必須在 vite.config.js 或 vite.config.ts 的檔案中新增兩行程式碼於以下位置：

```js
import VueSetupExtend from 'vite-plugin-vue-setup-extend'   // 引入插件

VueSetupExtend()   // 調用插件
```

```js
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'      // 新增，其中 VueSetupExtend 是自由取名的

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
      vue(),
      VueSetupExtend()   // 新增，追加調用
    ],
    resolve: {
      alias: {
          '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    }
})
```

完成以上步驟以後，我們就將以下程式碼：

```vue
<script lang='ts'>
export default {
    name: 'Person'
}
</script>

<script lang='ts' setup>

</script>
```

取代成以下程式碼：

```vue
<script lang='ts' setup name='Person'>

</script>
```

::: tip Vue 3.3 之後不用插件了
Vue 3.3 起內建了 `defineOptions`，直接寫在 `<script setup>` 裡就能定義元件名，不需要安裝插件：

```vue
<script lang='ts' setup>
defineOptions({ name: 'Person' })
</script>
```
:::

## 響應式數據

### ref()

[參考影片（YouTube）](https://youtu.be/t5XjTkbiSYE?si=AxDZJQLSpQoIgGxG)

`ref()` 是一個 Vue3 中可以定義基本類型的響應式數據的函數，其語法範例如下：

```vue
<script lang='ts' setup>
    import { ref } from 'vue'    // 引入 Vue 中的 ref 函數

    // let 響應式變數 = ref(初始值)  例如:
    let name = ref('張小天')
    let age = ref(18)
</script>
```

使用此語法時需要注意，若要在 JS 中操作數據，需要在數據後加 `.value`，但在 `<template>` 模板（以下稱模板）中卻不需要加 `.value`；對於 `let name = ref('張小天')` 來說，`name` 不是響應式的，`name.value` 才是響應式的。

```vue
<template>
    <h2>姓名:{{ name }}</h2>    <!-- 不需要加.value -->
</template>

<script lang='ts' setup>
    name.value = '張大天'    // 此處要加.value才能操作數據
</script>
```

`ref()` 其實也是可以在 Vue3 中定義物件類型的響應式數據的函數，但其最根本的程式碼仍舊會調用到 `reactive()` 讓物件成為響應式數據。

```js
let car = ref({brand:'賓士',price:100})
```

::: tip 整個物件換掉，仍然是響應式
若用 `ref()` 定義了物件，可以透過操作 `.value` 來更改數據，其物件仍然是響應式。

```js
let car = ref({brand:'賓士',price:100})

// 例如調用了以下函式數據仍然是響應式
function changeCar() {
    car.value = {brand:'BMW' , price:90}
}
```
:::

### reactive()

[參考影片（YouTube）](https://youtu.be/VdeQ0g0AV_g?si=EKb6xNIECkgVn5Pe)

`reactive()` 是一個 Vue3 中「只能」定義物件類型響應式數據的函數，其語法範例如下：

```vue
<script lang='ts' setup>
    import { reactive } from 'vue'    // 引入 Vue 中的 reactive 函數

    let car = reactive({brand:'奔馳',price:100})
    let games = reactive([
        {id:'aysdytfsatr01',name:'王者榮耀'},
        {id:'aysdytfsatr02',name:'原神'},
        {id:'aysdytfsatr03',name:'三國志'}
    ])

    // 方法
    function changePrice() {
      car.price += 10
      console.log(car.price)
    }

    function changeFirstGame() {
      games[0].name = '流星蝴蝶劍'
      console.log(games[0].name)
    }
</script>
```

此語法可以讓物件中每一層的數據都成為響應式的，並且在 JS 與模板中並不需要加上 `.value` 就可以操控數據。

::: warning 整個物件換掉，會失去響應式
若用 `reactive()` 定義了物件以後，把整個物件改掉，則會失去響應式功能。

```js
let car = reactive({brand:'賓士',price:100})

// 例如調用了以下函式去替換了整個物件，就會失去響應式功能，頁面也不會有任何反應
function changeCar() {
    car = {brand:'BMW' , price:90}
}
```
:::

我們可以透過 `Object.assign(原物件, 新物件)` 函數來重新指派物件。

```js
function changeCar() {
    // 其中 Object.assign(原物件, 指派的新物件)
    Object.assign(car, {brand:'賓士',price:100})
}
```

### ref() 與 reactive() 使用原則

- 若是需要一個基本類型的響應式數據，必須使用 `ref()`。
- 若是需要一個響應式物件，但其內部層級不深，`ref()`、`reactive()` 都可以使用。
- 若是需要一個響應式物件，層級較深，則推薦使用 `reactive()`。

![ref和reactive差異整理](/img/vue/7_ref和reactive差異整理.png)

### toRef 與 toRefs

[【极简Vue3】015 toRefs与toRef](https://youtu.be/a9QAmiVjlPI?si=553tkw7lrW341Yfx)

`toRef()` 和 `toRefs()` 是 Vue3 中的兩個特殊函數，都是把一個被定義的響應式物件解構放置於另外的變數，並且使其變數仍然維持響應式狀態。

例如以下範例利用 `toRefs()` 將 `person.name` 和 `person.age` 中的數據解構出來，並且用 `name` 和 `age` 變數放置解構出來的值，其中 `toRefs` 會將每個解構出來的值加上一層 `ref()` 使其維持在響應式狀態，`person.name` 與解構出來的 `name.value` 是連動的，`person.age` 與解構出來的 `age.value` 也是連動的。

```js
// toRef(物件變數, 物件中的屬性)，處理單一數據(不常用)。

import { reactive, toRef } from 'vue'

const info = reactive({
  name: 'Tony',
  greet: 'Hello',
})

// 複製 info 中的 greet 屬性並轉換為 ref
const rGreet = toRef(info, 'greet')

// 修改 rGreet 的值
const onChangeGreet = () => {
  rGreet.value = 'world!'
}
```

```js
// toRefs(物件變數)，處理多個數據(較常用)

import { reactive, toRefs } from 'vue'

// 數據
let person = reactive({
    name: '張小天',
    age: 18
})

let { name, age } = toRefs(person)

// 方法
function changeName() {
    name.value += '~'
    console.log(name.value, person.name)  // 兩數據得出的結果會一樣。
}
```

## 計算屬性 computed

[【极简Vue3】016 computed计算属性](https://youtu.be/9PhQoYMQjWw?si=-BUmF9vM1kC2Sf0I)

計算屬性（computed properties）是一個強大的功能，它允許你聲明一個依賴於其他響應式數據屬性的屬性，並且這個屬性的值會根據其依賴的數據變化而自動更新。以下為計算屬性的特點及尚硅谷示例：

- 計算屬性是基於其依賴關係進行緩存的，只有在其相關依賴發生改變時才會重新求值。
- 它通常用於處理一些複雜的邏輯，例如根據其他數據的變化來計算一個值。

```vue
<template>
    <div class='person'>
    姓：<input type='text' v-model='firstName'> <br>
    名：<input type='text' v-model='lastName'> <br>
    全名：<span>{{ fullName }}</span><br>
    </div>
</template>

<script lang='ts' setup name='Person'>
    import { ref, computed } from 'vue'     // 引入 computed

    let firstName = ref('zhang')
    let lastName = ref('san')

    // 定義為較複雜的計算並回傳
    let fullName = computed(() => {
        return firstName.value.slice(0,1).toUpperCase() + firstName.value.slice(1) + '-' + lastName.value
    })
</script>
```

### 如何直接更動計算屬性？

計算屬性通常只能讀不能改，但利用以下特殊方式可以將計算屬性的值做更動。

```js
let fullName = computed({
    get() {
        return firstName.value.slice(0,1).toUpperCase() + firstName.value.slice(1) + '-' + lastName.value
    },
    set(val) {    // 用 set 接收計算屬性被更改的觸發函數，並接收 val
        // 此處再利用客製方法將 val 去更動此計算屬性所依賴的響應式數據，計算屬性就會被更動
        const [first, last] = val.split('-')
        firstName.value = first
        lastName.value = last
    }
})
```

## 監視屬性 watch

Vue 中的監視屬性是一個強大的功能，用於監視數據的變化並執行相應的操作。以下為 Vue 的監視屬性能監視的四種數據。

```js
watch(監視的數據, 回調函數)
```

- `ref()` 定義的數據。
- `reactive()` 定義的數據。
- 函數回傳一個值（getter 函數）。
- 一個包含上述內容的陣列。

### 情況一：監視 ref 的基本類型數據

[【极简Vue3】017 watch监视 情况一](https://youtu.be/c2ZaqEyLVZI?si=O599YaKmK-EZZ_cr)

監視 `ref()` 定義的【基本類型數據】：直接寫數據名即可，監視的是其 `.value` 值的改變。

以下程式碼利用 `watch()` 能監視到 `sum` 當按下按鈕時發生的改變，並且回調函數可以接收到新數據（`newValue`）和舊數據（`oldValue`）；在此處監視的數據（此為 `sum`）是不需要加上 `.value` 的，這一點需要注意不然功能會無法正常運作。

```vue
<template>
  <div class='person'>
    <h1>情況一</h1>
    <h2>當前求和為:{{ sum }}</h2>
    <button @click='changeSum'>點我sum+1</button>
  </div>
</template>

<script lang='ts' setup name='Person'>
  import { ref, watch } from 'vue'

  // 數據
  let sum = ref(0)

  // 方法
  function changeSum() {
    sum.value += 1
  }

  // 監視
  watch(sum, (newValue, oldValue) => {
    console.log('sum變化了!', newValue, oldValue)
  })
</script>
```

**條件停止數據監視的方法**

延續上方範例，以下此方法可以在 `newValue` 被加到 10 的時候停止數據監視。

```js
// 監視
const stopWatch = watch(sum, (newValue, oldValue) => {
  console.log('sum變化了!', newValue, oldValue)

  if (newValue >= 10) {
    stopWatch()
  }
})
```

### 情況二：監視 ref 的物件類型數據

[【极简Vue3】018 watch监视 情况二](https://youtu.be/slSOx0xI-CY?si=Nl_UU_lIsWhJhDOS)

監視 `ref()` 定義的【物件類型數據】：監視的是物件的地址值，簡單來說以下情況只會監視 `person` 這個物件是否整體都被改變，只有第三個按鈕才會起作用。

```vue
<template>
  <div class='person'>
    <h1>情況二</h1>
    <h2>姓名:{{ person.name }}</h2>
    <h2>年齡:{{ person.age }}</h2>

    <button @click='changeName'>修改名字</button>
    <button @click='changeAge'>修改年齡</button>
    <button @click='changePerson'>修改整個人</button>
  </div>
</template>

<script lang='ts' setup name='Person'>
  import { ref, watch } from 'vue'

  // 數據
  let person = ref({
    name: '小天',
    age: 18,
  })

  // 方法
  function changeName() {
    person.value.name += '~'
  }
  function changeAge() {
    person.value.age += 1
  }
  function changePerson() {
    person.value = { name: '大天', age: 90 }
  }

  // 監視
  watch(person, (newValue, oldValue) => {
    console.log('person變化了!', newValue, oldValue)
  })
</script>
```

**深度監視和立即監視的方法**

若想監視物件內部的變化時，須手動開啟深度監視。如下方的方式添加第三個參數就可以監測到物件內部的值發生變化，並調用回調函數。

```js
watch(監視的數據, 回調函數, { deep: true })
```

如果想再加一功能，是讓頁面一載入就立即調用監視屬性內的回調函數的話，要再加上以下語法。`deep` 和 `immediate` 可按需求選擇使用，不寫的話此兩功能默認都是 `false`。

```js
watch(監視的數據, 回調函數,
    { deep: true, immediate: true }
)
```

::: tip newValue 與 oldValue
若修改的是 `ref` 定義的物件中的屬性，`newValue` 和 `oldValue` 所呈現的值會是同一個物件。若修改整個 `ref` 定義的物件，`newValue` 是新值，`oldValue` 是舊值，因為不是同一個物件了。
:::

### 情況三：監視 reactive 的物件類型數據

監視 `reactive()` 定義的【物件類型數據】：**預設就是深度監視**，而且無法關閉，所以不需要再加 `{ deep: true }`。修改物件裡任何一層的屬性都會觸發監視。

```js
let person = reactive({ name: '小天', age: 18 })

watch(person, (newValue, oldValue) => {
  console.log('person變化了!', newValue, oldValue)
})
```

::: tip 和 ref 的差異
`reactive` 的物件不論改的是哪個屬性，`newValue` 與 `oldValue` 都是同一個物件，所以舊值看不出來。另外，整個替換 `reactive` 物件會失去響應式（見上方 reactive 說明），所以也不會觸發監視。
:::

### 情況四：監視物件中的某個屬性

想監視 `ref` 或 `reactive` 定義的物件中的「某一個屬性」時，要把它寫成**函數（getter）**回傳該屬性：

```js
let person = reactive({
  name: '小天',
  age: 18,
  car: { c1: '賓士', c2: '寶馬' }
})

// 屬性是基本類型：寫成 getter 函數
watch(() => person.name, (newValue, oldValue) => {
  console.log('name變化了!', newValue, oldValue)
})

// 屬性是物件類型：同樣寫成 getter 函數，並加上 deep 才能監視到物件內部的變化
watch(() => person.car, (newValue, oldValue) => {
  console.log('car變化了!', newValue, oldValue)
}, { deep: true })
```

::: tip 小結
要監視的是物件裡的「屬性」，最好寫成函數。若該屬性是物件，函數形式只能監視到整個被換掉，要關注內部的變化就必須手動開啟 `deep`。
:::

### 情況五：同時監視多個數據

把要監視的內容放進陣列即可，陣列裡可以混合上面各種寫法：

```js
watch([() => person.name, () => person.car.c1], (newValue, oldValue) => {
  console.log('變化了!', newValue, oldValue)   // newValue、oldValue 都是陣列，順序與監視的陣列相同
})
```

## watchEffect

`watchEffect` 是 Vue 3 中的一個響應式 API，用於自動追踪響應式變量的變化並執行副作用（effect）。與傳統的 `watch` 方法不同，`watchEffect` 不需要明確地指出需要監視的變量，而是根據副作用函數內使用到的響應式變量進行自動追踪。

```js
import { ref, watchEffect } from 'vue'

const count = ref(0)

watchEffect(() => {
  console.log(`The count is: ${count.value}`)
})

count.value++  // 此時會觸發 watchEffect，打印出 'The count is: 1'
```

**另外一個範例**

[【极简Vue3】022 watchEffect](https://youtu.be/EZlN-rjN_Bo?si=i3KRtNZgVs044m_L)

需求：當水溫達到 60 度時，或水位達到 80cm 時，向伺服器發出請求。

```vue
<template>
  <div class='person'>
    <h2>需求:當水溫達到60度時，或水位達到80cm時，向伺服器發出請求</h2>
    <h2>當前水溫:{{ temp }}℃</h2>
    <h2>當前水位:{{ height }}cm</h2>
    <button @click='changeTemp'>水溫+10</button>
    <button @click='changeHeight'>水位+10</button>
  </div>
</template>

<script lang='ts' setup>
  import { ref, watch, watchEffect } from 'vue'

  // 數據
  let temp = ref(10)
  let height = ref(0)

  // 方法
  function changeTemp() {
    temp.value += 10
  }
  function changeHeight() {
    height.value += 10
  }

  // ⭐使用 watch 監視，缺點是要監視幾個就要寫幾個到陣列中。
  // watch([temp, height], (value) => {
  //   console.log(value)
  //   let [newTemp, newHeight] = value
  //   if (newTemp >= 60 || newHeight >= 80) {
  //     console.log('向伺服器發出請求')
  //   }
  // })

  // ⭐使用 watchEffect 監視，不用指定監視誰，函式內用到哪些響應式數據就自動追蹤哪些
  watchEffect(() => {
    if (temp.value >= 60 || height.value >= 80) {
      console.log('向伺服器發出請求')
    }
  })
</script>
```

### watch 與 watchEffect 的差異

| | `watch` | `watchEffect` |
| --- | --- | --- |
| 要監視的數據 | 需明確指定 | 不用指定，自動追蹤函式內用到的響應式數據 |
| 立即執行 | 預設不會，需加 `immediate: true` | 預設會立即執行一次 |
| 取得舊值 | 可以（`oldValue`） | 不行 |

## 生命週期

生命週期是指元件從「創建、掛載到畫面上、更新、一直到被移除」的整個過程，Vue 在每個階段都提供了鉤子（hook）函數，讓我們在特定時機執行程式。

這些生命週期鉤子可以在 `setup()` 函數中多次使用，它們會按照定義的順序依次執行。在使用 `<script setup>` 語法時，可以直接在頂層使用這些函數，不需要放在 `setup()` 函數內。

| 階段 | 鉤子 | 時機與用途 | 常用 |
| --- | --- | --- | --- |
| 創建 | `setup` | 元件實例創建時，比所有鉤子都早執行 | |
| 掛載 | `onBeforeMount` | 掛載到畫面之前 | |
| | `onMounted` | 掛載完成，已經可以取得 DOM；常用來發送請求、操作 DOM | ⭐ |
| 更新 | `onBeforeUpdate` | 數據改變、DOM 更新之前 | |
| | `onUpdated` | DOM 更新完成 | ⭐ |
| 卸載 | `onBeforeUnmount` | 元件卸載之前；常用來清除計時器、取消訂閱、移除事件監聽 | ⭐ |
| | `onUnmounted` | 卸載完成 | |

::: tip 與 Vue2 的名稱對照
Vue3 沒有 `beforeCreate`、`created`，因為 `setup` 已經取代它們的位置；`beforeDestroy`、`destroyed` 則改名為 `onBeforeUnmount`、`onUnmounted`。
:::

```vue
<script lang='ts' setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

let sum = ref(0)
let timer: number

onMounted(() => {
  // 元件掛載後開始每秒加 1
  timer = setInterval(() => {
    sum.value += 1
  }, 1000)
})

onBeforeUnmount(() => {
  // 元件卸載前記得清掉計時器，否則它會一直跑下去
  clearInterval(timer)
})
</script>
```

## 模板引用 ref

`ref` 屬性用於獲取 DOM 元素或 Vue 組件實例的引用。這在處理原生 DOM 操作或需要直接訪問組件方法時特別有用。在 Vue 3 中，可以使用 `ref` API 來創建一個響應式引用。

```vue
<template>
  <div ref='myDiv'>Hello, Vue!</div>
</template>

<script lang='ts' setup>
import { ref, onMounted } from 'vue'

const myDiv = ref(null)   // 變數名稱要和模板中 ref 屬性的值相同

onMounted(() => {
  console.log(myDiv.value)  // 掛載之後才能獲取到 DOM 元素的引用
})
</script>
```

在 Vue 中，其實是可以使用 `document.querySelector` 或者 `document.getElementById` 來獲取 DOM 元素的。但是，這種方式並不推薦，原因如下：

==破壞響應式系統== ==維護困難== ==生命週期管理== ==抽象化==

試想我們如果在許多元件配置到同名 id，如果同時引入這些含有同名 id 的元件，則應用就會出現不正確，所以建議利用 `ref` 將選擇 DOM 的方式交給 Vue 管理，才能避免錯誤。

## 元件通信

### Props：父傳子

`props` 是父組件向子組件傳遞數據的一種方式。在 Vue 中，父組件可以通過 props 屬性將數據傳遞給子組件，子組件則通過 `defineProps` 來接收這些數據。

```vue
<!--父元件-->
<template>
  <h1>父元件</h1>
  <h4>車子:{{ car }}</h4>
  <Child :car='car' />
</template>

<script lang='ts' setup>
import Child from './Child.vue'
import { ref } from 'vue'

let car = ref('Benz')
</script>
```

```vue
<!--子元件-->
<template>
  <h1>子元件</h1>
  <h4>父親的車:{{ car }}</h4>
</template>

<script lang='ts' setup>
defineProps(['car'])   // 陣列寫法：列出要接收的名稱即可
</script>
```

也可以用物件寫法，同時限定類型：

```vue
<script setup>
defineProps({
  message: String,
})
</script>
```

### Props 的重要特性

- 單向數據流：子組件不能直接修改從父組件接收到的 Props 值。如果子組件需要修改數據，應該觸發一個事件，讓父組件來更新數據。
- 類型檢查：Vue 可以對 Props 的類型進行檢查，確保傳遞的數據類型正確。
- 必填 Props：可以通過 `required: true` 讓 Props 成為必填。

```js
defineProps({
    message: {
        type: String,
        required: true
    }
})
```

- 預設值：可以為 Props 提供一個預設值。

```js
defineProps({
    count: {
        type: Number,
        default: 0
    }
})

// 陣列或物件的預設值，要用函式回傳
defineProps({
    options: {
        type: Object,
        default: () => ({
            color: 'blue',
            size: 'medium'
        })
    }
})
```

### 子傳父：傳遞函式

此方法其實是定義一函式在父元件，並將此函式傳遞給子元件讓其調用，調用時子元件會將欲傳遞的值傳入函式，進而讓父元件接收其值。

```vue
<!--父元件-->
<template>
  <h1>父元件</h1>
  <h4>車子:{{ car }}</h4>
  <h4 v-show='toy'>兒子給的玩具:{{ toy }}</h4>
  <Child :car='car' :sendToy='getToy' />
</template>

<script lang='ts' setup>
import Child from './Child.vue'
import { ref } from 'vue'

// 數據
let car = ref('Benz')
let toy = ref('')

// 方法
function getToy(value: string) {
  // console.log('父接收的值:', value)
  toy.value = value
}
</script>
```

```vue
<!--子元件-->
<template>
  <h1>子元件</h1>
  <h4>父親給的車:{{ car }}</h4>
  <h4>玩具:{{ toy }}</h4>
  <button @click='sendToy(toy)'>把玩具給父親按鈕</button>
</template>

<script lang='ts' setup>
import { ref } from 'vue'

// 數據
let toy = ref('變形金鋼')

defineProps(['car', 'sendToy'])
</script>
```

## Pinia

- [Vuex](https://vuex.vuejs.org/zh/#%E4%BB%80%E4%B9%88%E6%98%AF%E2%80%9C%E7%8A%B6%E6%80%81%E7%AE%A1%E7%90%86%E6%A8%A1%E5%BC%8F%E2%80%9D%EF%BC%9F)
- [Pinia](https://pinia.vuejs.org/zh/)

Props 只適合父子之間傳遞數據；當多個元件（特別是跨很多層）都需要共用同一份數據時，就適合交給狀態管理工具。Vue3 中建議使用 Pinia 狀態管理。

- 輕量化：Pinia 更加輕量且簡潔，API 設計更直觀，易於上手。
- Vue 3 原生支持：Pinia 是專為 Vue 3 設計的狀態管理解決方案，與 Composition API 完美搭配。
- 模組化設計：使用 Pinia 可以更靈活地組織和管理狀態模組。

### 安裝 Pinia

```bash
npm i pinia
```

### 環境建置

需要在根文件 main.ts 或 main.js 完成以下步驟：

1. 引入 pinia
2. 創建 pinia
3. 安裝 pinia

```js
// main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'    // 引入 pinia
import App from './App.vue'

const app = createApp(App)
const pinia = createPinia()    // 創建 Pinia

app.use(pinia)    // 安裝 pinia
app.mount('#app')
```

### 資料夾配置

```txt
src/
|-- stores/
|   |-- index.js (或 index.ts)
|   |-- moduleA.js (或 moduleA.ts)
|   |-- moduleB.js (或 moduleB.ts)
|-- components/
|-- views/
|-- App.vue
|-- main.js (或 main.ts)
```

### 儲存庫文件內部配置

`defineStore` 是 Pinia 中用來創建 Store 的核心函數。這個函數接受一組參數來定義 Store 的結構和行為。變數命名的方式建議使用「use」+「模組名」+「Store」小駝峰式命名。並且記得將其 `export` 導出，讓外部能夠使用。會使用到兩個參數：

- `id`：Store 的唯一標識符，用於引用和註冊這個 Store。
- `options`：包含狀態、行為等的配置對象。

其中我們會定義 `state`、`actions`、`getters` 函式分別定義 store 的初始狀態、狀態行為、計算屬性。以下是一些範例：

```js
// stores/moduleA.js
import { defineStore } from 'pinia'

export const useModuleAStore = defineStore('moduleA', {
  state: () => ({
    count: 0
  }),
  actions: {
    increment() {
      this.count++
    }
  }
})
```

```js
const useMainStore = defineStore('main', {
  state: () => ({
    counter: 0,
    userName: ''
  }),
  actions: {
    increment() {
      this.counter++
    },
    setUserName(name) {
      this.userName = name
    },
    async fetchUserData() {
      const data = await fetch('https://api.example.com/user')
      const json = await data.json()
      this.userName = json.name
    }
  },
  getters: {
    doubleCounter: (state) => state.counter * 2
  }
})
```

### 狀態管理的原則

#### 傾向交給狀態管理工具

- 全局狀態：如果數據是全局的，且需要在多個組件之間共享和同步，那麼存入 Pinia 是合適的選擇。例如，用戶認證狀態、主題設置等。
- 持久性需求：如果數據需要在頁面重新載入後保持，Pinia 可以與本地存儲（如 localStorage）結合使用，來保存這些狀態。例如，使用者偏好設置。
- 頻繁使用：如果數據在多個組件中被頻繁讀取和修改，使用 Pinia 可以減少重複代碼，並集中管理狀態變化。
- 非組件狀態：如果數據與特定組件無關，而是應用級別的狀態，Pinia 可以幫助更好地組織和管理這些數據。
- 性能需求：將大量或頻繁變動的數據存入 Pinia，可以提高應用性能，因為這樣可以減少不必要的組件重繪。

#### 不建議交給狀態管理工具

- 短生命週期狀態：如果數據僅在某一個組件內部使用，且生命週期短暫，則應直接在該組件內管理狀態。
- 臨時數據：如果數據是臨時的，不需要在多個組件間共享，可以直接在組件內部使用。
- 無需全局共享：如果數據僅與某些特定組件相關，而其他組件不需要訪問，則無需將其存入 Pinia。

### 從儲存庫中取出數據

例如我們想讀到 `useCountStore` 中的數據：

```js
// 元件中

// 先引入欲讀寫的儲存庫
import { useCountStore } from '@/store/count'

// 先將獲取的函式執行
const countStore = useCountStore()

// 獲取儲存庫中定義的 sum
console.log(countStore.sum)
```

### 修改數據的方式

假設我們定義一個儲存庫：

```js
// store/count.ts
import { defineStore } from 'pinia'

export const useCountStore = defineStore('count', {
    state() {
        return {
            sum: 6,
            school: '中原大學',
            address: '桃園',
        }
    },
    actions: {
        // 裡面可以放置多個方法，讓元件調用並執行動作
        increment(value) {
            console.log('increment被使用了', value)
            // this 是當前的 store
            this.sum += value
        },
    },
})
```

#### 方式一：直接修改數據

```js
// 元件中
import { useCountStore } from '@/store/count'
const countStore = useCountStore()

function add() {
    countStore.sum += 1
}
```

#### 方式二：使用 $patch 批量修改

```js
// 元件中
import { useCountStore } from '@/store/count'
const countStore = useCountStore()

function add() {
    // 如果用此修改方式會導致數據重複設定
    /*
    countStore.sum += 1
    countStore.school = '淡江大學'
    countStore.address = '新北'
    */

    // 使用 $patch 可以讓效能提升
    countStore.$patch({
        sum: 819,
        school: '淡江大學',
        address: '新北'
    })
}
```

#### 方式三：使用儲存庫中的 actions

```js
// 元件中
import { useCountStore } from '@/store/count'
const countStore = useCountStore()

function add() {
    // 傳入想增加的數字
    countStore.increment(n.value)
}
```

### 將儲存庫的數據解構：storeToRefs

`storeToRefs` 是 Pinia 中的一個實用工具函數，用來將 Store 的狀態和 getter 轉換為 Vue 組件中的 refs，這樣可以方便地在組件中使用和響應狀態變化。不會對方法進行包裹。

```js
import { storeToRefs } from 'pinia'

const countStore = useCountStore()
const { sum, school, address } = storeToRefs(countStore)
```

### 儲存庫中的 getters

類似 Vue 中的計算屬性，並且我們也可以直接在元件中使用這個衍伸的值。

```js
// store/count.ts
import { defineStore } from 'pinia'

export const useCountStore = defineStore('count', {
    state() {
        return {
            sum: 3,
            school: 'chungyuan',
            // ...
        }
    },
    actions: {
        // ...
    },
    getters: {
        bigSum(state) {
            return state.sum * 10
        },
        upperSchool(state) {
            return state.school.toUpperCase()
        }
    }
})
```

### 使用訂閱 $subscribe

在 Pinia 中，`$subscribe` 是一個強大的方法，用於監聽 Store 的變化。你可以使用 `$subscribe` 來執行一些自定義邏輯，比如將狀態變化保存到本地存儲，或者進行日誌記錄等。類似 Vue 中的監視屬性。假設我們有個 main 儲存庫：

```js
// store.js
import { defineStore } from 'pinia'

export const useSimpleStore = defineStore('simple', {
  state: () => ({
    message: 'Hello, World!'
  }),
  actions: {
    updateMessage(newMessage) {
      this.message = newMessage
    }
  }
})
```

```js
// 元件中
// 訂閱狀態變化
const store = useSimpleStore()

store.$subscribe((mutation, state) => {
  console.log(`變更類型: ${mutation.type}`)
  console.log(`變更負載: ${JSON.stringify(mutation.payload)}`)
  console.log(`當前狀態: ${JSON.stringify(state)}`)
})
```

回調函數會收到兩個參數：

| 參數 | 說明 |
| --- | --- |
| `mutation` | 描述此次狀態變更的細節。`type` 表示此次狀態變更的類型，例如對應於某個 action 的名稱；`payload` 表示此次狀態變更所攜帶的數據，例如 action 中傳遞的參數。當你在 Store 中調用 `increment` 方法並傳遞參數時，`mutation` 會記錄這次變更的相關信息 |
| `state` | 表示當前 Store 的狀態，是變更後的最新狀態。它包含了 Store 中的所有狀態變量，可以用來檢查或操作當前的應用狀態，確保應用的狀態是預期的 |

### Pinia 儲存庫的組合式寫法

此寫法將上方 getters 內容提及的選項式寫法改為使用組合式寫法：

```ts
// store/count.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCountStore = defineStore('count', () => {
  // 定義狀態
  const sum = ref(3)
  const school = ref('chungyuan')

  // 定義行為
  function increment(value: number) {
    sum.value += value
  }

  // 定義計算屬性
  const bigSum = computed(() => sum.value * 10)
  const upperSchool = computed(() => school.value.toUpperCase())

  return {
    sum,
    school,
    increment,
    bigSum,
    upperSchool,
  }
})
```

## Nuxt.js

![Nuxt3](/img/vue/4_Nuxt3.jpg)

::: info 資料來源
部分內容取自於 Udemy：從零開始學 Nuxt．只要 5 小時就能快速入門．無痛從 Vue 轉換成 Nuxt。
:::

Nuxt.js 是一個基於 Vue.js 的框架，旨在簡化和增強現代化、功能豐富的 web 應用程式構建過程。

### 特色

**伺服器端渲染與 SEO**

Nuxt.js 最大的特點之一是支持伺服器端渲染（SSR），這意味著在伺服器端預先生成 HTML，然後再送到客戶端。這不僅提升了首屏加載速度，還有助於搜尋引擎優化（SEO），使網站更容易被搜尋引擎索引。

**支持靜態網站生成**

除了伺服器端渲染，Nuxt.js 也支持靜態網站生成（SSG），允許開發者在構建過程中預先生成靜態頁面。這種方式適用於內容相對穩定的網站，如部落格和文檔網站，提供卓越的使用者體驗同時減少伺服器負擔。Nuxt.js 的模組生態系統豐富，包含如 Axios、PWA、Google Analytics 等各種實用功能，使得開發者可以快速擴展應用程式的功能。

**佈局與中介軟體**

Nuxt.js 還提供了靈活的佈局和中介軟體設置。開發者可以定義全域佈局和中介軟體，這有助於保持項目結構的清晰和易維護。自動化路由生成則是 Nuxt.js 的另一個亮點，只需在特定文件夾內添加檔案即可自動生成對應的路由，大大簡化了路由管理。

**自動重載頁面**

對於開發者來說，Nuxt.js 提供了極為友好的開發環境。例如，它支援熱重載功能，開發過程中修改代碼後會自動重載頁面，極大地提高了開發效率。此外，Nuxt.js 提供了強大的指令行工具（如 `nuxi`），幫助開發者快速啟動新專案。透過 Nuxt.js，開發者還可以輕鬆整合後端服務，構建全端應用。

### 建立 Nuxt 專案

```bash
npx nuxi@latest init nuxt-app
```

在終端機透過上述指令我們可以建立 Nuxt 專案，其中 `latest` 是確保 nuxi 是最新的版本。`init` 則是初始化專案，專案名稱是 `nuxt-app`。安裝完成後我們會看到資料分層如下，其中 app.vue 是專案的進入點。

![初始專案資料夾](/img/vue/0_初始專案資料夾.png)

我們必須安裝以下延伸套件，才會有錯誤檢查的效果。

![套件安裝](/img/vue/1_套件安裝.png)

### Nuxt 3 的目錄結構

| 目錄 | 說明 |
| --- | --- |
| `.nuxt/` | 由 Nuxt.js 自動生成的目錄，包含應用的編譯代碼。你通常不需要手動修改這個目錄中的內容 |
| `assets/` | 放置樣式表（CSS）、圖片等資源。這些資源會經過打包工具處理 |
| `components/` | 存放 Vue 組件的地方，可在頁面和其他組件中復用。**自動載入**：Nuxt 會自動載入這個目錄中的元件，你可以在頁面或其他組件中直接使用，而不需要每次都進行 `import` |
| `composables/` | 存放可重用的邏輯代碼（Composition API），在使用 Vue 3 時特別有用。放在這個目錄下的檔案也會被 Nuxt **自動載入**，放置的函式通常有使用到 Vue 的組合式 API 或具有回傳或修改響應式的狀態 |
| `layouts/` | 定義應用的佈局。佈局是包含導航和頁腳等固定部分的框架，頁面內容會在其中渲染 |
| `middleware/` | 定義應用的中介軟體。中介軟體在請求到達頁面組件之前執行，可用於驗證、重定向等 |
| `pages/` | 存放應用的頁面。每個 `.vue` 文件自動變成路由對應的一個頁面，且基於文件結構生成路由配置。Nuxt 3 將自動整合 Vue Router，並會依據目錄及檔案的結構規則來自動產生相對應的路由，這也是 Nuxt 3 產生路由的方式之一 |
| `plugins/` | Nuxt 3 會自動載入 plugins 目錄作為插件來使用 |
| `public/` | 放置靜態文件的目錄，這些文件可以直接通過根 URL 訪問，例如 `/favicon.ico`。有別於 `assets/`，這裡的檔案不經過打包處理，檔名也不會改變 |
| `server/` | 存放伺服器端代碼和 API 路由，用於構建伺服器端應用或 API |
| `utils/` | 存放一些實用工具函式，這些函數可在整個應用中共用。通常放置無狀態的純函式 |

### 設定檔

| 檔案 | 說明 |
| --- | --- |
| `app.vue` | Nuxt 3 的預設入口元件 |
| `app.config.ts` | 提供了服務運作時暴露給客戶端使用的設定，因此請不要在 app.config.ts 中添加任何機密或敏感的資訊 |
| `nuxt.config.ts` | Nuxt 專案的主要設定檔 |

### 自動載入

**Nuxt 3 的常用元件與函數**

Nuxt 3 的自動導入功能使得常用元件和函數的使用更加方便。例如，所有放置在 components 目錄中的 Vue 組件都會自動註冊，因此你可以在頁面或其他組件中直接使用它們，而不需要每次都進行 import。此外，Nuxt 3 還提供了一些常用的內建函數如 `useFetch` 和 `useAsyncData`，這些函數可以自動導入並使用，簡化了數據抓取和異步操作的過程。

**Vue 3 的 API**

在 Nuxt 3 中，Vue 3 的 Composition API 和其他新特性被無縫集成。這意味著當你在 composables 目錄中定義可重用的邏輯時，這些函數會自動被導入並在需要的地方使用。這個目錄自動載入機制確保了你的代碼保持清潔和模組化，提升了開發效率和代碼可維護性。

**基於目錄的自動載入**

Nuxt 3 最強大的特性之一是基於目錄的自動載入。這包括組件、頁面、插件等都可以通過特定的目錄結構自動進行導入和設定。例如，任何放置在 plugins 目錄中的插件都會自動在應用啟動時被加載，無需額外配置。這大大簡化了開發流程，使專案結構更加直觀和易於管理。

**關閉自動載入的方法**

只要在專案目錄下的 nuxt.config.ts 檔案內把 `autoImport` 的屬性值改為 `false` 就可以關閉自動載入。

```js
export default defineNuxtConfig({
    imports: {
        autoImport: false
    }
})
```

### 約定式路由

在 Nuxt 3 中如果要建立路由頁面，我們必須建立一個 `pages/` 目錄，內層建立一個 index.vue 就為此專案的首頁。

![首頁](/img/vue/2_首頁.png)

Nuxt 3 中我們需要在 app.vue 檔案當中使用 `<NuxtPage />` 來顯示我們建立的路由頁面如下。

```vue
<template>
    <div>
        <NuxtPage />   <!-- 載入 pages 內的路由 -->
    </div>
</template>
```

#### 基本路由

```txt
pages/
  index.vue         -> /
  about.vue         -> /about
  contact.vue       -> /contact
```

#### 巢狀路由

```txt
pages/
  posts/
    index.vue       -> /posts
    create.vue      -> /posts/create
    [id].vue        -> /posts/123 (動態路由)
```

#### 動態路由

```txt
pages/
  users/
    [id].vue        -> /users/1, /users/2 等
    [username].vue  -> /users/john, /users/mary 等
```

#### 多層動態路由

```txt
pages/
  categories/
    [category]/
      [id].vue      -> /categories/electronics/123
```

#### 捕捉所有路由

```txt
pages/
  [...slug].vue     -> 匹配所有未定義的路由
```

假設我們有一個頁面是配置在 `pages/catch-all/[...slug].vue`，其內容如下，我們可以利用 JS 解構出參數，如此一來當我們訪問的路徑為 `localhost:xxxx/catch-all/Joe/Steven/Jill`，則畫面會渲染出一個陣列 `['Joe','Steven','Jill']`，以此類推。

```vue
<template>
    <div>{{ slug }}</div>
</template>

<script setup>
    const route = useRoute()
    const { slug } = route.params    // 將 slug 解構出來
</script>
```

#### 404 NOT FOUND

我們可以將頁面配置在 `pages/[...slug].vue`，網址列輸入一個不存在的路由，則都會導向這個 slug 頁面。另外我們可以透過以下方式將狀態碼也一併設為 404。

```vue
<script setup>
    setResponseStatus(404)
</script>
```

#### 更複雜的動態路由

![更複雜的動態路由](/img/vue/5_更複雜的動態路由.png)

假設我們如上圖新增了更複雜的導頁網址。我們可以如此新增以下框選的部分，來接收 NuxtLink 要前往的特定路由。請再仔細觀察對應的關係。相信聰明的你一下就看懂！

![列出指定類別的頁面](/img/vue/6_列出指定類別的頁面.png)

### 導頁元件

`<NuxtLink>` 是 Nuxt 提供的路由元件，用來處理客戶端導航。`to` 的屬性值可以指定導航目標。

```html
<NuxtLink to='/about'>關於</NuxtLink>
<NuxtLink :to="{ path: '/users', query: { id: 123 } }">用戶</NuxtLink>
```

**高級用法**

```html
<!-- 外部連結 -->
<NuxtLink to='https://nuxt.com' external>Nuxt</NuxtLink>

<!-- 動態路由 -->
<NuxtLink :to='`/posts/${post.id}`'>{{ post.title }}</NuxtLink>

<!-- 客製化激活樣式 -->
<NuxtLink to='/about' active-class='active' exact-active-class='exact'>關於</NuxtLink>
```
