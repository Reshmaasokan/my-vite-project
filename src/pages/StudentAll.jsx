import { useEffect, useState } from "react"
import { fetchApicall } from "../../Service/ServiceCall"
import "../Style/style.css"
import useFetch from "../hook/fetchhk"
import useDelete from "../hook/deletehk";
export default function StudentAll(){

    const students=useFetch();

    const deleteStudent=useDelete()
    

    const handleDelete=async(id)=>{
        try {
            await deleteStudent(id)
            console.log("deleted successfully")
        } catch(error) {
             console.log("Unable to delete student:", error);
        }
        
    }
    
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
                        <td key={value.id||index}>{index+1}</td>
                        <td>{value.name}</td>
                        <td>{value.dept}</td>
                        <td>{value.city}</td>
                        <td><button className="btn btn-danger" onClick={handleDelete(value.id)}>Delete</button></td>
                    </tr>

                    </>

                ))}</tbody>
               
            </table>

        </div>

        
        </>
    )
}