import { handleRedirect,handleShorten,renderForm ,deleteShortner} from "../controllers/urlController.js";
import { jwtAuthMiddleware } from "../Middleware/jwtAuthMiddeware.js";
import express from "express";
import { getShortnerEditPage, updateShortner } from "../controllers/urlController.js";
export const router=express.Router();




/*
🛑 What Happens if You Don't Use Middleware?
If user visits /home without logging in, req.session.userId is undefined, and:

Your route fails
Or the page renders with no data
Or it throws an error

That's why you either:
Check manually inside the route (if (!userId))
Or better: use isAuthenticated middleware



*/


 


router.get("/",jwtAuthMiddleware,renderForm);
router.post("/shorten",jwtAuthMiddleware,handleShorten);
router.get("/:shortCode",jwtAuthMiddleware,handleRedirect);



//edit button
router.get("/edit/:id",getShortnerEditPage);
router.put("/edit/:id", updateShortner)



//delete the url
router.get("/delete/:id",deleteShortner);

/*
This way, Express will call these functions only when the route is hit, and it will automatically pass req and res to them.


❌ Incorrect:
js
Copy code
router.get("/", renderForm(req, res));
Here, you're calling the function immediately when the file loads — but Express expects a function reference, not the result of calling the function.

*/