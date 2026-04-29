import express from "express";
import mongoose from "mongoose";
import routerUser  from "./routes/user.js";
import routerTeacher from "./routes/teacher.js";    
import routerTeacherPosition from "./routes/teacherPosition.js";
import cors from "cors";

const app = express();
const PORT = 8080;
app.use(express.json());
app.use(cors());



mongoose.connect(
    `mongodb://127.0.0.1:27017/final-test`
)


app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.use("/", routerUser);
app.use("/", routerTeacher);
app.use("/", routerTeacherPosition);

app.listen(PORT, () => {
    console.log("Server is running on port: " + PORT);
});