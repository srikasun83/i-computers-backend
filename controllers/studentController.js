
import Student from "../models/Student.js";
import { isAdmin } from "./userController.js";


export async function getAllStudents(req, res){
   
    try{
        const students = await Student.find();
        res.json(students);
    }catch(error){
        console.error("Error fetching students:", error);
        return res.status(500).json({ message: "Internal Server error" });
    }
   
}

export function createStudent(req, res){
    console.log(req.user);
    if(isAdmin(req)){

            const student = new Student(req.body)
            student.save().then(() =>{
            res.json({message: "Student created successfully"})
        });
    }else{
        res.status(403).json({message: "You need to login as admin to create a student"})
    }      
}