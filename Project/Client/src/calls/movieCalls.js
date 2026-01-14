import axios from "axios";
import { API_BASE_URL } from "./config";

const api = axios.create({
    baseURL:API_BASE_URL,
    withCredentials:true
})

export async function getallmovies(){
    try {
        const response = await api.get('/api/movie/all-movies')
        return response.data
    } catch (error) {
        console.log(error)
    }
}

export async function getmoviebyid(id){
    try {
        const response = await api.get(`/api/movie/${id}`)
        return response.data
    } catch (error) {
        console.log(error)
    }
}




export async function addmovie(values){
    try {
        const response = await api.post('/api/movie/add-movie',values)
        console.log("response ",response)
        return response.data
    } catch (error) {
        console.log(error)
    }
}
export async function updatemovie(payload){
    try {
        const response = await api.put('/api/movie/update-movie',payload)
        console.log("response ",response)
        return response.data
    } catch (error) {
        console.log(error)
    }
}
export async function deletemovie(id){
    try {
        console.log("hello ",id)
        const response = await api.delete(`/api/movie/delete-movie/${id}`)
        console.log("response ",response)
        return response.data
    } catch (error) {
        console.log(error)
    }
}

