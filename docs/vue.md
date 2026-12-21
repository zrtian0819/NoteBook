# Vue.js🚧

==vue官方文檔== [🔗](https://vuejs.org/) ==尚硅谷禹神新版Vue3== [🔗](https://www.youtube.com/watch?v=d5mrJfl6UWM&list=PLmOn9nNkQxJEnGM4Jf0liBcyedAtuQq-O)

## 介紹

![Vue](/img/vue/3_Vue.png)

Vue是一套用於構建用戶界面的 JavaScript 框架。它基於標準 HTML、CSS 和 JavaScript 構建，並提供了一套宣告式的、組件化的編程模型，幫助你高效地開發用戶界面。無論是簡單還是複雜的界面，Vue 都可以勝任。

## Vue3 創建與配置

### 創建方法

Vue3官方推薦使用Vite新一代構建工具。其輕量快速能實現快速服務，支援TypeScript、JSX、CSS，按需求編譯不用像webpack等待整個應用編譯完成。以下為使用vite構建工具的創建命令。

```bash
npm create vue@latest
```

### 運行方法

```bash
npm run dev
```

終端機中使用此語法能夠像是go live一樣，開啟瀏覽器檢視所撰寫的網頁。

### main.js或main.ts程式碼架構

```js
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
```

1\. import { createApp } from 'vue'：這行程式碼從 Vue.js 框架中導入了 createApp 函數。createApp 是 Vue 3 中用於創建應用程式實例的入口函數。

2\. import App from './App.vue'：這行程式碼從當前目錄下的 App.vue 文件中導入了 App 組件。App.vue 通常是一個單文件組件，它包含了應用程式的根組件。

3\. createApp(App).mount('#app')：這行程式碼首先使用 createApp 函數創建了一個新的 Vue 應用程式實例，並將 App 組件作為根組件。然後，它調用了 mount 方法將應用程式掛載到 DOM 中的 #app 元素。

### Vue元件的基礎架構

```vue
<template>
  <!--HTML-->
</template>

 <script lang='ts'>   //lang='ts'代表使用ts語言
  //JS或TS
    export default {      //使用暴露才能在其他地方被import
        name:'App'
    }
</script> 

<style>
  /*CSS*/
</style>
```

### 將Vue子元件(components)引入App.vue

==【极简Vue3】005 一个简单的效果== [🔗](https://youtu.be/UgT78vtiKUo?si=N0jfj-GTOTUHZ2aL)

必須讓根元件認識子元件(以Person.vue為例)，必須在根元件(App.vue)的`<script></script>`內撰寫以下語法:

```vue
<script>
import Person from '/components/Person.vue'  //引入元件

export default {
    name:'App',   //根元件名
    components:{ Person }    //註冊元件
}
</script>
```

其中 '/components/Person.vue' 是告訴 App.vue(根元件) 子元件從哪裡取用。 components:{ Person }則是用來註冊子元件，多個子元件需要用逗號隔開。這麼一來就可以在根元件的`<template></template>`中使用`<Person/>`來放入Person元件了!

```vue
<template>
    <Person/>  <!--使用子元件-->
</template>
```

## setup

setup 是 Vue3中的一個新的配置項，值是一個函數，它是Components API 組合式API的表演舞台，組件中所用到的 數據、方法、計算屬性、監視等等都配置在setup中，其有以下特點:

- setup 函數返回的對象中的內容可直接在模板中使用。
- setup 中訪問的this是undefined。
- setup 會在beforeCreate之前調用，他是領先所有鉤子執行的。

```vue
<script>
export default {
    name:'App',
    components:{ Person }
    setup( ){
      //將數據、方法配置於此處

       return{  } //將配置好的數據方法等放於return內交出去   
    } 
}
</script>
```

Vue3的語法中，其實還是可以撰寫Vue2的語法data()來配置數據或方法等數據，其中setup()中寫的數據是可以利用Vue2中寫的data()讀取到的，由此可知，setup()比data()配置的還更早，所以Vue3的setup()語法中是讀取不到data()的；故建議Vue3語法不要跟Vue2語法混用。

```js
data( ){
    return{
        c: this.name  //會讀取到張三
    },

setup( ){
    let name = '張三'
}
```

### 🍬setup的語法糖

setup( )語法使用到的數據等資料在配置時都一定要使用 return 才能讓模板讀取，所以Vue官方提供了一個語法糖，能夠讓寫法變得更單純簡單。撰寫方法如下，我們須要另外寫一處setup的標籤，且內部不用再寫setup()和return，直接寫數據和方法即可達到自動回傳數據到模板的功能。

```vue
<script>
export default {
    name:'App',
    components:{ Person }
}
</script>

<script lang='ts' setup>
    let a = 123

    function SayHello( ){
        console.log( 'Hello' )
    } 
</script>
```

### 🪄setup定義元件名的插件

在尚硅谷中提供一辦法，就是安裝插件。我們可以在終端機視窗中打以下安裝指令:

```bash
npm i vite-plugin-vue-setup-extend -D
```

並且必須在vite.config.js或vite.config.ts的檔案中新增兩行程式碼於以下位置:

```js
import VueSetupExtend from 'vite-plugin-vue-setup-extend'   //引入插件

 VueSetupExtend()   //調用插件
```

```js
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'      //新增，其中VueSetupExtend是自由取名的

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
      vue(),
      VueSetupExtend()   //新增，追加調用
    ],
    resolve: {
      alias: {
          @': fileURLToPath(new URL('./src', import.meta.url))
      }
    }
})
```

完成以上步驟以後，我們就將以下程式碼:

```vue
<script>
export default {
    name:'Person',
}
</script>

<script lang='ts' setup>

</script>
```

取代成以下程式碼:

```vue
<script lang='ts' setup name='Person'>

<script>
```

## 配置響應式數據

### ref( )

[🔗](https://youtu.be/t5XjTkbiSYE?si=AxDZJQLSpQoIgGxG)

ref()是一個Vue3中可以定義基本類型的響應式數據的函數，其語法範例如下:

```vue
<script>
    import { ref } from 'vue'    //引入Vue中的ref函數


    //let 響應式變數 = ref(初始值)  例如:
    let name = ref('張小天')
    let age = ref(18)
</script>
```

使用此語法時須要注意，若要在JS中操作數據，需要在數據後加.value，但在`<template>`模板(以下稱模板)中卻不需要加.value；對於let name = ref('張小天')來說，name不是響應式的，name.value才是響應式的。

```vue
<template>
    <h2>姓名:{{ name }}</h2>    <!-- 不需要加.value -->
</template>


<script>
    name.value = '張大天'    //此處要加.value才能操作數據
</script>
```

ref()其實也是可以在Vue3中定義物件類型的響應式數據的函數，但其最根本的程式碼仍舊會調用到reactive()讓物件成為響應式數據。

```js
let car = ref({brand:'賓士',price:100})
```

==😮若用ref( )定義了物件以後可以透過操作.value來更改數據，其物件仍然是響應式。==

```js
let car = ref({brand:'賓士',price:100})

//例如調用了以下函式數據仍然式響應式
function changeCar( ){
    car.value = {brand:'BMW' , price:90}
}
```

### reactive( )

[🔗](https://youtu.be/VdeQ0g0AV_g?si=EKb6xNIECkgVn5Pe)

reactive()是一個Vue3中「只能」定義物件類型響應式數據的函數，其語法範例如下:

```vue
<script>
    import {reactive} from 'vue'    //引入Vue中的reactive函數

    let car =reactive({brand:'奔馳',price:100})
    let games = reactive([
        {id:'aysdytfsatr01',name:'王者榮耀'},
        {id:'aysdytfsatr02',name:'原神'},
        {id:'aysdytfsatr03',name:'三國志'}
    ])

    // 方法
    function changePrice(){
      car.price += 10
      console.log(car.price)
    }

    function changeFirstGame(){
      games[0].name = '流星蝴蝶劍'
      console.log(games[0].name)
    }
</script>
```

此語法可以讓物件中每一層的數據都成為響應式的，並且在JS與模板中並不須要加上.value就可以操控數據。

==😮若用reactive( )定義了物件以後，若把整個物件改掉，則會失去響應式功能。==

```js
let car = reactive({brand:'賓士',price:100})

//例如調用了以下函式去替換了整個物件，就會失去響應式功能，頁面也不會有任何反應
function changeCar( ){
    car = {brand:'BMW' , price:90}
}
```

我們可以透過Object.assign(原物件,新物件)函數來重新指派物件。

```js
function changeCar( ){
    //其中Object.assign(原物件,指派的新物件)
    Object.assign(car,{brand:'賓士',price:100})
}
```

### 🔔ref( ) 與 reactive( ) 使用原則

- 若是需要一個基本類型的響應式數據，必須使用ref()。
- 若是需要一個響應式物件，但其內部層級不深，ref(),reactive()都可以使用。
- 若是需要一個響應式物件，層級較深，則推薦使用reactive()。

![ref和reactive差異整理](/img/vue/7_ref和reactive差異整理.png)

## toRef 與 toRefs

==【极简Vue3】015 toRefs与toRef== [🔗](https://youtu.be/a9QAmiVjlPI?si=553tkw7lrW341Yfx)

toRef( )和toRefs( )是Vue3中的兩個特殊函數，都是把一個被定義的響應式物件解構放置於另外的變數，並且使其變數仍然維持響應式狀態。例如以下範例利用toRefs( )將person.name和person.age中的數據解構出來，並且用name和age變數放置解構出來的值，其中toRefs會將每個解構出來的值加上一層ref( )使其維持在響應是狀態，person.name與解構出來的name.value是連動的，person.age與解構出來的age.value也是連動的。

```js
//toRef(物件變數,物件中的屬性)，處理單一數據(不常用)。

import { reactive, toRef } from 'vue';

const info = reactive({
  name: 'Tony',
  greet: 'Hello',
});

// 複製 info 中的 greet 屬性並轉換為 ref
const rGreet = toRef(info, 'greet');

// 修改 rGreet 的值
const onChangeGreet = () => {
  rGreet.value = 'world!';
};
```

```js
//toRefs(物件變數)，處理多個數據(較常用)

import {reactive, toRefs} from 'vue'

//數據
let person = reactive(
    name:'張小天 ' ,
    age: 18
}

let {name, age} = toRefs(person)

// 方法
function changeName(){
    name.value += '~'
    console.log(name. value, person.name)  //兩數據得出的結果會一樣。
}
```

## 計算屬性(computed)

==【极简Vue3】016 computed计算属性== [🔗](https://youtu.be/9PhQoYMQjWw?si=-BUmF9vM1kC2Sf0I)

計算屬性(computed properties)是一個強大的功能，它允許你聲明一個依賴於其他響應式數據屬性的屬性，並且這個屬性的值會根據其依賴的數據變化而自動更新。以下為計算屬性的特點及尚硅谷示例：

**1\. 計算屬性是基於其依賴關係進行緩存的，只有在其相關依賴發生改變時才會重新求值。**

**2\. 它通常用於處理一些複雜的邏輯，例如根據其他數據的變化來計算一個值。**

```vue
<template>
    <div class='person'>
    姓：<input type='text' v-model='firstName'> <br>
    名：<input type='text' v-model='lastName'> <br>
    全名：<span>{{ fullName }}</span><br>
    </div>
</template>

<script lang='ts' setup name='Person'>
    import {ref, computed} from 'vue'     //引入computed

    let firstName = ref('zhang')
    let lastName = ref('san')

    let fullName = computed(()=>{
        return firstName. value. slice(0,1). toUpperCase() + firstName.value.slice(1)   //定義為較複雜的計算並回傳
    }

</script>
```

### 如何直接更動計算屬性?

計算屬性通常只能讀寫不能改動，但利用以下特殊方式可以將計算屬性的值做更動。

```js
    let fullName = computed({
        get( ){
             return firstName. value. slice(0,1). toUpperCase() + firstName.value.slice(1)
        },
        set( val ){    //用set接收計算屬性被更改的觸發函數，並接收val

              //此處再利用客製方法將val去更動此計算屬性所依賴的響應式數據，計算屬性就會被更動

        }
    })
```

## 監視屬性(watch)

Vue中的監視屬性是一個強大的功能，用於監視數據的變化並執行相應的操作。以下為Vue的監視屬性能監視的四種數據。

```js
watch(監視的數據,回調函數)
```

- ref()定義的數據。
- reactive()定義的數據。
- 函數回傳一個值。
- 一個包含上述內容的陣列。

### 🐻情況一



==【极简Vue3】017 watch监视 情况一== [🔗](https://youtu.be/c2ZaqEyLVZI?si=O599YaKmK-EZZ_cr)

監視ref()定義的【基本類型數據】:直接寫數據名即可，監視的是其Value值的改變。以下程式碼利用watch()能監視到sum當按下按鈕時發生的改變，並且回調函數可以接收到新數據(newValue)和舊數據(oldValue)；在此處監視的數據(此為sum)是不需要加上.value的，這一點須要注意不然功能會無法正常運作。

```html
<templatete>
  <div class='person'>
    <h1>情況一</h1>
    <h2>當前求和為:{{ sum }}</h2>
    <button @click='changeSum'>點我sum+1</button>
  </div>
</templatete>

<script lang='ts' setup name=''person'>
  import {ref,watch} from 'vue'

  //數據
  let sum =ref(0)

  //方法
  function changeSum(){
    sum.value +=1
  }

  //監視
  watch(sum, (newValue,oldValue)=>{
    console.log('sum變化了!',newValue,oldValue);
  })
</script>
```

### 條件停止數據監視的方法

延續上方範例，以下此方法可以在newValue被加到10的時候停止數據監視。

```js
//監視
const stopWatch = watch(sum, (newValue,oldValue)=>{
  console.log('sum變化了!',newValue,oldValue);

  if(newValue >= 10){
    stopWatch()
  }
})
```

### 🐻情況二



==【极简Vue3】018 watch监视 情况二== [🔗](https://youtu.be/slSOx0xI-CY?si=Nl_UU_lIsWhJhDOS)

監視ref()定義的【物件類型數據】:監視的是物件的地址值，簡單來說以下情況只會監視person這個物件是否整體都被改變，只有第三個按鈕才會起作用。

```html
<templatete>
  <div class='person'>
    <h1>情況二</h1>
    <h2>姓名:{{ person.name }}</h2>
    <h2>年齡:{{ person.age }}</h2>

    <button @click='changeName'>修改名字</button>
    <button @click='changeAge'>修改年齡</button>
    <button @click='changePerson'>修改整個人</button>
  </div>
</templatete>

<script lang='ts' setup name=''person'>
  import { ref, watch } from 'vue';

  //數據
  let person = ref({
    name: '小天',
    age: 18,
  });

  //方法
  function chanegeName() {
    person.value.name += '~';
  }
  function chanegeAge() {
    person.value.age += 1;
  }
  function chanegePerson() {
    person.value = { name: '大天', age: 90 };
  }

  //監視
  watch(person, (newValue, oldValue) => {
    console.log('person變化了!', newValue, oldValue);
  });
</script>
```

### 深度監視和立即監視的方法

若想監視物件內部的變化時，須手動開啟深度監視。如下方的方式添加第三個參數就可以監測到物件內部的值發生變化，並調用回調函數。

```js
watch(監視的數據,回調函數,{deep:true})
```

如果想再加一功能，是讓頁面一載入就立即調用監視屬性內的回調函數的話，要再加上以下語法。deep和immediate可按需求選擇使用，不寫的話此兩功能默認都是false。

```js
watch(監視的數據,回調函數,
    {deep:true,immediate:true}
)
```

::: tip
若修改的是ref定義的物件中的屬性，newValue和oldValue所呈現的值會是同一個物件。若修改整個ref定義的物件，newValue是新值，oldValue是舊值，因為不是同一個物件了。
:::

### 🐻情況三

## watchEffect

watchEffect 是 Vue 3 中的一個響應式 API，用於自動追踪響應式變量的變化並執行副作用（effect）。與傳統的 watch 方法不同，watchEffect 不需要明確地指出需要監視的變量，而是根據副作用函數內使用到的響應式變量進行自動追踪。

**範例**

```js
import { ref, watchEffect } from 'vue';

const count = ref(0);

watchEffect(() => {
  console.log(`The count is: ${count.value}`);
});

count.value++; // 此時會觸發 watchEffect，打印出 'The count is: 1'
```

**另外一個範例**

==【极简Vue3】022 watchEffect== [🔗](https://youtu.be/EZlN-rjN_Bo?si=i3KRtNZgVs044m_L)

```html
<!--(template)-->
<div class='person'>
	<h2>需求:當水溫達到60度時，或水位達到80cm時，向伺服器發出請求</h2>
	<h2>當前水溫:{{temp}}℃</h2>
	<h2>當前水位:{{height}}cm</h2>
	<button @click='changeTemp'>水溫+10</button>
	<button @click='changeHeight'>水位+10</button>
</div>
```

```js
//(js)
import { ref, watch, watchEffect } from 'vue';

//數據
let temp = ref(10);
let height = ref(0);

//方法
function changeTemp() {
	temp.value += 10;
}
function changeHeight() {
	height.value += 10;
}

//⭐使用watch監視，缺點是要監視幾個就要寫幾個到陣列中。
// watch([temp,height], (value) => {
// 	console.log(value);
// 	let [newTemp, newHeight] = value;
// 	if (newTemp >= 60 || newHeight >= 80) {
// 		console.log('向伺服器發出請求');
// 	}
// });

//⭐使用watchEffect監視，缺點是要監視幾個就要寫幾個到陣列中
watchEffect(() => {
	if (temp.value >= 60 || height.value >= 80) {
		console.log('向伺服器發出請求');
	}
});
```

## ref

ref 屬性用於獲取 DOM 元素或 Vue 組件實例的引用。這在處理原生 DOM 操作或需要直接訪問組件方法時特別有用。在 Vue 3 中，可以使用 ref API 來創建一個響應式引用。

```vue
<template>
  <div ref='myDiv'>Hello, Vue!</div>
</template>

<script>
import { ref, onMounted } from 'vue';

export default {
  setup() {
    const myDiv = ref(null);

    onMounted(() => {
      console.log(myDiv.value); // 獲取到 DOM 元素的引用
    });

    return {
      myDiv,
    };
  },
};
</script>
```

在 Vue 中，其實是可以使用 document.querySelector 或者 document.getElementById 來獲取 DOM 元素的。但是，這種方式並不推薦，原因如下：

==破壞響應式系統== ==維護困難== ==生命週期管理== ==抽象化==

試想我們如果在許多元件配置到同名id，如果同時引入這些含有同名id的原件，則應用就會出現不正確，所以建議利用ref將選擇dom的方式交給Vue管理，才能避免錯誤。

## Props

==數據傳遞==

props 是父組件向子組件傳遞數據的一種方式。在 Vue 中，父組件可以通過 props 屬性將數據傳遞給子組件，子組件則通過 props 定義來接收這些數據。

```vue
<!--父元件-->
<template>
  <ChildComponent :message='greeting' />
</template>

<script setup>
const greeting = 'Hello, world!'
</script>
```

```vue
<!--子元件-->
<template>
  <p>{{ message }}</p>
</template>

<script setup>
defineProps({
  message: String,
})
</script>
```

### Props 的重要特性

- 單向數據流： 子組件不能直接修改從父組件接收到的 Props 值。如果子組件需要修改數據，應該觸發一個事件，讓父組件來更新數據。
- 類型檢查： Vue 可以對 Props 的類型進行檢查，確保傳遞的數據類型正確。
- 必填 Props： 可以通過 required: true 讓 Props 成為必填。

```js
defineProps({
    message: {
        type: String,
        required: true
    }
})
```

- 預設值： 可以為 Props 提供一個預設值。

```js
defineProps({
    count: {
        type: Number,
        default: 0
    }
})

//陣列或物件的預設值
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

## 生命週期

這些生命週期鉤子可以在 setup() 函數中多次使用，它們會按照定義的順序依次執行。在使用 `<script setup>` 語法時，可以直接在頂層使用這些函數，不需要放在 setup() 函數內。

- 創建(created)
- 掛載(mounted)
- 更新(updated)
- 銷毀(destroyed)

### 創建

**setup**



### 掛載

**onBeforeMount()**



**onMounted()⭐**



### 更新

**onBeforeUpdate()**



**onUpdated()⭐**



### 卸載

**onBeforeUnmount()⭐**



**onUnmounted()**



































































## Pinia

==Vuex== [🔗](https://vuex.vuejs.org/zh/#%E4%BB%80%E4%B9%88%E6%98%AF%E2%80%9C%E7%8A%B6%E6%80%81%E7%AE%A1%E7%90%86%E6%A8%A1%E5%BC%8F%E2%80%9D%EF%BC%9F) ==Pinia== [🔗](https://pinia.vuejs.org/zh/)

Vue3中建議使用Pinia狀態管理。

- 輕量化：Pinia 更加輕量且簡潔，API 設計更直觀，易於上手。
- Vue 3 原生支持：Pinia 是專為 Vue 3 設計的狀態管理解決方案，與 Composition API 完美搭配。
- 模組化設計：使用 Pinia 可以更靈活地組織和管理狀態模組。

### 安裝pinia

```bash
npm i pinia
```

### 環境建置

需要再根文件main.ts或main.js完成以下步驟:

- 1.引入pinia
- 2.創建pinia
- 3.安裝pinia

```js
// main.js
import { createApp } from 'vue';
import { createPinia } from 'pinia';    //引入pinia
import App from './App.vue';

const app = createApp(App);
const pinia = createPinia();    //創建Pinia

app.use(pinia);    //安裝pinia
app.mount('#app');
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

defineStore 是 Pinia 中用來創建 Store 的核心函數。這個函數接受一組參數來定義 Store 的結構和行為。變數命名的方式建議使用「use」 +「模組名」+「Store」小駝峰式命名。並且記得將其export導出，讓外部能夠使用。會使用到兩個參數:

- id：Store 的唯一標識符，用於引用和註冊這個 Store。
- options：包含狀態、行為等的配置對象。

其中我們會定義state、actions、getters函式分別定義store的初始狀態、狀態行為、計算屬性。以下式一些範例：

```js
// stores/moduleA.js
import { defineStore } from 'pinia';
export const useModuleAStore = defineStore('moduleA', {
  state: () => ({
    count: 0
  }),
  actions: {
    increment() {
      this.count++;
    }
  }
});
```

```js
const useMainStore = defineStore('main', {
  state: () => ({
    counter: 0,
    userName: ''
  }),
  actions: {
    increment() {
      this.counter++;
    },
    setUserName(name) {
      this.userName = name;
    },
    async fetchUserData() {
      const data = await fetch('https://api.example.com/user');
      const json = await data.json();
      this.userName = json.name;
    }
  },
  getters: {
    doubleCounter: (state) => state.counter * 2
  }
});
```

### 狀態管理的原則

**傾向交給狀態管理工具的原則**

- 全局狀態： 如果數據是全局的，且需要在多個組件之間共享和同步，那麼存入 Pinia 是合適的選擇。例如，用戶認證狀態、主題設置等。
- 持久性需求： 如果數據需要在頁面重新載入後保持，Pinia 可以與本地存儲（如 localStorage）結合使用，來保存這些狀態。例如，使用者偏好設置。
- 頻繁使用： 如果數據在多個組件中被頻繁讀取和修改，使用 Pinia 可以減少重複代碼，並集中管理狀態變化。
- 非組件狀態： 如果數據與特定組件無關，而是應用級別的狀態，Pinia 可以幫助更好地組織和管理這些數據。
- 性能需求： 將大量或頻繁變動的數據存入 Pinia，可以提高應用性能，因為這樣可以減少不必要的組件重繪。

**不建議交給狀態管理工具的情況**

- 短生命週期狀態： 如果數據僅在某一個組件內部使用，且生命週期短暫，則應直接在該組件內管理狀態。
- 臨時數據： 如果數據是臨時的，不需要在多個組件間共享，可以直接在組件內部使用。
- 無需全局共享： 如果數據僅與某些特定組件相關，而其他組件不需要訪問，則無需將其存入 Pinia。

### 從儲存庫中取出數據

例如我們想讀到useCountStore中的數據：

```js
//元件中

//先引入欲讀寫的儲存庫
import { useCountStore } from '@/store/count'

//先將獲取的函式執行
const countStore = useCountStore()

//獲取儲存庫中定義的sum
console.log(countStore.sum)
```

### 修改數據的方式

假設我們定義一個儲存庫

```js
//store/count.ts
import { defineStore } from 'pinia';

export const useCountStore = defineStore('count', {
    state() {
        return {
            sum: 6,
            school: '中原大學',
            address: '桃園',
    };
},
    actions: {
    //裡面可以放置多個方法，讓元件調用並執行動作
            increment(value) {
            console.log('increment被使用了', value);
            //this是當前的store
            this.sum += value
            },
    },
});
```

- 1.直接修改數據

```js
//元件中
import { useCountStore } from '@/store/count'
const countStore = useCountStore()

function add(){
    countStore.sum += 1
}
```

- 2.使用$patch批量修改

```js
//元件中

import { useCountStore } from '@/store/count'
const countStore = useCountStore()

function add(){
    //如果用此修改方式會導致數據重複設定
    /*
    countStore.sum += 1
    countStore.school = '淡江大學'
    countStore.school = '新北'
    */

    //使用patch可以讓效能提升
    countStore.$patch({
        sum: 819
        school: '淡江大學'
        address: '新北'
    })
}
```

- 3.使用儲存庫中的actions

```js
//元件中

import { useCountStore } from '@/store/count'
const countStore = useCountStore()

function add(){
    //傳入想增加的數字
    countStore.increment(n.value)
}
```

### 將儲存庫的數據解構「storeToRefs」

storeToRefs 是 Pinia 中的一個實用工具函數，用來將 Store 的狀態和 getter 轉換為 Vue 組件中的 refs，這樣可以方便地在組件中使用和響應狀態變化。不會對方法進行包裹

```js
import { storeToRefs } from 'pinia'

const countStore = useCountStore()
const { sum,school,address } = storeToRefs(countStore)
```

### 儲存庫中的「getters」

類似vue中的計算屬性，並且我們也可以直接在元件中使用這個衍伸的值。

```js
//store/count.ts
import { defineStore } from 'pinia';

export const useCountStore = defineStore('count', {
    state() {
        sum:3,
        school: 'chungyuan',
        //...
    },
    actions: {
//...
    },
    getters:{
        bigSum(state){
            return state.sum*10
    },
        upperSchool(state){
            return state.school.toUpperCase()
    }
}
});
```

### 使用訂閱 $subscribe

在 Pinia 中，$subscribe 是一個強大的方法，用於監聽 Store 的變化。你可以使用 $subscribe 來執行一些自定義邏輯，比如將狀態變化保存到本地存儲，或者進行日誌記錄等。類似Vue中的監視屬性。假設我們有個main儲存庫:

```js
// store.js
import { defineStore } from 'pinia';

export const useSimpleStore = defineStore('simple', {
  state: () => ({
    message: 'Hello, World!'
  }),
  actions: {
    updateMessage(newMessage) {
      this.message = newMessage;
    }
  }
});
```

```js
//元件中
//訂閱狀態變化
const store = useSimpleStore();

store.$subscribe((mutation, state) => {
  console.log(`變更類型: ${mutation.type}`);
  console.log(`變更負載: ${JSON.stringify(mutation.payload)}`);
  console.log(`當前狀態: ${JSON.stringify(state)}`);
});
```

- mutation:描述此次狀態變更的細節，包括變更的類型和負載（payload）。

type：表示此次狀態變更的類型。例如，對應於某個 action 的名稱。payload：表示此次狀態變更所攜帶的數據。例如，action 中傳遞的參數。當你在 Store 中調用 increment 方法並傳遞參數時，mutation 會記錄這次變更的相關信息。

- state:表示當前 Store 的狀態。這是變更後的最新狀態。

state 包含了 Store 中的所有狀態變量，可以用來檢查或操作當前的應用狀態。你可以使用 state 來查看每次變更後的 Store 狀態，確保應用的狀態是預期的。

### pinia儲存庫的組合式寫法

此寫法將上方的getters內容提及的選項式寫法改為使用組合式寫法:

```ts
// store/count.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useCountStore = defineStore('count', () => {
  // 定義狀態
  const sum = ref(3);
  const school = ref('chungyuan');
  
  // 定義行為
  function increment(value: number) {
    sum.value += value;
  }

  // 定義計算屬性
  const bigSum = computed(() => sum.value * 10);
  const upperSchool = computed(() => school.value.toUpperCase());

  return {
    sum,
    school,
    increment,
    bigSum,
    upperSchool,
  };
});
```

## 組件通信

### props

**子元件接收父元件傳遞的數據方法**

```vue
//父元件
<template>
    <h1>父元件</h1>
    <h4>{{car}}</h4>
    <Child :car='car' />
</template>

<script lang='ts' name='Father'>
    import Child from './Child.vue';
    import { ref } from 'vue';

    let car = ref('Benz');
</script>
```

```vue
//子元件
<template>
    <h1>子元件</h1>
    <h4>父親的車:{{car}}</h4>
</template>

<script lang='ts' name='Child'>
    defineProps(['car']);
</script>
```

**父元件接收子元件傳遞的數據方法**

此方法其實是定義一函式在父元件，並將此函式傳遞給子元件讓其調用，調用時子元件會將將欲傳遞的值傳入函式，進而讓父元件接收其值。

```vue
//父元件
<template>
    <h1>父元件</h1>
    <h4>車子:{{car}}</h4>
    <h4 v-show='toy'>兒子給的玩具:{{toy}}</h4>
    <Child :car='car' :sendToy='getToy' />
</template>

<script lang='ts' name='Father'>
    import Child from './Child.vue';
    import { ref } from 'vue';
    
    //數據
    let car = ref('Benz');
    let toy = ref('')
    //方法
    function getToy(value:string){
        //console.log('父接收的值:',value)
        toy.value = value
    }
</script>
```

```vue
//子元件
<template>
    <h1>子元件</h1>
    <h4>父親給的車:{{car}}</h4>
    <h4>玩具:{{toy}}</h4>
    <button @click='sendToy(toy)'>把玩具給父親按鈕</button>
</template>

<script lang='ts' name='Child'>
    import { ref } from 'vue';

    //數據
    let toy = ref('變形金鋼')
    
    defineProps(['car', 'sendToy']);
</script>
```

























## Nuxt.js

![Nuxt3](/img/vue/4_Nuxt3.jpg)

部分內容取自於Udemy:從零開始學 Nuxt．只要 5 小時就能快速入門．無痛從 Vue 轉換成 Nuxt。

**伺服器端渲染&SEO**

Nuxt.js是一個基於 Vue.js的框架，旨在簡化和增強現代化、功能豐富的 web 應用程式構建過程。它最大的特點之一是支持伺服器端渲染 (SSR)，這意味著在伺服器端預先生成 HTML，然後再送到客戶端。這不僅提升了首屏加載速度，還有助於搜尋引擎優化 (SEO)，使網站更容易被搜尋引擎索引。

**支持靜態網站生成**

除了伺服器端渲染，Nuxt.js 也支持靜態網站生成 (SSG)，允許開發者在構建過程中預先生成靜態頁面。這種方式適用於內容相對穩定的網站，如部落格和文檔網站，提供卓越的使用者體驗同時減少伺服器負擔。Nuxt.js 的模組生態系統豐富，包含如 Axios、PWA、Google Analytics 等各種實用功能，使得開發者可以快速擴展應用程式的功能。

**中介軟體**

Nuxt.js還提供了靈活的佈局和中介軟體設置。開發者可以定義全域佈局和中介軟體，這有助於保持項目結構的清晰和易維護。自動化路由生成則是 Nuxt.js的另一個亮點，只需在特定文件夾內添加檔案即可自動生成對應的路由，大大簡化了路由管理。

**自動重載頁面**

對於開發者來說，Nuxt.js 提供了極為友好的開發環境。例如，它支援熱重載功能，開發過程中修改代碼後會自動重載頁面，極大地提高了開發效率。此外，Nuxt.js 提供了強大的指令行工具，如 create-nuxt-app，幫助開發者快速啟動新專案。透過 Nuxt.js，開發者還可以輕鬆整合後端服務，構建全端應用。

### 建立Nuxt專案

```bash
npx nuxi@latest init nuxt-app
```

在終端機透過上述指令我們可以建立Nuxt專案，其中latest是確保nuxi是最新的版本。init則是初始化專案，專案名稱是nuxt-app。安裝完成後我們會看到資料分層如下，其中app.vue是專案的進入點。

![初始專案資料夾](/img/vue/0_初始專案資料夾.png)

我們必須安裝以下延伸套件。才會有錯誤檢查的效果。

![套件安裝](/img/vue/1_套件安裝.png)

### Nuxt 3 的目錄結構

**.nuxt/**

這是由 Nuxt.js自動生成的目錄，包含應用的編譯代碼。你通常不需要手動修改這個目錄中的內容。

**assets/**

這裡放置靜態資源，例如樣式表（CSS）、圖片和其他未經處理的資源。這些資源不會被 Webpack 編譯。

**components/**

==自動載入==

存放 Vue 組件的地方。這些組件可以在頁面和其他組件中復用。Nuxt 會自動載入這個目錄中的元件，來提供給其他頁面或元件做使用。你可以在頁面或其他組件中直接使用，而不需要每次都進行 import。

**composables/**

存放可重用的邏輯代碼（Composition API）。這在使用 Vue 3 時特別有用。放在這個目錄下的檔案也會被 Nuxt 自動載入讓需要使用的頁面或元件可以直接做使用。放置的函式通常有使用到 Vue 的組合式 API 或具有回傳或修改響應式的狀態。

**layouts/**

定義應用的佈局。佈局是包含導航和頁腳等固定部分的框架，頁面內容會在其中渲染。

**middleware/**

定義應用的中介軟體。中介軟體在請求到達頁面組件之前執行，可用於驗證、重定向等。

**pages/**

存放應用的頁面。每個 .vue 文件自動變成路由對應的一個頁面，且基於文件結構生成路由配置。Nuxt 3 將自動整合 ViewRouter，並會依據目錄及檔案的結構規則來自動產生相對應的路由，這也是 Nuxt 3 產生路由的方式之一。

**plugins/**

Nuxt 3 會自動載入 plugins 目錄作為插件來使用

**public/**

放置靜態文件的目錄，這些文件可以直接通過根 URL 訪問，例如 /favicon.ico。有別於 assets/，其則會放一些經常變動的檔案。

**server**

這裡存放伺服器端代碼和 API 路由，用於構建伺服器端應用或 API。

**utils**

存放一些實用工具函式，這些函數可在整個應用中共用。通常放置無狀態的純函式。

### 設定檔

**app.vue**

Nuxt 3 的預設入口元件

**app.config.ts**

app.config.ts 檔案提供了服務運作時暴露給客戶端使用的設定，因此請不要在 app.config.ts 中添加任何機密或敏感的資訊。



### 自動載入

**Nuxt 3 的常用元件與函數**

Nuxt 3 的自動導入功能使得常用元件和函數的使用更加方便。例如，所有放置在 components 目錄中的 Vue 組件都會自動註冊，因此你可以在頁面或其他組件中直接使用它們，而不需要每次都進行 import。此外，Nuxt 3 還提供了一些常用的內建函數如 useFetch 和 useAsyncData，這些函數可以自動導入並使用，簡化了數據抓取和異步操作的過程。

**Vue 3 的API**

在 Nuxt 3 中，Vue 3 的 Composition API 和其他新特性被無縫集成。這意味著當你在 composables 目錄中定義可重用的邏輯時，這些函數會自動被導入並在需要的地方使用。這個目錄自動載入機制確保了你的代碼保持清潔和模組化，提升了開發效率和代碼可維護性。

**基於目錄的自動載入**

Nuxt 3 最強大的特性之一是基於目錄的自動載入。這包括組件、頁面、插件等都可以通過特定的目錄結構自動進行導入和設定。例如，任何放置在 plugins 目錄中的插件都會自動在應用啟動時被加載，無需額外配置。這大大簡化了開發流程，使專案結構更加直觀和易於管理。

==關閉自動載入的方法==

只要在專案目錄下的nuxt.config.ts檔案內把autoImport的屬性值改為false就可以關閉自動載入。

```js
export default defineNuxtConfig({
    imports:{
        autoImport:false
    }
})
```

### 約定式路由

在Nuxt 3中如果要建立路由頁面，我們必須建立一個pages/ 目錄，內層建立一個index.vue就為此專案的首頁。

![首頁](/img/vue/2_首頁.png)

Nuxt 3 中我們需要在 app.vue 檔案當中使用`<NuxtPage />`來顯示我們建立的路由頁面如下。

```vue
<template>
    <div>
        <NuxtPage />   <!-- 載入pages內的路由 -->
    </div>
</template>
```

**基本路由**

```txt
pages/
  index.vue         -> /
  about.vue         -> /about
  contact.vue       -> /contact
```

**巢狀路由**

```txt
pages/
  posts/
    index.vue       -> /posts
    create.vue      -> /posts/create
    [id].vue        -> /posts/123 (動態路由)
```

**動態路由**

```txt
pages/
  users/
    [id].vue        -> /users/1, /users/2 等
    [username].vue  -> /users/john, /users/mary 等
```

**多層動態路由**

```txt
pages/
  categories/
    [category]/
      [id].vue      -> /categories/electronics/123
```

**捕捉所有路由**

```txt
pages/
  [...slug].vue     -> 匹配所有未定義的路由
```

假設我們有一個頁面是配置在pages/catch-all/\[...slug\].vue，其內容如下，我們可以利用js解構出參數，如此一來當我們訪問的路徑為loacalhost:xxxx/catch-all/Joe/Steven/Jill，則畫面會渲染出一個陣列\['Joe','Steven','Jill'\]以此類推。

```vue
<template>
    <div>{{ slug }}</div>
</template>

<script setup>
    const route = useRoute()
    const { slug } = route.params    //將slug解構出來
</script>
```

==404 NOT FOUND==

我們可以將頁面配置在pages/\[...slug\].vue，網址列輸入一個不存在的路由，則都會導向這個slug頁面。另外我們可以透過以下方式將狀態碼也一併設為404。

```vue
<script setup>
    setResponseStatus(404)
</script>
```

==更複雜的動態路由==

![更複雜的動態路由](/img/vue/5_更複雜的動態路由.png)

假設我們如上圖新增了更複雜的導頁網址。我們可以如此新增以下框選的部分，來接收NuxtLink要前往的特定路由。請再仔細觀察對應的關係。相信聰明的你一下就看懂!

![列出指定類別的頁面](/img/vue/6_列出指定類別的頁面.png)

### 導頁元件

`<NuxtLink>` 是 Nuxt 提供的路由元件，用來處理客戶端導航。to的屬性值可以指定導航目標。

```html
<NuxtLink to='/about'>關於</NuxtLink>
<NuxtLink :to='{ path: '/users', query: { id: 123 }}'>用戶</NuxtLink>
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
























