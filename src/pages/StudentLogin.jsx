import { useState } from "react"
import { fetchApicall } from "../../Service/ServiceCall"
import { useNavigate } from "react-router-dom"

export default function StudentLogin(){

    const [details,setDetails]=useState({})

    const [students,setStudents]=useState({})

    const navi=useNavigate()
    const handleview=async()=>{
        navi("/viewAll")
        try{
            const getresponse=await fetchApicall("studs","get")
            console.log("Response from aspring boot",getresponse)
            setStudents(getresponse.json())
        }
        catch(error){
                console.log("Fetching failed",error)
        }
    }

    const handlechange=(e)=>{
        const fieldname=e.target.name
        const fieldvalue=e.target.value
        setDetails({
            ...details,
            [fieldname]:fieldvalue
        })
    }

    const handleSubmit=async (e)=>{
        e.preventDefault()
            console.log("Submit button clicked!");
            
            try{
                console.log("Sending student details:", details);
                const reponse=await fetchApicall("studs","post",details)

                console.log("Response from spring boot:",reponse)
                setDetails({});
                e.target.reset();
            }
            catch(error){
                console.log("submission failed",error)
            }
};
    return(
        <>
        <div className="h5 text-center fw-bold">Student form</div>
        <form onSubmit={handleSubmit}>
            <div className="container d-flex flex-column gap-3">

                <div className="d-flex">
                    <label htmlFor="Name" className="form-label">Student Name</label>
                    <input type="text" className="form-control" name="name" placeholder="enter student name" onChange={handlechange}/>
                </div>

                <div className="d-flex" >
                    <label htmlFor="Age" className="form-label">Student Age</label>
                    <input type="text" className="form-control" name="age" placeholder="enter student age" onChange={handlechange}/>
                </div>

                <div className="d-flex">
                    <label htmlFor="City" className="form-label">Student City</label>
                    <input type="text" className="form-control" name="city" placeholder="enter student city" onChange={handlechange}/>
                </div>

                <div className="d-flex">
                    <label htmlFor="dept" className="form-label">Student Department</label>
                    <input type="text" className="form-control" name="dept" placeholder="Enter student city" onChange={handlechange}/>
                </div>

                <button type="submit" className="btn btn-primary">Submit</button>
            </div>
        </form>

        <div className="btn btn-primary m-5" onClick={handleview}>View Student</div>

        </>
    )
}