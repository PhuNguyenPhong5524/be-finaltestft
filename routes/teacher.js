
import { Router } from "express";
import { createTeacher, getAllTeachers } from "../controllers/teacher.js";


const routerTeacher = Router();

routerTeacher.post("/teachers", createTeacher);
routerTeacher.get("/teachers", getAllTeachers);

export default routerTeacher;