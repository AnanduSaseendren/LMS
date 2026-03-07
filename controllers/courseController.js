import Course from "../models/Course.js";
import Lesson from "../models/Lesson.js";

export const createCourse = async (req, res) => {

    try {

        const { title, description, category, thumbnail } = req.body;

        const course = await Course.create({
            title,
            description,
            category,
            thumbnail,
            instructor: req.user.id
        });

        res.status(201).json(course);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};

export const getCourses = async (req, res) => {

    try {

        const courses = await Course.find()
            .populate("instructor", "name");

        res.json(courses);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};

export const getCourseById = async (req, res) => {

    try {

        const course = await Course.findById(req.params.id)
            .populate("instructor", "name")
            .populate("lessons");

        res.json(course);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};

export const updateCourse = async (req, res) => {

    try {

        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        if (course.instructor.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized" });
        }

        const updatedCourse = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedCourse);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};


export const deleteCourse = async (req, res) => {

    try {

        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        if (course.instructor.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized" });
        }

        await course.deleteOne();

        res.json({ message: "Course deleted successfully" });

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};

export const addLesson = async (req, res) => {

    try {

        const { title, videoUrl } = req.body;

        const lesson = await Lesson.create({
            title,
            videoUrl,
            course: req.params.courseId
        });

        const course = await Course.findById(req.params.courseId);

        course.lessons.push(lesson._id);

        await course.save();

        res.json(lesson);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};