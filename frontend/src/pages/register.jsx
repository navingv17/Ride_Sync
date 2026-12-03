import { useForm } from "react-hook-form";
import { registerSchema } from "../components/formSchema/registerSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, Link } from "react-router-dom";
import car from "../assets/car.jpg"
import API from "../components/api"
function Register() {
    const {register,handleSubmit,formState:{errors}}=useForm({
        resolver:zodResolver(registerSchema)
    })
    const navigate=useNavigate();

    const onSubmit=async(data)=>{
    console.log(data)
    try{
        const response=await API.post("/api/users/register",data)
        if(response.data.success===true){
            alert("Registered Successfully")
            navigate("/login",{state:data})
        }
        else{
            
            alert("Registration failed")
        }
    }catch(error){
        alert(error.response?.data?.message)
    }
    }    
    return ( 
        <div>
        <div className='text-white bg-linear-to-r from-yellow-500 via-orange-500 to-red-500 text-2xl font-bold flex justify-center'>Welcome to RideSync!</div>
        <br></br>
        <img src={car} alt="A clear description of the image" className=' mx-auto w-1/' /><br></br>  
        <form onSubmit={handleSubmit(onSubmit)}><div className="flex flex-col items-center space-y-7 border border-gray-300 rounded-lg p-4 w-80 mx-auto bg-gray-50">
            <label htmlFor="name" >Name :    <input id="name"className="border border-gray-300 rounded-md px-3 py-2 focus:outline-2 focus:outline-offset-2 focus:outline-blue-600"
            type="text" placeholder="Enter your name" {...register("name")}/>
            <p className="text-red-600 mt-1">{errors.name?.message}</p></label>

            <label htmlFor="email">Email :    <input id="email"className="border border-gray-300 rounded-md px-3 py-2 focus:outline-2 focus:outline-offset-2 focus:outline-blue-600"
            type="email" placeholder="Enter email id" {...register("email")}/>
            <p className="text-red-600 mt-1">{errors.email?.message}</p></label>

            <label htmlFor="pass">Password : <input id="pass" className="border border-gray-300 rounded-md px-3 py-2 focus:outline-2 focus:outline-offset-2 focus:outline-blue-600"
            type="password" placeholder="Enter password" {...register("password")}/>
            <p className="text-red-600 mt-1">{errors.password?.message}</p></label>

            <button className="bg-blue-600 text-white font-medium px-4 py-2 rounded-lg shadow-sm hover:bg-blue-700 active:bg-blue-800  transition-colors cursor-pointer" 
            type="submit">Register</button></div>
        </form><br></br>
        <p className="text-center">Already have an account?  <Link className="text-blue-700" to="/login">Login</Link></p>
        </div>
     );
    }
export default Register;