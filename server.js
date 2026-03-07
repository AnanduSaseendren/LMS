import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js"
import courseRoutes from "./routes/courseRoutes.js"
import enrollmentRoutes from "./routes/enrollmentRoutes.js"
import reviewRoutes from "./routes/reviewRoutes.js"


dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/courses",courseRoutes);
app.use("/api/enroll",enrollmentRoutes);
app.use("/api/reviews",reviewRoutes);

app.get("/", (req,res)=>{
    res.send("LMS API Running");
});

const PORT =process.env.PORT ||5000;

app.listen(PORT, ()=>{
    console.log(`server running on ${PORT}`);
});