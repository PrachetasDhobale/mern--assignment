const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

 const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl: false,
    enableKeepAlive: true,
    allowPublicKeyRetrieval: true
});

main();
async function main(){
    try {
         const users =await displayAllUsers();
        console.log(users);

        const usersbyid=await getUserById(4);
        console.log(usersbyid);
          
        const userbymail=await getUserByEmail("priya@gmail.com");
        console.log(userbymail);

        // const getUser=await createUser("Prachetas","prachetas@gmail.com","prachetas123","7397802556","Software Developer","admin","active");
        // console.log(getUser);

        // const usersupdate=await updateUser("Aryan Jadhav","7057880878","Web Developer",3);
        // console.log(usersupdate);

        // const updatestatus=await updateUserStatus("Inactive",4);
        // console.log(updatestatus);
         
        //await updateUserStatus(3,"Active");
        //console.log("==============================================");
        const deleteuser=await deleteUser(3);
        console.log(deleteuser);
        //await deleteUser(4);

    } catch (error) {
        console.error("Database error:", error);
    } finally {
        await pool.end(); 
    }
}
        
async function displayAllUsers(){
   try{
        console.log("----------------------------------------------");
        console.log("Display all User")
        const query = "select * from users";
    const [rows] = await pool.execute(query);
    return rows;}
    catch(error){
        console.log(error);
        console.log("----------------------------------------------");
    }}

async function getUserById(user_id){
    console.log("Display User by ID")  
    try{
        const query="select * from users where user_id=?";
        const[rows]= await pool.execute(query,[user_id]);
        return rows;
    }
     catch(error){
        console.log(error);
        console.log("----------------------------------------------");
    }

}

async function getUserByEmail(email){
    console.log("Display User by Email")
    try{

        const query="select * from users where email=?";
        const[rows]=await pool.execute(query,[email]);
        return rows;
    }
    catch(error){
        console.log(error);
                console.log("----------------------------------------------");
    }
}

//  async function createUser(name, email, password, phone, designation, role, status){
//     try{
// const query=" insert into users (name, email, password, phone, designation, role, status) values(?,?,?,?,?,?,?) "
// const [rows]=await pool.execute(query,[name, email, password, phone, designation, role, status]);
//     }
//     catch(error){
//         console.log(error);
//         console.log("----------------------------------------------");

//     }
//  }



// async function updateUser(name,phone,designation,user_id){
//     console.log("user updated")
//     try{
//      const query="update users set name=?,phone=?,designation=?  where user_id=? ";
//      const[rows]=  await pool.execute(query,[name,phone,designation,user_id]);
//     }
//     catch(error){
//         console.log(error);
//         console.log("----------------------------------------------");

//     }
// }

// async function updateUserStatus(status,user_id){
//     console.log("users status updated");
//     try{
//         const query="update users set status=? where user_id=?";
//         const[rows]=await pool.execute(query,[status,user_id]);
//     }
//      catch(error){
//         console.log(error);
//         console.log("----------------------------------------------");

//     }
// }

async function deleteUser(user_id){
    console.log("deleted user successfully");
    try{
const query = "DELETE FROM users WHERE user_id=?";       
 const[rows]=await pool.execute(query,[user_id]);
    }
    catch(error){
        console.log(error);
        console.log("----------------------------------");
    }
}

