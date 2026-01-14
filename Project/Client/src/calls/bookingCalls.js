import axios from "axios"
import {API_BASE_URL} from "./config"

const api = axios.create({
    baseURL:API_BASE_URL,
    withCredentials:true
})

export const createCheckoutSession = async(paymentData)=>{
    try {
        console.log("payment data ",paymentData)
        const response = await api.post('/api/booking/create-checkout-session',paymentData)
        return response.data
    } catch (error) {
        console.log("Error creating checkout session:", error)
        return {
            success: false,
            message: error.response?.data?.message || error.message || 'Failed to create checkout session'
        };
    }
}

export const verifyPayment = async(sessionId)=>{
    try {
        const response = await api.post('/api/booking/verify-payment',{sessionId})
        return response.data
    } catch (error) {
        console.error("Error verifying payment:", error)
        return {
            success: false,
            message: error.response?.data?.message || error.message || 'Failed to verify payment'
        };
    }
}

export const getUserBookings = async(userId)=>{
    try {
        const response = await api.post("/api/booking/get-user-bookings",{userId})
        return response.data
    } catch (error) {
        console.error("Error fetch bookings:", error)
        return {
            success: false,
            message: error.response?.data?.message || error.message || 'Failed to fetch bookings'
        };
    }
}