import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function CourseCard({ course }) {

    return (

        <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white shadow-lg rounded-xl p-4 m-4 w-80"
        >

            <img
                src={course.thumbnail}
                alt="course"
                className="rounded-lg h-40 w-full object-cover"
            />

            <h3 className="text-xl font-bold mt-3">
                {course.title}
            </h3>

            <p className="text-gray-600">
                {course.description}
            </p>

            <p className="text-sm text-indigo-500 mt-1">
                Instructor: {course.instructor?.name}
            </p>

            <Link to={`/course/${course._id}`}>

                <button className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">

                    View Course

                </button>

            </Link>

        </motion.div>

    )

}

export default CourseCard;