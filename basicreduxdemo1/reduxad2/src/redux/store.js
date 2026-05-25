import { configureStore } from "@reduxjs/toolkit";
import  leftcounter  from './reducer.js'
export const store = configureStore({
    reducer:{
        counter:leftcounter,
    },
})