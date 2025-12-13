import { getAllURL,findUrlByShortCode,insertUrl,getLinkById,updateLinkById,deleteUrlById } from "../models/urlShortner.js";
 import { getDB } from "../config/urlShortnerDB.js";
import { createUrlSchema } from "../validations/urlSchema.js";



// when you use express-session, a session object(req.session) is automatically created for each client after they log in(or when you assign something to it).
// you store it after successful login

export async function renderForm(req,res){
    const userId=  req.userId; 

    // Avoid repeating if (!req.session.userId) in every route
    // better: use isAuthenticated middleware before every routes to check that req.session.userId is undefined(it is undefined becuse its value will set after the login so before logine if your try to render the home page will give erro so first login) or not 

//     if (!userId) {
//   return res.status(400).send("User not logged in or session expired");
// }
    const url= await getAllURL(userId); // her url is promise, not the actual data

     
    const db=getDB();
    const [row]= await db.execute(`select * from users where id=?

    `,[userId]);

    

      res.render("Home",{ url ,
         isLoggedIn: !!req.userId,  // tell the home page that you login or not 

         email:row[0].email,
      });
}

 






export async function  handleShorten(req,res){
    const userId=  req.userId;


    // zod validation 
    const parsed=createUrlSchema.safeParse(req.body);
    if(!parsed.success){
        console.log(parsed.error.issues[0].message);
       return  res.status(400).json({
            success:false,
            error:parsed.error.issues[0].message
        })
    }



    const {oringinal_url,short_url}=req.body;

    if(!oringinal_url || !short_url){
        return res.status(400).json({
            success:false,
            message:"both filed are requied",
            error:"both filed are requied"
        })
    }

    try{

        // find shortCode exits or not for particular user only
        const existing=await findUrlByShortCode(userId, short_url);
        if(existing && existing.length > 0){
            return res.json({
                success:false,
                message:"short code alreadt exits.",
                error:"short code alreadt exits."

            })
        }

      await  insertUrl(userId,oringinal_url,short_url);
        res.json({ success: true, message: 'Short URL saved!' });

    }catch(err){
         let errorMessage = 'Something went wrong.';  //⚠️ Default error message



         // // 🔍 Check if it's a duplicate entry error (MySQL-specific)
         if(err.code==='ER_DUP_ENTRY'){
            if(err.message.includes('short_url')){
                 errorMessage = 'Short code already exists. Please choose another.';
            }else if(err.message.includes("oringinal_ur")){
                errorMessage = 'URL already shortened.';
            }else{
                errorMessage = 'Duplicate value found.';
            }
         }

           res.status(400).json({ success: false, message: errorMessage,error:errorMessage });

    }

}




export async function handleRedirect(req,res){

    const userId=  req.userId; 
    const shortCode=req.params.shortCode;
    const row= await findUrlByShortCode(userId,shortCode);
    

    //row && --> Checks if row is not null or undefined.
    if(row && row.length > 0){
        const originalURL= row[0].oringinal_url;
        res.redirect(originalURL);
    }else{
        res.status(404).send("Short URL not found");
    }
}




export async function getShortnerEditPage(req,res) {
    try{
        const id=req.params.id;
         
        
        const links=await getLinkById(id);
         
        if(links.length==0){
            return res.status(404).json({
                success:false,
                message:"URL not found"
            })
        }
         const link = links[0]; // Take the first matching record

        // Render your edit form page (EJS example)
        res.render("edit", { link});
        
    }catch(err){
        res.status(500).send("error: ji",err);
    }
    

}



 export async function updateShortner(req, res) {
  try {
    let  id  = req.params.id;
    id = parseInt(id, 10);
    const { oringinal_url, short_url} = req.body;

    console.log(oringinal_url,short_url,id);
    const result= await updateLinkById(oringinal_url, short_url,id);
    if(result.length===0){
         return res.status(404).json({ success: false, error: "Link not found" });
    }

    res.json({ success: true, message: "URL updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}




//delete the link
export async function deleteShortner(req,res) {

    try{
         let  id  = req.params.id;
         await deleteUrlById(id);
        //  res.json({ success: true, message: "URL delete successfully" });
         res.redirect("/");
    } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
    
}
}







/*
Q- when i write the same url for differnt user why it give "url areldy exits"?

    You're encountering this issue because your database schema likely has a UNIQUE constraint on the original_url column, but not scoped to each user. 
    So when one user shortens a URL, another user trying to shorten the same URL gets a duplicate entry error — even though it should be allowed per user.


our original_url field is probably globally unique, like:
    sql
    Copy
    Edit
    UNIQUE (original_url)
This means no two rows in the entire table can have the same original URL — even for different users



✅ Solution
To allow the same URL to be shortened by different users independently, you need to change the unique constraint to:

        UNIQUE (original_url, user_id)  -->That’s a composite unique key (also called a multi-column unique constraint) — it means the combination of the two columns must be unique, not each column individually.
This way, each user can have the same original URL without violating the constraint.

*/