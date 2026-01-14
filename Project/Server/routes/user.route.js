const express = require("express");
const User = require("../models/user.model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const isAuth = require("../middlewares/authMiddleware.js");

const userRouter = express.Router();

userRouter.post("/register", async (req, res) => {
  try {
    const userexist = await User.findOne({ email: req.body.email });
    if (userexist) {
      res.send({
        success: false,
        message: "User Already Exists with the Email",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashPwd = bcrypt.hashSync(req.body.password, salt);
    req.body.password = hashPwd;

    const newUser = new User(req.body);
    const saveduser = await newUser.save();
    res.status(201).send({
      success: true,
      message: "User Registered Successfully",
      user: saveduser,
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

userRouter.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      res.send({
        success: false,
        message: "User does not exist. Please register first.",
      });
    }
    const checkPwd = await bcrypt.compare(req.body.password, user.password);
    if (!checkPwd) {
      res.send({
        success: false,
        message: "Sorry,invalid password entered!",
      });
    }

    const token = jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:'10d'})
    res.cookie('jwtToken',token,{
      httpOnly:true,
    })
    res.send({
      success: true,
      message: "You have successfully logged in!",
      user:user
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

userRouter.get('/current-user',isAuth,async (req,res)=>{    
  const userId = req.userId
  if(userId === undefined){
    return res.status(401).json({message:"Not authorized, no token"})
  }
  try {
    const verifiedUser = await User.findById(userId).select("-password");
    if(!verifiedUser){
      return res.status(404).json({message:'User not found'})
    }
    res.json(verifiedUser)
  } catch (error) {
    return res.status(500).json({message:"Server error"})
  }
  
})
userRouter.post("/logout", isAuth, async (req, res) => {
  try {
    res.clearCookie('jwtToken');
    res.send({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: "Error logging out" 
    });
  }
});

module.exports = userRouter;
