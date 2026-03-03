import { createAsyncThunk } from "@reduxjs/toolkit"
import { API } from "../../api/api"
import type { IValuesType } from "../../types"

export const sendToMailThunk = createAsyncThunk<
    any,
    IValuesType
>(
    "sendToMailThunk",
    async (values, { rejectWithValue }) => {
        try {
            const res = await API.sendToMail(values)
            return res.data
        } catch (err: any) {
            return rejectWithValue(err?.response?.data || "Failed to send mail")
        }
    }
)