// urlModel.js
import {getDB} from "../config/urlShortnerDB.js";




/* 
const db=getDB();

This line runs immediately when the file is imported, but 
if connectDB() hasn’t been called yet (e.g., your app just started), then getDB() will throw "DB not initialized

*/



 
// get all shortner code
export async function getAllURL(userId) {
    const db=getDB();

    const [rows]=await db.execute(`
        select * from urlShortner where user_id=?
    `,[userId]);
      
    return rows;
}



// save a new short URL
export async function insertUrl(user_id,oringinal_url,short_url) {
    const db=getDB();

      await db.execute(
    'insert into urlShortner (user_id,oringinal_url,short_url) values (?,?,?)',
    [user_id,oringinal_url,short_url]
    );

     
}


// fetch by short code
export async function findUrlByShortCode(userId,shortCode) {
    const db=getDB();
    console.log("🔎 Searching for shortCode:", shortCode);

    const [rows]=await db.execute(
        'select * from urlShortner where short_url=? and user_id=?',[shortCode.trim(),userId]
    );  //Returns a Promise that resolves to rows
    console.log("Rows:", rows);
    return rows;
}



// get link but id
export async function getLinkById(id) {
    const db=getDB();
    
    const [rows]=await db.execute(`
       select * from urlShortner where id=?  `,[id]
    );

    return rows;
}


export async function updateLinkById( oringinal_url, short_url, id) {
    const db=getDB();
    
    const [rows]=await db.execute(`
       update urlShortner set oringinal_url = ?, short_url = ? 
     where id = ?`,[oringinal_url, short_url, id]
    );

    return rows;
}



export async function deleteUrlById(id) {
    const db = getDB();
    await db.execute(`DELETE FROM urlShortner WHERE id = ?`, [id]);
}