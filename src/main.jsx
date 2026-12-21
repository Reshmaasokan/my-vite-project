import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import StudentApp from './app/StudentApp';


function App(){
  const[show,setShow]=useState(true)
  return <div>{show && <StudentApp/>}</div>;
}
createRoot(document.getElementById('root')).render(
  <div>
    <App/>
  </div>
)
