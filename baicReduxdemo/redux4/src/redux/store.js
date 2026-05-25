import { configureStore } from "@reduxjs/toolkit"
import counterReducer from "./reducer"

export const rtstore = configureStore({
  reducer: {
    counter: counterReducer,
  },
})