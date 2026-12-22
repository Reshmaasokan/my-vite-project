import {mainContext} from "./global-content"
import useFetch from "../hook/fetchhk";

export default function Context({children}){

const students=useFetch();


return(
    <mainContext.Provider value={students}>
        {children}
    </mainContext.Provider>
    
);
}


