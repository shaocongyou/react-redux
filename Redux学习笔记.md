# Redux 学习笔记 - 导入导出与配置流程

## 📚 JavaScript 的两种导出方式

### 1️⃣ 具名导出 (Named Export)

**导出方式：**
```javascript
export const increment = ...
export const decrement = ...

// 或者一起导出
export const { increment, decrement, addToNum } = counterSlice.actions
```

**导入方式（必须用相同的名字）：**
```javascript
import { increment, decrement, addToNum } from './counterStore'
//      ^^^^^^^^  必须用花括号，名字要对应
```

**类比 Python：**
```python
# counterStore.py
def increment():
    pass

# 使用
from counterStore import increment, decrement
```

---

### 2️⃣ 默认导出 (Default Export)

**导出方式：**
```javascript
export default counterSlice.reducer
```

**导入方式（可以用任意名字）：**
```javascript
import counterReducer from './counterStore'  // 可以叫 counterReducer
import myCounter from './counterStore'       // 也可以叫 myCounter
import 随便什么名字 from './counterStore'      // 甚至中文都行！
//     ^^^^^^^^^  不需要花括号，名字随便起
```

---

### 📊 对比表格

| 特性 | 具名导出 (Named) | 默认导出 (Default) |
|------|-----------------|-------------------|
| 语法 | `export const xxx` | `export default xxx` |
| 导入时 | 必须用花括号 `{ }` | 不用花括号 |
| 名字 | 必须一致 | 可以随便起 |
| 数量 | 可以有多个 | 每个模块只能有1个 |
| 用途 | 多个相关的东西 | 模块的主要/核心功能 |

---

### 🔄 同时使用两种导出

```javascript
// myModule.js
export const add = (a, b) => a + b        // 具名导出
export const subtract = (a, b) => a - b   // 具名导出
export default function multiply(a, b) {  // 默认导出
  return a * b
}

// 导入方式
import multiply, { add, subtract } from './myModule'
//     ^^^^^^^^  ^^^^^^^^^^^^^^^^^
//     默认的      具名的（必须带花括号）
```

---

## 🏗️ Redux 完整配置流程

### 为什么 Redux 比 Python 导入复杂？

**Python 思维（简单直接）：**
```python
# counter.py
count = 0

def increment():
    global count
    count += 1

# main.py
from counter import increment
increment()  # 直接用就行了！
```

**Redux 思维（需要配置）：**
- React 是多组件共享状态的
- 需要一个中央仓库统一管理
- 需要 Provider 机制注入到组件树

---

### 📝 完整的 4 步流程

#### 步骤 1：定义模块 (`store/modules/counterStore.js`)

```javascript
import { createSlice } from "@reduxjs/toolkit"

// 创建 slice
export const counterSlice = createSlice({
    name: 'counter',
    initialState: { count: 0 },
    reducers: {
        increment: (state) => { state.count++ },
        decrement: (state) => { state.count-- },
        addToNum: (state, action) => { state.count = action.payload }
    }
})

// 具名导出 actions（在组件里使用）
export const { increment, decrement, addToNum } = counterSlice.actions

// 默认导出 reducer（在 store 配置时使用）
export default counterSlice.reducer
```

**为什么两种导出都用？**
- **Actions** 用具名导出 → 有多个，需要明确的名字，在组件里调用
- **Reducer** 用默认导出 → 只有一个，是核心功能，只在配置 store 时用一次

---

#### 步骤 2：配置中央仓库 (`store/index.js`)

```javascript
import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './modules/counterStore'

export default configureStore({
  reducer: {
    // 注册子模块
    counter: counterReducer
    // 实际项目中可能有很多模块：
    // user: userReducer,
    // products: productsReducer,
    // cart: cartReducer,
  }
})
```

**为什么需要这一步？**
- 统一管理所有模块（可能有 10+ 个模块）
- 创建唯一的数据源（Single Source of Truth）
- 类比：建立公司的工具仓库，把所有工具集中管理

---

#### 步骤 3：注入到 React (`src/index.js`)

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
// 导入 Provider 和 store
import { Provider } from 'react-redux'
import store from './store'

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
)
```

**为什么需要 Provider？**
- React 组件是树形结构
- Provider 通过 Context 机制让所有组件都能访问 store
- 不需要一层层传递 props（避免 props drilling）
- 类比：公司的物流系统，把仓库的工具配送到每个部门

---

#### 步骤 4：在组件中使用 (`src/App.js`)

```javascript
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, addToNum } from './store/modules/counterStore'

function App() {
  // 获取 store 中的数据
  const { count } = useSelector(state => state.counter)
  
  // 获取 dispatch 方法
  const dispatch = useDispatch()

  return (
    <div>
      <h1>React Redux Counter</h1>
      <div>
        <button onClick={() => dispatch(decrement())}>-</button>
        <span>{count}</span>
        <button onClick={() => dispatch(increment())}>+</button>
      </div>
      <div>
        <button onClick={() => dispatch(addToNum(10))}>设置为 10</button>
        <button onClick={() => dispatch(addToNum(20))}>设置为 20</button>
      </div>
    </div>
  )
}

export default App
```

**两个核心 Hook：**
- `useSelector` - 从 store 中读取数据
- `useDispatch` - 获取 dispatch 函数，用来触发 actions

---

## 🔄 数据流向图

```
┌─────────────────────────────────────────────┐
│  1. counterStore.js (定义数据和操作)          │
│  ├─ export const { actions }  (具名导出)     │
│  └─ export default reducer    (默认导出)     │
└─────────────────┬───────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────┐
│  2. store/index.js (统一注册所有模块)         │
│  configureStore({                           │
│    reducer: {                               │
│      counter: counterReducer  ← 注册        │
│    }                                        │
│  })                                         │
└─────────────────┬───────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────┐
│  3. index.js (注入到 React 世界)             │
│  <Provider store={store}>                   │
│    <App />                                  │
│  </Provider>                                │
└─────────────────┬───────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────┐
│  4. App.js / 任何组件 (使用)                 │
│  const count = useSelector(...)             │
│  dispatch(increment())                      │
└─────────────────────────────────────────────┘
```

---

## 🎯 核心概念总结

### Redux 三大核心

1. **Store (仓库)** - 存储所有状态的地方
   ```javascript
   const store = configureStore({ reducer: {...} })
   ```

2. **Action (动作)** - 描述"发生了什么"
   ```javascript
   { type: 'counter/increment' }
   ```

3. **Reducer (处理器)** - 描述"如何更新状态"
   ```javascript
   (state, action) => newState
   ```

### Redux Toolkit 简化了什么？

**传统 Redux（繁琐）：**
```javascript
// 定义 action types
const INCREMENT = 'INCREMENT'

// 定义 action creators
const increment = () => ({ type: INCREMENT })

// 定义 reducer
const reducer = (state = 0, action) => {
  switch (action.type) {
    case INCREMENT:
      return state + 1
    default:
      return state
  }
}
```

**Redux Toolkit（简洁）：**
```javascript
const counterSlice = createSlice({
  name: 'counter',
  initialState: 0,
  reducers: {
    increment: (state) => state + 1  // 自动生成 action 和 reducer！
  }
})
```

---

## 💡 为什么 Redux 这么设计？

### 1. 多组件共享状态

```javascript
function ComponentA() {
  const count = useSelector(state => state.counter.count)
  // A 改了 count
}

function ComponentB() {
  const count = useSelector(state => state.counter.count)
  // B 自动收到更新！✅
}
```

### 2. 可预测的状态更新

所有状态变化都通过 `dispatch(action)` 触发：
```javascript
dispatch(increment())  // 清晰知道发生了什么
```

### 3. 便于调试和时间旅行

Redux DevTools 可以：
- 查看每个 action
- 回退到之前的状态
- 重放操作

---

## 🆚 Redux vs Vue (Vuex/Pinia)

### Vue 的方式（更简单）

```javascript
// store.js
import { createStore } from 'vuex'

export default createStore({
  state: { count: 0 },
  mutations: {
    increment(state) { state.count++ }
  }
})

// 组件中
this.$store.state.count
this.$store.commit('increment')
```

### React + Redux 的方式

需要更多配置，但更灵活：
- Provider 注入
- useSelector / useDispatch
- 完全 TypeScript 友好

---

## 📂 推荐的项目结构

```
src/
├── store/
│   ├── index.js          # 配置 store
│   └── modules/          # 各个模块
│       ├── counterStore.js
│       ├── userStore.js
│       └── productsStore.js
├── components/           # 组件
├── App.js
└── index.js             # Provider 注入
```

---

## 🔗 常用资源

- [Redux Toolkit 官方文档](https://redux-toolkit.js.org/)
- [React Redux 官方文档](https://react-redux.js.org/)
- [Redux DevTools](https://github.com/reduxjs/redux-devtools)

---

**学习时间：** 2025-10-25  
**关键收获：** 理解了为什么 Redux 需要多步配置，以及 export/import 的区别

