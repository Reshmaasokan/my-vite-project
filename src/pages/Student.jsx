import { Button } from "bootstrap"
import { useState } from "react"
import { fetchApicall } from "../../Service/ServiceCall"

export default function Student(){

    const [details,setDetails]=useState({})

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
                const reponse=await fetchApicall("students","post",details)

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
                <div className="d-flex gap-2">
                    <label htmlFor="Name" className="form-label">Student Name</label>
                    <input type="text" className="form-control" name="name" placeholder="enter student name" onChange={handlechange}></input>
                </div>

                <div className="d-flex gap-2" >
                    <label htmlFor="Age" className="form-label">Student Age</label>
                    <input type="text" className="form-control" name="age" placeholder="enter student age" onChange={handlechange}></input>
                </div>

                <div className="d-flex gap-2">
                    <label htmlFor="City" className="form-label">Student City</label>
                    <input type="text" className="form-control" name="city" placeholder="enter student city" onChange={handlechange}></input>
                </div>

                <button type="submit" className="btn btn-primary">Submit</button>
            </div>
        </form>
        </>
    )
}