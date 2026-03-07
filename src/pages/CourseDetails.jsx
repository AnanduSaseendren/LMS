import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function CourseDetails() {

    const { id } = useParams();

    const [course, setCourse] = useState({});

    useEffect(() => {

        API.get(`/courses/${id}`)
            .then(res => setCourse(res.data));

    }, [id]);

    return (

        <div className="p-10">

            <h1 className="text-3xl font-bold">
                {course.title}
            </h1>

            <p className="mt-3 text-gray-600">
                {course.description}
            </p>

            <button className="mt-5 bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700">

                Enroll

            </button>

        </div>

    )

}

export default CourseDetails;