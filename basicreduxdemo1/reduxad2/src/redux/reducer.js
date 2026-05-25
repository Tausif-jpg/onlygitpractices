import { createSlice } from "@reduxjs/toolkit";


const initialState={
    value:0
}


const counterred=createSlice({
    name:'leftcounter',
    initialState,
    reducers:{
        increament:(state)=>{state.value +=1},
        decreament:(state)=>{state.value -=1},
        uservalue:(state,action)=>{state.value +=action.payload}
        ,reset:(state)=>{state.value = 0}
    }
})

export const { increament,decreament,uservalue,reset } = counterred.actions
export default counterred.reducer