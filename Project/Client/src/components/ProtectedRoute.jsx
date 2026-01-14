import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../calls/authCalls'
import { setUserData } from '../redux/userSlice'

function ProtectedRoute({children}) {
    const {userData} = useSelector(state=>state.user)
    if(!userData){
        return <Navigate to="/login"/>
    }
    return children
}

export default ProtectedRoute
