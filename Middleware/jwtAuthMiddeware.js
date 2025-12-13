import jwt from "jsonwebtoken";

export const jwtAuthMiddleware = (req, res, next) => {
  const token = req.cookies.token; // ✅ token from cookie

  if (!token) {
     return res.redirect('/auth/login'); // or res.status(401).send("Login first") //return res.status(401).json({ message: 'No token found. Unauthorized' });
  // ⛔️ without return, it will continue execution
    }

  try {
    const decoded = jwt.verify(token,  "hi");
    

     // request jo server ke pass jaa raha , beach me hi hum req me ak naya key(req.user) add kar diya hai server pe phauch ne se pahle he
        //  decoded payload ko hum chaa rahe hai ki aage server to pass kar de 
         req.userId = decoded.userId; // generally tokens me users ko he infomation hota hai
        // This lets other routes/middleware access req.user directly to know who is making the request (authorization context).



    next();
  } catch (err) {
    console.error(err);
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};


//Yes, if you want to protect multiple routes so that only authenticated users (with a valid JWT) can access them, you need to attach your jwtAuthMiddleware to each of those routes.

 //  This is necessary because every time a new request is made, the middleware must run again to verify the JWT and attach the decoded data (like req.userId).( because every time new request is made so when you make request on "/shorten" endpoint then at that route not authoriztion is there so req.userId is undefine)
 










 export const generateTokenAndSetCookie = (res, payload) => {
  const token = jwt.sign(payload, "hi", {
    expiresIn: "1h",
  });

  // Set token in HTTP-only cookie
  res.cookie("token", token, {
    httpOnly: true,         // JS can't access this cookie (protection from XSS)
    secure: process.env.NODE_ENV === "production", // only over HTTPS in production
    sameSite: "strict",     // CSRF protection
    maxAge: 60 * 60 * 1000, // 1 hour
  });

  return token; // optional: in case you still want to send it in body
};
// jab bi koi user login karga to , hum ak token create karnge







/*
secure: process.env.NODE_ENV === "production"
This returns a boolean:

true if the app is running in production.

false otherwise.

This is exactly what the secure option expects — a boolean.

When secure: true, the cookie is only sent over HTTPS.
*/












// jwt header



/*
import jwt from "jsonwebtoken";

export const jwtAuthMiddleware=(req,res,next)=>{
    const authHeader=req.headers.authorization; 


    //check If the authorization header is missing or malformed
    if(!authHeader || !authHeader.startsWith("Bearer ")){
         return res.status(401).json({ message: 'Authorization header missing' });
    }





    // Extract the jwt token from the request header  ("Authorization: Bearer <token>")
    const token=authHeader.split(' ')[1];

 

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);

        // request jo server ke pass jaa raha , beach me hi hum req me ak naya key(req.user) add kar diya hai server pe phauch ne se pahle he
        //  decoded payload ko hum chaa rahe hai ki aage server to pass kar de 
        req.user=decoded; // generally tokens me users ko he infomation hota hai
        // This lets other routes/middleware access req.user directly to know who is making the request (authorization context).

        next(); // proceed to next middleware or route handler
    }catch(err){
        console.error(err);
        res.status(401).json({error:"Invalid token"});
    }
}





// generate the token or sing the token
export const generateToken=(payload)=>{
    const token =jwt.sign(payload,process.env.JWT_SECRET,{
        expiresIn: '1h', // token expires in 1 hour
        algorithm: 'HS256' // default, can be changed if needed
    });

    return token;
}
// jab bi koi user login karga to , hum ak token create karnge





*/

 