import { getEndpoint,getoptions } from "./Service"
export const fetchApicall=async(path,method,body)=>{
    try {
            const url=getEndpoint(path)
            const option=getoptions(method,body)
            const response=await fetch(url,option)
            if (!response.ok) {
            throw new Error("Request failed: " + response.status);
        }

            const responsedata=await response.json()
            console.log(response.status)
            console.log(responsedata)
            return responsedata;
            
    } catch (error) {
        console.log("error:::",error)
    }

}