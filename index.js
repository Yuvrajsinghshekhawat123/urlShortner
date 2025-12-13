import express from "express";
import { connectDB } from "./config/urlShortnerDB.js";
import {router} from "./routes/urlRoutes.js"
import { userRouter } from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";
 


const app=express();



app.use(cookieParser()); // Must come before session

 


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine","ejs");

/*
Because mySQL,MongoDB connections are asynchronous (return a promise), we wait for the DB to connect successfully 
before starting the server. This avoids errors if the app tries to use the DB before it's ready.
*/

async function startServer(){
    await connectDB();
    // ✅ Now the DB is guaranteed to be connected before starting the server



    

    app.use("/",router);
    app.use("/auth",userRouter);

    app.listen(3000,()=>{
         console.log("🚀 Server is running on port 3000");
    });
}

startServer();

