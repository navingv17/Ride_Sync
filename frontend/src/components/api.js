import axios from "axios";
const API=axios.create({
    baseURL:"https://ride-sync-backend.vercel.app"
})
export default API;
