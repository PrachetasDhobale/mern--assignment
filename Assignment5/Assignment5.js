
const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];

 console.log(students);

 const studentDetails = students.map(student => ({
    name: student.name,
    email: student.email,
    course: student.course
}));
console.log(studentDetails);

 const mernStudents = students.filter(student => student.course === "MERN Stack");
console.log(mernStudents);

 const highScorers = students.filter(student => student.marks > 75);
console.log(highScorers);

 const student = students.find(student => student.id === 3);
console.log(student);

 const sortedStudents = [...students].sort((a, b) => b.marks - a.marks);
console.log(sortedStudents);

 const upperNames = students.map(student => student.name.toUpperCase());
console.log(upperNames);
