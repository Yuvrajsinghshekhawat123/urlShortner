import { findUser,insertUser } from "../models/User.js";
import { registerSchema,loginSchema } from "../validations/authSchema.js";
import argon2 from "argon2";

import { jwtAuthMiddleware,generateTokenAndSetCookie } from "../Middleware/jwtAuthMiddeware.js";
 
export async function registerUser(req,res){
    try{
        
        // zod validation
        const parsed = registerSchema.safeParse(req.body);

            if (!parsed.success) {
                console.log(parsed.error.issues[0].message )// always exists here
                return res.status(400).json({
                    success: false,
                    error: parsed.error.issues[0].message,
                });
            }

            // If valid,
            const { firstName, lastName, email, password } = req.body;

    

    const existingUser=await findUser(email);
    if(existingUser.length !==0){
        return res.status(409).json({ message: "Email already registered"})
    }


    



    // to hash a password
    const hashedPassword=await argon2.hash(password);



    await insertUser(firstName,lastName,email,hashedPassword);
    res.status(201).json({ success: true, message: "User registered successfully"});


    }catch(err){
        console.error("Register Error:", err); // 👈 this is important
        res.status(500).json({ success: false, message: "Registration failed", error: err.message });
    }
}

export async function LoginUser(req,res) {
    try{

        // zod validations
        const parsed=loginSchema.safeParse(req.body);
        if(!parsed.success){
            console.log(parsed.error.issues[0].message);
            return res.status(400).json({success:false,
                error:parsed.error.issues[0].message
            })
        }


        const {email,password}=req.body;
        const existingUser=await findUser(email);
            if(existingUser.length ==0){
                return res.status(400).json({success:false, error: "User not found"})
            }





            const user = existingUser[0]; // get the first row

            const hashedPassword=existingUser[0].password;

            
            const isValid=await argon2.verify(hashedPassword,password);

            if(!isValid){
                return res.status(401).json({success:false, error: "Invalid password" });
            }


             // Generate token and return to client
             const token = generateTokenAndSetCookie(res,{userId:user.id}) // Payload is usually an object

            res.status(201).json({success:true, message: "User login successfully"});

    }catch(err){
        res.status(500).json({ success:false, message: err.message});
    }
}





/*
Zod v3 → parsed.error.errors --- if you use this will get error ->undefine(That error means parsed.error.errors is undefined — which tells me you’re using Zod v4.)

Zod v4 → parsed.error.issues

You’re on Zod v4, so you just need to swap .errors → .issues.


*/


 
