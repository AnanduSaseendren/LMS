import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Home() {

    return (

        <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white">

            <motion.h1
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl font-bold mb-4"
            >

                Learn Anything Online

            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mb-6"
            >

                Join thousands of learners worldwide

            </motion.p>

            <Link to="/courses">

                <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg hover:bg-yellow-300">

                    Browse Courses

                </button>

            </Link>

        </div>

    )

}

export default Home;