import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function AdminLogin() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await API.post("/api/admin/adminLogin", { email, password });
            if(res.data.success===true){
            const token=localStorage.setItem("adminToken",  res.data.token);
            console.log(token)
            const decode=jwtDecode(response.data.token)
            if(decode.role==="admin"){
                alert("login success")
                navigate("/admin/userdetails");
            }
            else{
                alert("not an admin")
            }    
        }} catch (error) {
            alert(error.res?.data?.message);
        }
      };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form onSubmit={handleLogin}
                className="bg-white p-8 rounded-xl shadow-lg w-96">

                <h2 className="text-2xl font-bold text-center mb-6">
                    Admin Login
                </h2>

                <input type="email"placeholder="Admin Email"
                className="w-full border p-3 rounded mb-4"value={email}onChange={(e) => setEmail(e.target.value)}required />

                <input type="password" placeholder="Password"
                       className="w-full border p-3 rounded mb-4"value={password}onChange={(e) => setPassword(e.target.value)}required />

                <button type="submit"
                    className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700">
                    Login
                </button>

            </form>
        </div>
    );
}

export default AdminLogin;