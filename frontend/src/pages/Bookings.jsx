
import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import { Ticket, Users } from "lucide-react";

function Bookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await api.get("/bookings");
                setBookings(response.data);
            } catch (err) {
                setError("Unable to load bookings. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    const totalSeats = bookings.reduce(
        (total, booking) => total + booking.seats,
        0
    );

    return (
        <div className="bookings-page-layout">
            <Sidebar />

            <main className="bookings-main">
                <div className="bookings-header">
                    <div>
                        <h1>Bookings</h1>
                        <p>View and manage your event reservations.</p>
                    </div>
                </div>

                <div className="booking-stats">
                    <div className="booking-stat-card">
                        <Ticket size={25} />
                        <div>
                            <p>Total Bookings</p>
                            <h2>{bookings.length}</h2>
                        </div>
                    </div>

                    <div className="booking-stat-card">
                        <Users size={25} />
                        <div>
                            <p>Seats Booked</p>
                            <h2>{totalSeats}</h2>
                        </div>
                    </div>
                </div>

                <section className="bookings-section">
                    <h2>All Reservations</h2>

                    {loading ? (
                        <p>Loading bookings...</p>
                    ) : error ? (
                        <p>{error}</p>
                    ) : bookings.length === 0 ? (
                        <p>No bookings found.</p>
                    ) : (
                        <div className="bookings-table-wrapper">
                            <table className="bookings-table">
                                <thead>
                                    <tr>
                                        <th>Customer</th>
                                        <th>Event</th>
                                        <th>Email</th>
                                        <th>Seats</th>
                                        <th>Venue</th>
                                        <th>Booking Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {bookings.map((booking) => (
                                        <tr key={booking._id}>
                                            <td>{booking.customerName}</td>
                                            <td>{booking.event?.title || "Event unavailable"}</td>
                                            <td>{booking.email}</td>
                                            <td>{booking.seats}</td>
                                            <td>{booking.event?.venue || "N/A"}</td>
                                            <td>
                                                {new Date(booking.createdAt).toLocaleDateString("en-IN")}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default Bookings;
