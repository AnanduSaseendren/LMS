import { useEffect, useState } from "react";
import API from "../services/api";

function StudentDashboard() {

    const [courses, setCourses] = useState([]);

    useEffect(() => {

        API.get("/enroll")
            .then(res => setCourses(res.data));

    }, []);

    return (

        <div>

            <h2>My Courses</h2>

            {courses.map((course) => (
                <div key={course._id}>
                    <h3>{course.title}</h3>
                </div>
            ))}

        </div>

    )

}

export default StudentDashboard;