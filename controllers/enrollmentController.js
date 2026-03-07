import Course from "../models/Course.js";
import User from "../models/User.js";

export const enrollCourse = async (req, res) => {

    try {

        const courseId = req.params.courseId;
        const userId = req.user.id;

        const course = await Course.findById(courseId);
        const user = await User.findById(userId);

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        if (user.enrolledCourses.includes(courseId)) {
            return res.status(400).json({ message: "Already enrolled" });
        }

        user.enrolledCourses.push(courseId);
        await user.save();

        res.json({ message: "Enrollment successful" });

    } catch (error) {
        res.status(500).json({ message: error.message });

    }

};

export const getEnrolledCourses = async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .populate("enrolledCourses");

        res.json(user.enrolledCourses);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};