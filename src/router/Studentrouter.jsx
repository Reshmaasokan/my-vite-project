import { BrowserRouter,Route, Routes } from "react-router-dom"
import StudentAll from "../pages/StudentAll"
import Home from "../pages/Home"
import StudentLogin from "../pages/StudentLogin"
export default function Studentrouter(){
    return (
      <>
        <BrowserRouter>
          <Routes>
            <Route path="/" index element={<Home/>}/>
            <Route path="/login" element={<StudentLogin/>}/>
            <Route path="/viewAll" element={<StudentAll />} />
          </Routes>
        </BrowserRouter>
      </>
    );
}