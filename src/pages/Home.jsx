import { useNavigate } from "react-router-dom";

export default function Home(){

    const navi=useNavigate()

    return(
        <>

            <div className="text-center h2 fw-bold">Welecome to JSW School</div>

            <div>Welcome user</div>

            <div className="btn btn-primary" onClick={()=>navi("/login")}>StudentLogin</div>

        </>
    )
}