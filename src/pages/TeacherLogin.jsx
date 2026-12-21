import { useNavigate } from "react-router-dom"
import "../Style/style.css"
import { useState } from "react"
export default function TeacherLogin(){

    const navi=useNavigate()

    const [teach,setTeach]=useState({});

    const handleevent=(e)=>{
        const fieldname=e.target.name
        const fieldvalue=e.target.value
        setTeach({
            ...teach,
            [fieldname]:fieldvalue
        })
    }

    const handleSubmit=(e)=>{
        navi("/register")
        console.log("Login in successfully")
        setTeach({})
        e.target.reset();
    }
    return(
        <>
        <div className="login-container">
            
            <div className="login-form">
                <form  onSubmit={handleSubmit}>
                    <div className="text-center h3">Teacher Login</div>
                    <div>
                        <label htmlFor="tname" className="form-label">Username</label>
                        <input type="text" className="form-control" name="tname" id="tname" onChange={handleevent}/>
                    </div>

                    <div>
                        <label htmlFor="tpassword" className="form-label">Password</label>
                        <input type="password" className="form-control" name="tpassword" id="tpassword" onChange={handleevent} />
                    </div>

                    <div>
                        <button type="submit" className="btn btn-primary mt-3">Login</button>
                    </div>
                </form>
            </div>
        </div>
        </>
    )
}