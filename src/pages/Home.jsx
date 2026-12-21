import { useNavigate } from "react-router-dom";

export default function Home(){

    const navi=useNavigate()

    return(
        <>

            <div className="text-center h2 fw-bold">Welecome to JSW School</div>

            <div>Welcome user</div>

            <div className="d-flex gap-5 mt-4">    
                <button className="btn btn-primary" onClick={()=>navi("/studentlogin")}>Student Login</button>
                <button className="btn btn-primary" onClick={()=>navi("/teacherlogin")}>Teacher Login</button>
            </div>

        </>
    )
}