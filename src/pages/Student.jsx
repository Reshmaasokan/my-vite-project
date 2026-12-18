import { Button } from "bootstrap"
import { useState } from "react"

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
            console.log("Sending student details:", details);

        try {
        const response = await fetch("http://localhost:8080/api/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(details)
        });

            if (!response.ok) {
                throw new Error("Request failed: " + response.status)
            }

        const data = await response.json();

        console.log("Response from Spring Boot:", data);

        setDetails({})
        e.target.reset();

    } catch (error) {
        console.log("Error:", error);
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