import express from "express";

import {
    createCourse,
    getCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    addLesson
} from "../controllers/courseController.js";

import { protect } from "../middleware/authMiddleware.js";
import { instructorOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/",getCourses);

router.get("/:id",getCourseById);

router.post("/",protect, instructorOnly, createCourse);

router.put("/:id",protect, instructorOnly, updateCourse);

router.delete("/:id",protect, instructorOnly, deleteCourse);

router.post("/lesson/:courseld", protect, instructorOnly, addLesson);

export default router;