import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            const res = await API.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            const role = res.data.user.role;

            if (role === "student") {
                navigate("/student-dashboard");
            } else {
                navigate("/instructor-dashboard");
            }

        } catch (err) {

            alert("Login failed");

        }

    };

    return (

        <div className="flex justify-center items-center h-screen bg-gray-100">

            <div className="bg-white p-8 rounded shadow w-96">

                <h2 className="text-2xl mb-4">Login</h2>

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

                <button
                    className="bg-indigo-600 text-white w-full p-2 rounded"
                    onClick={handleLogin}
                >

                    Login

                </button>

            </div>

        </div>

    )

}

export default Login;