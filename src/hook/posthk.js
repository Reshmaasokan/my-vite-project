import { useEffect, useState } from "react"
import { fetchApicall } from "../../Service/ServiceCall"
export default function usePosthk(){
    const createStudent=async (details)=>{
        return await fetchApicall("studs","post",details)
    }
    return createStudent;
}
    