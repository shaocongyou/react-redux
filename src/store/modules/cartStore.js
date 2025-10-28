import { createSlice } from "@reduxjs/toolkit"

/**
 * 购物车 Store
 * 用于演示多个组件如何通过 Redux 共享状态
 */
const cartSlice = createSlice({
    name: 'cart',
    
    initialState: {
        items: [],           // 购物车商品列表
        totalAmount: 0,      // 总金额
        totalQuantity: 0     // 总数量
    },
    
    reducers: {
        // 添加商品到购物车
        addItem: (state, action) => {
            const newItem = action.payload  // { id, name, price }
            const existingItem = state.items.find(item => item.id === newItem.id)
            
            if (existingItem) {
                // 商品已存在，数量 +1
                existingItem.quantity++
                existingItem.totalPrice += newItem.price
            } else {
                // 新商品，添加到购物车
                state.items.push({
                    ...newItem,
                    quantity: 1,
                    totalPrice: newItem.price
                })
            }
            
            // 更新总数量和总金额
            state.totalQuantity++
            state.totalAmount += newItem.price
        },
        
        // 从购物车移除商品
        removeItem: (state, action) => {
            const id = action.payload
            const existingItem = state.items.find(item => item.id === id)
            
            if (existingItem) {
                state.totalQuantity--
                state.totalAmount -= existingItem.price
                
                if (existingItem.quantity === 1) {
                    // 数量为 1，直接删除
                    state.items = state.items.filter(item => item.id !== id)
                } else {
                    // 数量 -1
                    existingItem.quantity--
                    existingItem.totalPrice -= existingItem.price
                }
            }
        },
        
        // 清空购物车
        clearCart: (state) => {
            state.items = []
            state.totalAmount = 0
            state.totalQuantity = 0
        }
    }
})

export const { addItem, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer

