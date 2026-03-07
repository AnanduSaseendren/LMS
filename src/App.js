import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import StudentDashboard from "./pages/StudentDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";

function App() {
  return (
   <>
   <BrowserRouter>
   <Navbar/>

   <Routes>

    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/signup" element={<Signup/>}/>
    <Route path="/courses" element={<Courses/>}/>
    <Route path="/course/:id" element={<CourseDetails/>}/>
    <Route path="/student-dashboard" element={<StudentDashboard/>}/>
    <Route path="/instructor-dashboard" element={<InstructorDashboard/>}/>
   </Routes>
   </BrowserRouter>
   
   </>
  );
}

export default App;
