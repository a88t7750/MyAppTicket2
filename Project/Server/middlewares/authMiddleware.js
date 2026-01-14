const jwt = require('jsonwebtoken')
const Booking = require('../models/booking.model')
const User = require('../models/user.model')

const isAuth = async (req,res,next)=>{
   
    const token = req.cookies.jwtToken
    if(!token){
        return res.status(401).json({message:"Not authorized,token not found"})
    }
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.userId = decoded.userId
        const user = User.findById(decoded.userId)
        if(user){
            req.user = user
        }
        next()
    } catch (error) {
        return res.status(401).json({
            success:false,
            message:"Not authorized, token validation failed"
        })
    }
}

module.exports = isAuth