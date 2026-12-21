import { BrowserRouter,Route, Routes } from "react-router-dom"
import StudentAll from "../pages/StudentAll"
import Home from "../pages/Home"
import StudentLogin from "../pages/StudentLogin"
import TeacherLogin from "../pages/TeacherLogin";
import StudentRegister from "../pages/StudentRegister";
export default function Studentrouter(){
    return (
      <>
        <BrowserRouter>
          <Routes>
            <Route path="/" index element={<Home/>}/>
            <Route path="/register" element={<StudentRegister/>}/>
            <Route path="/viewAll" element={<StudentAll />} />
            <Route path="/studentlogin" element={<StudentLogin/>}/>
            <Route path="/teacherlogin" element={<TeacherLogin/>}/>
          </Routes>
        </BrowserRouter>
      </>
    );
}