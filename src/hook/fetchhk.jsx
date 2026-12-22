import { useEffect, useState } from "react"
import { fetchApicall } from "../../Service/ServiceCall"

export default function useFetch(){

    const [gstudent,setGstudent]=useState([])
    useEffect(()=>{
        fetchApicall("studs","get")
        .then(data=>console.log(data))
        .then(data=>setGstudent(data))
        .catch(error=>console.log("Error::>",error))
    },[])
    

    return(

        <>

        </>
    )
}