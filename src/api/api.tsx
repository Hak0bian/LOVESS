import axios from "axios";
import type { IValuesType } from "../types";

const instance = axios.create({
    baseURL: "https://service-api.lovess.net",

});

export const API = {
    getCategories(){
        return instance.get(`/service-category`)
    },

    sendToMail(values: IValuesType){
        return instance.post(`/send-mail`, values)
    }
}