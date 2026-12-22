import { useEffect, useState } from "react"
import { fetchApicall } from "../../Service/ServiceCall"
import "../Style/style.css"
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
        <div className="table-align">
            <table className="table-border">
                <thead>
                    <tr>
                        <th>S.no</th>
                        <th>Name</th>
                        <th>Dept</th>
                        <th>City</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>{students.map((value,index)=>(
                    <>
                    <tr>
                        <td key={index}>{value.id}</td>
                        <td>{value.name}</td>
                        <td>{value.dept}</td>
                        <td>{value.city}</td>
                        <td><button className="btn btn-danger">Delete</button></td>
                    </tr>

                    </>

                ))}</tbody>
               
            </table>

        </div>

        
        </>
    )
}