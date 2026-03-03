import { configureStore } from "@reduxjs/toolkit"
import categoriesReducer from './slices/categoriesSlice/categoriesSlice'
import languageReducer from './slices/languagesSlice'

export const store = configureStore({
    reducer: {
        categories: categoriesReducer,
        languages: languageReducer,
        
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch