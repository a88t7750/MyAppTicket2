import axios from "axios";
import { API_BASE_URL } from "./config";

const api = axios.create({
    baseURL:API_BASE_URL,
    withCredentials:true
})

export async function getalltheatrebyowner(payload){
    try {
        const response = await api.post('/api/theatre/get-all-theatre-by-owner',payload)
        return response.data;
    } catch (error) {
        console.log(error)
    }
}
export async function getalltheatre(){
    try {
        const response = await api.get('/api/theatre/get-all-theatres',)
        return response.data;
    } catch (error) {
        console.log(error)
    }
}
export async function addtheatre(values){
    try {
        console.log('this is response')
        const response = await api.post('/api/theatre/add-theatre',values)
        console.log("response hello ")
        return response.data
    } catch (error) {
        console.log("error ",error)
    }
}
export async function updatetheatre(payload){
    try {
        console.log("updatetheatre ",payload)
        const response = await api.put('/api/theatre/update-theatre',payload)
        console.log("response ",response)
        return response.data
    } catch (error) {
        console.log(error)
    }
}
export async function deletetheatre(id){
    try {
        console.log("hello ",id)
        const response = await api.delete(`/api/theatre/delete-theatre/${id}`)
        console.log("response ",response)
        return response.data
    } catch (error) {
        console.log(error)
    }
}

