import { useEffect, useState } from "react";
import API from "../services/api";
import CourseCard from "../components/CourseCard";

function Courses() {

    const [courses, setCourses] = useState([]);

    useEffect(() => {

        API.get("/courses")
            .then(res => setCourses(res.data));

    }, []);

    return (

        <div className="p-10 bg-gray-100 min-h-screen">

            <h1 className="text-3xl font-bold text-center mb-8">
                All Courses
            </h1>

            <div className="flex flex-wrap justify-center">

                {courses.map(course => (
                    <CourseCard key={course._id} course={course} />
                ))}

            </div>

        </div>

    )

}

export default Courses;