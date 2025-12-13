//← MongoDB connection
// Steps to connect to MySQL server
/*
1.   Create a connection file (e.g., config/db.js)" means  Create a JavaScript file (usually named db.js) in a folder (commonly named config) where you define and export the MySQL connection logic using a library like mysql2/promise
2.    Create a Database (only once manually or via query)
3,    Create a Table (only once manually or via query)
4.    Perform CRUD Operations
*/

 
import mysql2 from "mysql2/promise";

let db;

const MAX_RETRIES = 10;
const DELAY = 3000; // 3 seconds

export async function connectDB(retries = MAX_RETRIES) {
  try {
    db = await mysql2.createConnection({
      host: "mysql",        // Docker service name
      user: "root",
      password: "root",
      database: "Url_Shortner",
    });

    console.log("✅ MySQL Connected");

    await createTables();

  } catch (err) {
    console.error(`❌ DB connection failed. Retries left: ${retries}`);

    if (retries === 0) {
      console.error("❌ MySQL not reachable. Exiting.");
      process.exit(1);
    }

    await new Promise(res => setTimeout(res, DELAY));
    return connectDB(retries - 1);
  }
}

async function createTables() {

  await db.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      firstName VARCHAR(100) NOT NULL,
      lastName VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS urlShortner (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT,
      oringinal_url VARCHAR(255) NOT NULL UNIQUE,
      short_url VARCHAR(100) NOT NULL UNIQUE,
      FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
    )
  `);

  console.log("✅ Tables ensured");
}

export function getDB() {
  if (!db) throw new Error("DB not initialized");
  return db;
}




/*



🔗 Foreign Key Concept Recap
A foreign key is a rule in the database that says:
“In this column, you can only store values that already exist in another table.”






❌ With Foreign Key: Error on Invalid Data
Situation:
You have two tables:
  > users (stores valid user IDs)
  > urlshortener (stores URLs created by users)


And you set a foreign key constraint like this:

sql
Copy
Edit
FOREIGN KEY (user_id) REFERENCES users(id)



Now you try this:
sql
Copy
Edit
INSERT INTO urlshortener (original_url, short_url, user_id)
VALUES ('https://example.com', 'ex1', 9999);

But if there's no user with id 9999 in the users table...

👉 Result: ❌ Error!
The database stops you.
Because user_id = 9999 doesn’t point to any real user.
✅ This protects your data from being incorrect or “orphaned.”





🟡 Without Foreign Key: No Error, But Bad Data
If no foreign key constraint is set:
You run the same query:

sql
Copy
Edit
INSERT INTO urlshortener (original_url, short_url, user_id)
VALUES ('https://example.com', 'ex1', 9999);
👉 Result: ✅ Query succeeds.

BUT…
There’s no user with ID 9999.
The URL now exists in your database...
...but it's linked to a user who doesn't exist!

🎯 This is called a "data inconsistency":
You have a record (urlshortener) referring to nothing in users.

Later, your app might crash or show invalid data when trying to fetch that user.





*/









 



// This way, each user can have the same original URL without violating the constraint.
// db.execute(`
//    ALTER TABLE urlShortner
// DROP INDEX oringinal_url,  -- only if this exact index exists
// ADD UNIQUE (oringinal_url, user_id);

   
// `)


// create database
// await db.execute("create database Url_Shortner");


// create table for urlShortner

 


// creat the url shortner table
// await db.execute(`create table urlShortner(
//    id int auto_increment primary key,
//    user_id int,
//    oringinal_url varchar(100) not null unique,
//    short_url varchar(100) not null unique,
//    foreign key (user_id) references users(id)
// )`)

 

// creat table for User( Registration)
// await db.execute(`
//   CREATE TABLE users (
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     firstName VARCHAR(100) NOT NULL,
//     lastName VARCHAR(100) NOT NULL,
//     email VARCHAR(100) NOT NULL UNIQUE,
//     password VARCHAR(100) NOT NULL
//   )
// `);

 


   





















/*
✅ .code Command – Meaning in Terminal



You're running a command in the terminal — not writing code itself. Here's what it means:

   Part             	        Meaning
-> code            	    This is the command to open Visual Studio Code from the terminal.
-> .	                This means "current directory" in terminal language.

🔍 So **code .** means:
"Open the current folder in Visual Studio Code."

*/
 