
import  { Router } from "express";
import { createTeacherPosition, getAllTeacherPositions } from "../controllers/teacherPosition.js";

const routerTeacherPosition = Router();

routerTeacherPosition.post("/teacher-positions", createTeacherPosition);
routerTeacherPosition.get("/teacher-positions", getAllTeacherPositions);


export default routerTeacherPosition;