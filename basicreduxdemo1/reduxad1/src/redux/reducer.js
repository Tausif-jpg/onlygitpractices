import { createSlice } from "@reduxjs/toolkit"

const initialState={
    value:0
}

 const counterSlice = createSlice({
    name:"counter",
    initialState,
    reducers:{
        increament:(state)=>{
            state.value=+1
        },
        decreament:(state)=>{
            state.value -=1
        },
        increamentbyamount:(state,action)=>{
            state.value += action.payload
        }

    }
})

export const{increament,decreament,increamentbyamount}=counterSlice.actions

export default counterSlice.reducer





