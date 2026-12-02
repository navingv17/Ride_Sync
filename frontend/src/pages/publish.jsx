import { useState, useEffect } from "react"
import API from "../components/api"
function Publish() {
    const [form, setForm] = useState({
        driverName: "",from: "",to: "",date: "",departureTime: "",
        seatsAvailable: "",pricePerSeat: "",vehicle: ""
    })
    const [rides, setRides] = useState([])
    const [message, setMessage] = useState("")

    const handleChange = (e) => {
        setForm({...form,
            [e.target.name]: e.target.value
        })
    }

    useEffect(() => {
        const fetchRides = async () => {
        try {
            const response = await API.get("/api/rides/all")
            if (response.data.success) {
                setRides(response.data.rides)
            }
        }
        catch (error) {
            console.log(error.response?.data)
        }
        }
        fetchRides()
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await API.post("/api/rides/publish",{...form,
                    seatsAvailable: Number(form.seatsAvailable),
                    pricePerSeat: Number(form.pricePerSeat)
                }
            )
            if (response.data.success===true) {
                setMessage("Ride published successfully!")
                setForm({
                    driverName: "",from: "",to: "",date: "",departureTime: "",
                    seatsAvailable: "",pricePerSeat: "",vehicle: ""
                })
                fetchRides()
            }
        }
        catch (error) {
            setMessage("Unable to publish ride")
        }
    }
    return (

        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold text-center mb-6">
                Publish Your Ridee
            </h1>
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-lg rounded-xl p-6 max-w-2xl mx-auto space-y-4">
                <h2 className="text-xl font-semibold">
                    Enter Ride Details
                </h2>
                <input type="text" name="driverName" placeholder="Driver Name" value={form.driverName} onChange={handleChange} required
                       className="w-full border p-3 rounded-lg"/>

                <div className="grid grid-cols-2 gap-4">
                    <input type="text" name="from" placeholder="From Location" value={form.from} onChange={handleChange} required
                           className="border p-3 rounded-lg"/>
                    <input type="text" name="to" placeholder="To Location" value={form.to} onChange={handleChange} required
                           className="border p-3 rounded-lg"/>
                </div>

                <div className="grid grid-cols-2 gap-4">
                        <input type="date" name="date"  onChange={handleChange}  required
                               className="border p-3 rounded-lg"/>
                        <input type="time" name="departureTime"  onChange={handleChange} required
                               className="border p-3 rounded-lg"/>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <input type="number" name="seatsAvailable" placeholder="Available Seats"  onChange={handleChange} min="1" required
                           className="border p-3 rounded-lg"/>
                    <input type="number" name="pricePerSeat" placeholder="Price Per Seat (₹)"onChange={handleChange} min="0" required
                           className="border p-3 rounded-lg"/>
                </div>

                <select name="vehicle" onChange={handleChange}required 
                        className="w-full border p-3 rounded-lg">
                        <option value="">Select Vehicle</option>
                        <option value="Car">Car</option>
                        <option value="SUV">SUV</option>
                        <option value="Van">Van</option>
                </select>
                
                <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
                    Publish Ride
                </button>
                {message && (<p className="text-center text-green-600">{message}</p>)}
            </form>


            <div className="max-5xl mx-auto mt-8">
                <h2 className="text-2xl font-bold mb-5">
                    Available Published Rides
                </h2>
                {rides.length === 0 ? (
                    <p className="text-center text-gray-500">
                        No rides published yet.
                    </p>
                ) : (
                    <div className="grid md:grid-cols-2 gap-5">
                        {rides.map((ride) => (
                            <div key={ride._id}
                                className="bg-white shadow-md rounded-xl p-5">
                                <div className="flex justify-between">
                                    <h3 className="text-xl font-bold">
                                        {ride.driverName}
                                    </h3>
                                    <span className="text-green-600 font-bold">
                                        ₹{ride.pricePerSeat}/seat
                                    </span>
                                </div>

                                <div className="flex justify-between items-center my-5">

                                    <h3 className="text-lg font-semibold">
                                        {ride.from}
                                    </h3>
                                    <span>→</span>
                                    <h3 className="text-lg font-semibold">
                                        {ride.to}
                                    </h3>
                                </div>
                                <p>
                                    Date: {new Date(ride.date).toLocaleDateString("en-IN")}
                                </p>
                                <p>
                                    Departure: {ride.departureTime}
                                </p>
                                <p>
                                    Available Seats: {ride.seatsAvailable}
                                </p>
                                <p>
                                    Vehicle: {ride.vehicle}
                                </p>
                                <div className="mt-4">
                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                        Published
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Publish