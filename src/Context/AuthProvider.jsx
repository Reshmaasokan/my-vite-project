import { useNavigate } from "react-router-dom"
import { Authcontext } from "./AuthContext"
import { useState } from "react"
export default function AuthProvider({children}){
   

    const [loginstatus,setLoginStatus]=useState(!!localStorage.getItem("token"))
    
    return(
        <>
        <Authcontext.Provider value={{loginstatus,setLoginStatus}}>
            {children}
        </Authcontext.Provider>
        
        </>
    )
}