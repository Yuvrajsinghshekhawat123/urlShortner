import { registerUser,LoginUser } from "../controllers/authController.js";
 

import express from "express";

export const userRouter=express.Router();

userRouter.get("/login",(req,res)=>{
    res.render("login");
});

userRouter.get("/register",(req,res)=>{
    res.render("register");
});


userRouter.post("/register",registerUser);
userRouter.post("/login",LoginUser);



userRouter.get("/logout", (req, res) => {
    res.clearCookie("token"); // remove JWT from cookie
    res.redirect("/auth/login");
});



// both post and get request must have same no. of argument pass ,other will get error







 





