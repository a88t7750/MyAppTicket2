import axios from "axios"
import { API_BASE_URL } from "./config"

const api = axios.create({
    baseURL:API_BASE_URL,
    withCredentials:true
})


export async function addshow(values){
    try {
        const response = await api.post('api/show/add-show',values)
        return response.data
    } catch (error) {
        console.log(error)
    }
}

export async function getallshow(payload){
    try {
        const response = await api.post('api/show/get-all-show',payload)
        return response.data
    } catch (error) {
        console.log(error)
    }
}

export async function getallshowbytheatre(payload){
    try {
        console.log("payload ",payload)
        const response = await api.post('api/show/get-all-theatres-by-movie',payload)
        return response.data
    } catch (error) {
        console.log(error)
    }
}

export async function getallshowbyid(payload){
    try {
        console.log("payload ",payload)
        const response = await api.post('api/show/get-show-by-id',payload)
        return response.data
    } catch (error) {
        console.log(error)
    }
}

