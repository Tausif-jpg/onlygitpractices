import { configureStore } from "@reduxjs/toolkit";
import counter from './reducer.js'
 export const store = configureStore({
    reducer:{
        leftcounter:counter,
    },
})

