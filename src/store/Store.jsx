import {configureStore} from '@reduxjs/toolkit'
import postReducer from './SocialSlice'

export const store = configureStore({
  reducer:{
    posts:postReducer
  }
})