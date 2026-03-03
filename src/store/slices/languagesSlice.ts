import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
export type ILanguage = "hy" | "en" | "ru";

interface LanguageState {
    lang: ILanguage;
}

const storedLang = localStorage.getItem("lang") as ILanguage | null;

const initialState: LanguageState = {
    lang:
        storedLang && ["hy", "en", "ru"].includes(storedLang)
            ? storedLang
            : "hy"
};

const languageSlice = createSlice({
    name: "languageSlice",
    initialState,
    reducers: {
        changeLang: (state, action: PayloadAction<ILanguage>) => {
            state.lang = action.payload;
            localStorage.setItem("lang", action.payload);
        }
    }
});

export default languageSlice.reducer;
export const { changeLang } = languageSlice.actions;