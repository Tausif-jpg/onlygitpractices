import { createSlice } from "@reduxjs/toolkit"

const initialState={
    value:0
}

export const counterster=createSlice({
name:"colser"
,initialState,
reducers:{
    increament:(state)=>{state.value+=1},
    decreament : (state)=>{state.value -=1},
    anyvale :(state,action)=>{state.value + action.payload},
    zero :(state)=>{state.value = 0}    
}
})

export const{ increament,decreament,anyvale,zero }=counterster.actions
export default counterster.reducer