import { configureStore } from '@reduxjs/toolkit'
import newReducer from './reducers/newSlice'
import counterReducer from './reducers/counterSlice'
export const store = configureStore({
  reducer: {
new:newReducer,
counter:counterReducer
  },
})