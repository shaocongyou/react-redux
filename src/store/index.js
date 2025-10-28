import { configureStore } from '@reduxjs/toolkit'

import counterReducer from './modules/counterStore'
import cartReducer from './modules/cartStore'

export default configureStore({
  reducer: {
    // 注册子模块
    counter: counterReducer,
    cart: cartReducer  // 购物车模块
  }
})

