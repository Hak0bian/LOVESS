import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { categoriesThunk } from './categoriesThunk';
import type { ICategoriesType, ISliceType } from '../../../types';


const initialState: ISliceType = {
    categories: [],
    loading: false,
    error: null
}

const categoriesSlice = createSlice({
    name: "categoriesSlice",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder
        .addCase(categoriesThunk.fulfilled, (state, action: PayloadAction<ICategoriesType[]>) => {
            state.categories = action.payload 
        })
    },
})

export default categoriesSlice.reducer