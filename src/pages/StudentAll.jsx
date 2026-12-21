import { useEffect, useState } from "react"
import { fetchApicall } from "../../Service/ServiceCall"

export default function StudentAll(){

    const [students,setStudents]=useState([])

    useEffect(()=>
        {
            fetchApicall("studs","get")
            .then((data)=>setStudents(data))
            .catch(error=>console.log("Error occurs::>",error))
        },[]
    )
    
    return(
        <>
        <div className="text-center fw-bold">Class A</div>
        <div>{students.map((value,index)=>(
            <>
            <div key={value.id || index}>
                <div className="d-flex gap-2">
                        <div>{value.name}</div>
                        <div>{value.dept}</div>
                </div>
            </div>
            <div>----------</div>
            </>
        ))}</div>
        </>
    )
}