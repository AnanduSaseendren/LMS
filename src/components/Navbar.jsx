import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {

    return (

        <motion.nav
            initial={{ y: -60 }}
            animate={{ y: 0 }}
            className="bg-indigo-600 text-white p-4 flex justify-between items-center shadow-lg"
        >

            <h1 className="text-2xl font-bold">LMS</h1>

            <div className="space-x-6">

                <Link className="hover:text-yellow-300" to="/">Home</Link>
                <Link className="hover:text-yellow-300" to="/courses">Courses</Link>
                <Link className="hover:text-yellow-300" to="/login">Login</Link>
                <Link className="hover:text-yellow-300" to="/signup">Signup</Link>

            </div>

        </motion.nav>

    )

}

export default Navbar;