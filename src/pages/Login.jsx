import { useState } from "react";
import API from "../services/api";
import { motion } from "framer-motion";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        const res = await API.post("/auth/login", { email, password });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        alert("Login Successful");

    };

    return (

        <div className="flex justify-center items-center h-screen bg-gradient-to-r from-indigo-500 to-purple-600">

            <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="bg-white p-8 rounded-xl shadow-lg w-96"
            >

                <h2 className="text-2xl font-bold mb-6 text-center">
                    Login
                </h2>

                <input
                    className="border p-2 w-full mb-4 rounded"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    className="border p-2 w-full mb-4 rounded"
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    className="bg-indigo-600 text-white w-full p-2 rounded hover:bg-indigo-700"
                    onClick={handleLogin}
                >

                    Login

                </button>

            </motion.div>

        </div>

    )

}

export default Login;