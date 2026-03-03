import { createAsyncThunk } from "@reduxjs/toolkit"
import { API } from "../../../api/api"

export const categoriesThunk = createAsyncThunk (
    "categoriesThunk",
    async (_, {rejectWithValue}) => {
        try {
            const res = await API.getCategories()
            return res.data
        }
        catch (err: any) {
            return(rejectWithValue(err || "Failed to fetch products"))
        }
    }
)