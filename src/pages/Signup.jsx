import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Signup() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("student");

    const handleSignup = async (e) => {

        e.preventDefault();

        try {

            await API.post("/auth/register", {
                name,
                email,
                password,
                role
            });

            alert("Account created successfully");

            navigate("/login");

        } catch (err) {

            alert("Signup failed");

        }

    };

    return (

        <div className="flex justify-center items-center h-screen bg-gray-100">

            <form
                onSubmit={handleSignup}
                className="bg-white p-8 rounded shadow w-96"
            >

                <h2 className="text-2xl mb-4 text-center">Signup</h2>

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Name"
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    className="border p-2 w-full mb-3"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <select
                    className="border p-2 w-full mb-3"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                >

                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>

                </select>

                <button className="bg-indigo-600 text-white p-2 w-full rounded">
                    Signup
                </button>

            </form>

        </div>

    )

}

export default Signup;