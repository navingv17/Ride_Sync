import { useState } from "react";
import header from "../assets/header.jpg"
import { useLocation, Link, Outlet } from "react-router-dom";
import API from "../components/api"
function Dashboard() {
    const location=useLocation();
    const [userdata,setUserdata]=useState("")
    function display(){
        setUserdata(location.state)
        console.log(userdata)
    }
    const checkendpoint=async()=>{
        const response=await API.get("/api/get")
        console.log(response.data);
    }
    return ( 
        <div className="flex flex-col ">
        <img src={header} alt="image" className=' mx-auto w-1/' />       
        <nav className="bg-slate-800 text-white ">
        <div className="flex justify-center gap-8">
            <Link to="home">HOMEE</Link>
            <Link to="search">SEARCH</Link>
            <Link to="publish">PUBLISH</Link>
            <Link to="settings">SETTINGS</Link>
        </div>
        </nav>
        <Outlet/>
        {/* <button onClick={()=>checkendpoint()}>API</button> */}
        {/*<div className="flex flex-col justify-center items-center">
        <button className="bg-blue-600 text-white font-medium px-40 py-2 rounded-lg shadow-sm hover:bg-blue-700 active:bg-blue-800  transition-colors cursor-pointer" 
            onClick={display}>Displayy</button> </div>*/}
        </div>
     );
}
export default Dashboard;