import { useEffect, useState } from "react"
import { fetchApicall } from "../../Service/ServiceCall"
export default function useDelete(){
    const deleteStudent=async (id)=>{
        try{
            const response=await fetchApicall(`studs/${id}`,"delete");
            console.log("Student deleted Successfully",response);
            return response;
        }
        catch(error){
            console.log("Delete failed",error);
            throw error;
        }
        
    }
    return deleteStudent;
}