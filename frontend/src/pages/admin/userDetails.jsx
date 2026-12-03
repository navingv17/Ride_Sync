import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function UserDetails() {

    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {

        const fetchUsers = async () => {

            const token = localStorage.getItem("adminToken");

            if (!token) {
                navigate("/admin/login");
                return;
            }

            try {
                const res = await API.get("/api/admin/users", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("adminToken")}`
                }
        });

                const data = await res.data;
                setUsers(data);

            } catch (error) {
                console.log(error);
            }
        };

        fetchUsers();

    }, [navigate]);

    return (
        <div className="p-8">

            <h2 className="text-2xl font-bold mb-6">
                DATABASEE
            </h2>

            <table className="w-full border">

                <thead className="bg-gray-200">
                    <tr>
                        <th className="p-3 border">Name</th>
                        <th className="p-3 border">Email</th>
                        <th className="p-3 border">Role</th>
                    </tr>
                </thead>

                <tbody>
                    {users.filter((user)=>user.role==="user").map((user) => (
                        <tr key={user._id}>
                            <td className="p-3 border">{user.name}</td>
                            <td className="p-3 border">{user.email}</td>
                            <td className="p-3 border">{user.role}</td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default UserDetails;