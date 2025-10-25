import { createSlice } from "@reduxjs/toolkit"

export const counterSlice = createSlice({

    name: 'counter',

    initialState: { count: 0 },

    reducers: {

        increment: (state) => { state.count++ },

        decrement: (state) => { state.count-- },

        addToNum: (state, action) => { state.count = action.payload }

    }

})

// 直接导出

export const { increment, decrement, addToNum } = counterSlice.actions

export default counterSlice.reducer