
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
        await getAllCourses();
        console.log("==============================================");
        await getCourseById(2);
        console.log("==============================================");
        await createCourse("Python Programming","Learn Python from scratch","2027-01-01","2027-03-31",60);
        console.log("==============================================");
        await updateCourse(2,"Advanced Java Programming","Deep dive into Java","2026-07-15","2026-09-15",80);
        console.log("==============================================");
        await updateUserStatus(3,"inactive");
        console.log("==============================================");
        await getCoursesByStatus("ongoing");

    } catch (error) {
        console.error("Database error:", error);
    } finally {
        await pool.end();
    }
}

async function getAllCourses(){
    console.log("Display all courses")
    const [rows] = await pool.execute("SELECT * FROM courses");
    console.log("----------------------------------------------");

    rows.forEach((row)=>{
        console.log(row.course_id+"   "+row.course_name+"\ndescription: "+row.description+"\nstart_date: "+row.start_date+"\nend_date: "+row.end_date+"\ntotal_planned_hours: "+row.total_planned_hours+"\nstatus: "+row.status);
        console.log("*******************************************")
    });
}

async function getCourseById(course_id){
    console.log("Display Courses by id")
    const [rows] = await pool.execute('SELECT * FROM courses WHERE course_id = ?',[course_id]);
    console.log("----------------------------------------------");

    rows.forEach((row)=>{
        console.log(row.course_id+"   "+row.course_name+"\ndescription: "+row.description+"\nstart_date: "+row.start_date+"\nend_date: "+row.end_date+"\ntotal_planned_hours: "+row.total_planned_hours+"\nstatus: "+row.status);
    });
}

async function createCourse(course_name, description, start_date, end_date, total_planned_hours){
    console.log("Create new course ");
    await pool.execute('INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?)',[course_name, description, start_date, end_date, total_planned_hours]);
    console.log("----------------------------------------------");
}

async function updateCourse(course_id, course_name, description, start_date, end_date, total_planned_hours){
    console.log("Update course ");
    await pool.execute('UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?',[course_name, description, start_date, end_date, total_planned_hours, course_id]);
    console.log("----------------------------------------------");
}

async function updateUserStatus(user_id, status){
    console.log("Update user status ");
    await pool.execute('UPDATE users SET status = ? WHERE user_id = ?',[status, user_id]);
    console.log("----------------------------------------------");
}

async function deleteCourse(course_id){
    console.log("Delete course ");
    await pool.execute('DELETE FROM courses WHERE course_id = ?',[course_id]);
    console.log("----------------------------------------------");
}

async function getCoursesByStatus(status){
    console.log("Display Courses by status")
    const [rows] = await pool.execute('SELECT * FROM courses WHERE status = ?',[status]);
    console.log("----------------------------------------------");

    rows.forEach((row)=>{
        console.log(row.course_id+"   "+row.course_name+"\ndescription: "+row.description+"\nstart_date: "+row.start_date+"\nend_date: "+row.end_date+"\ntotal_planned_hours: "+row.total_planned_hours+"\nstatus: "+row.status);
    });
}
