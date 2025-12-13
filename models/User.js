import { getDB } from "../config/urlShortnerDB.js";

export async function findUser(email) {
    const db=getDB();
    const [row]= await db.execute(`select * from users where email=?
        
    `,[email]);

    return row;

}

export async function insertUser(firstName,lastName,email,password) {
      const db = getDB();
    await db.execute(
        `INSERT INTO users (firstName, lastName, email, password) VALUES (?, ?, ?, ?)`,
        [firstName, lastName, email, password]
    );

}