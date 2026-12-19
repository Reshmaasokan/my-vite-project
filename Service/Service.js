
import { url,endpoint,options } from "../constant/constant";

export const getEndpoint=(pathname)=>{
    const path=pathname.includes("/")?pathname.split('/'):pathname
    if(typeof path==="string"){
        var endurl=`${url}${endpoint[path]}`
    }
    else{
        var endurl=`${url}${endpoint[path[0]]}/${path[1]}`
    }

    return endurl;
}

export const getoptions=(method,body)=>{

    options.method=method.toUpperCase()

    if(method==="post"||method==="put"||method==="patch" && body!={}){
        options.body=JSON.stringify(body)
         return options;
    }
    else if(method==="delete"|| method==="get"){
         return options;
    }

   
}