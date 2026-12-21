import { BrowserRouter,Router,Route } from "react-router-dom"
import StudentAll from "../pages/StudentAll"
import Home from "../pages/Home"
import StudentLogin from "../pages/StudentLogin"
export default function Studentrouter(){
    return(
        <>
        <BrowserRouter>
        <Router>
            <Route index element={Home}>Home</Route>
            <Route path="/login" element={StudentLogin}/>
            <Route path="/viewAll" element={StudentAll}/>
        </Router>


        </BrowserRouter>

        </>
    )
}