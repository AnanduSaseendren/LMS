import { useEffect, useState } from "react";
import API from "../services/api";

function StudentDashboard() {

    const [courses, setCourses] = useState([]);

    useEffect(() => {

        API.get("/enroll")
            .then(res => setCourses(res.data));

    }, []);

    return (

        <div className="p-10">

            <h1 className="text-3xl mb-6">My Courses</h1>

            {courses.map(course => (
                <div key={course._id} className="border p-4 mb-3">

                    <h3>{course.title}</h3>

                </div>
            ))}

        </div>

    )

}

export default StudentDashboard;