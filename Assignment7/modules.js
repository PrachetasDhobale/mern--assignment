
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
        console.log("===============================================");
        await getAllModules();
        console.log("==============================================");
        await getModuleById(3);
        console.log("==============================================");
        await getModulesByCourse(1);
        console.log("==============================================");
        await createModule(1, "Module 1", "Description for Module 1", 10);
        console.log("==============================================");
        await updateModule(3, "Updated Module 1", "Updated description for Module 1", 15);
        console.log("==============================================");
        await updateModuleStatus(3, "completed");

    } catch (error) {
        console.error("Database error:", error);
    } finally {
        await pool.end();
    }
}

async function getAllModules(){
    console.log("Display all modules")
    const [rows] = await pool.execute("SELECT * FROM modules");
    console.log("----------------------------------------------");

    rows.forEach((row)=>{
        console.log(row.module_id+"   course_id: "+row.course_id+"   "+row.module_name+"\ndescription: "+row.description+"\nplanned_hours: "+row.planned_hours+"\nstatus: "+row.status);
        console.log("*******************************************")
    });
}

async function getModuleById(module_id){
    console.log("Display Modules by id")
    const [rows] = await pool.execute('SELECT * FROM modules WHERE module_id = ?',[module_id]);
    console.log("----------------------------------------------");

    rows.forEach((row)=>{
        console.log(row.module_id+"   course_id: "+row.course_id+"   "+row.module_name+"\ndescription: "+row.description+"\nplanned_hours: "+row.planned_hours+"\nstatus: "+row.status);
    });
}

async function getModulesByCourse(course_id){
    console.log("Display Modules by course id")
    const [rows] = await pool.execute('SELECT * FROM modules WHERE course_id = ?',[course_id]);
    console.log("----------------------------------------------");

    rows.forEach((row)=>{
        console.log(row.module_id+"   course_id: "+row.course_id+"   "+row.module_name+"\ndescription: "+row.description+"\nplanned_hours: "+row.planned_hours+"\nstatus: "+row.status);
    });
}

async function createModule(course_id, module_name, description, planned_hours){
    console.log("Create new module ");
    await pool.execute('INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)',[course_id, module_name, description, planned_hours]);
    console.log("----------------------------------------------");
}

async function updateModule(module_id, module_name, description, planned_hours){
    console.log("Update module ");
    await pool.execute('UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?',[module_name, description, planned_hours, module_id]);
    console.log("----------------------------------------------");
}

async function updateModuleStatus(module_id, status){
    console.log("Update module status ");
    await pool.execute('UPDATE modules SET status = ? WHERE module_id = ?',[status, module_id]);
    console.log("----------------------------------------------");
}

async function deleteModule(module_id){
    console.log("Delete module ");
    await pool.execute('DELETE FROM modules WHERE module_id = ?',[module_id]);
    console.log("----------------------------------------------");
}
