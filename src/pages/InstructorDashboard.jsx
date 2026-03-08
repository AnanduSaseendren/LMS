import { useState } from "react";
import API from "../services/api";

function InstructorDashboard() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [thumbnail, setThumbnail] = useState("");

    const createCourse = async () => {

        try {

            await API.post("/courses", {
                title,
                description,
                category,
                thumbnail
            });

            alert("Course Created");

        } catch (err) {

            alert("Error creating course");

        }

    };

    return (

        <div className="p-10">

            <h1 className="text-3xl mb-6">Instructor Dashboard</h1>

            <div className="bg-white p-6 shadow rounded w-96">

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Course Title"
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Description"
                    onChange={(e) => setDescription(e.target.value)}
                />

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Category"
                    onChange={(e) => setCategory(e.target.value)}
                />

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Thumbnail URL"
                    onChange={(e) => setThumbnail(e.target.value)}
                />

                <button
                    className="bg-green-600 text-white p-2 w-full rounded"
                    onClick={createCourse}
                >

                    Create Course

                </button>

            </div>

        </div>

    )

}

export default InstructorDashboard;