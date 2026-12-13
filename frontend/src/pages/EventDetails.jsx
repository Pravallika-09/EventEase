
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    CalendarDays,
    MapPin,
    Users,
    Ticket,
    ArrowLeft
} from "lucide-react";

import { getEventById } from "../services/eventService";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

function EventDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);

    const [bookingData, setBookingData] = useState({
        customerName: "",
        email: "",
        seats: 1
    });

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const data = await getEventById(id);
                setEvent(data);
            } catch (error) {
                console.error("Error fetching event:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id]);

    const handleChange = (e) => {
        setBookingData({
            ...bookingData,
            [e.target.name]: e.target.value
        });
    };

    const handleBooking = async (e) => {
        e.preventDefault();

        if (Number(bookingData.seats) > event.availableSeats) {
            alert("Not enough seats available.");
            return;
        }

        setBookingLoading(true);

        try {
            const response = await api.post("/bookings", {
                eventId: id,
                customerName: bookingData.customerName,
                email: bookingData.email,
                seats: Number(bookingData.seats)
            });

            alert(response.data.message);

            const updatedEvent = await getEventById(id);
            setEvent(updatedEvent);

            setBookingData({
                customerName: "",
                email: "",
                seats: 1
            });
        } catch (error) {
            console.error("Booking error:", error);
            alert(error.response?.data?.message || "Booking failed.");
        } finally {
            setBookingLoading(false);
        }
    };

    const bookedSeats = event
        ? event.capacity - event.availableSeats
        : 0;

    return (
        <div className="event-details-layout">
            <Sidebar />

            <main className="event-details-main">
                {loading ? (
                    <div className="event-loading">Loading event...</div>
                ) : !event ? (
                    <div className="event-loading">Event not found.</div>
                ) : (
                    <div className="event-details-page">
                        <div className="event-details-container">

                            <button
                                className="event-back-button"
                                onClick={() => navigate("/events")}
                            >
                                <ArrowLeft size={18} />
                                Back to Events
                            </button>

                            <div className="event-details-layout-content">

                                <section className="event-information">
                                    <span className="event-details-category">
                                        {event.category}
                                    </span>

                                    <h1>{event.title}</h1>

                                    <p className="event-details-description">
                                        {event.description}
                                    </p>

                                    <div className="event-info-grid">
                                        <div className="event-info-item">
                                            <CalendarDays size={24} />
                                            <div>
                                                <span>Event Date</span>
                                                <strong>
                                                    {new Date(event.date).toLocaleDateString(
                                                        "en-IN",
                                                        {
                                                            day: "numeric",
                                                            month: "long",
                                                            year: "numeric"
                                                        }
                                                    )}
                                                </strong>
                                            </div>
                                        </div>

                                        <div className="event-info-item">
                                            <MapPin size={24} />
                                            <div>
                                                <span>Venue</span>
                                                <strong>{event.venue}</strong>
                                            </div>
                                        </div>

                                        <div className="event-info-item">
                                            <Users size={24} />
                                            <div>
                                                <span>Total Capacity</span>
                                                <strong>{event.capacity}</strong>
                                            </div>
                                        </div>

                                        <div className="event-info-item">
                                            <Ticket size={24} />
                                            <div>
                                                <span>Available Seats</span>
                                                <strong>{event.availableSeats}</strong>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="event-seat-overview">
                                        <h3>Seat Overview</h3>

                                        <div className="event-seat-bar">
                                            <div
                                                style={{
                                                    width: `${event.capacity > 0
                                                        ? Math.min(100, (bookedSeats / event.capacity) * 100)
                                                        : 0}%`
                                                }}
                                            />
                                        </div>

                                        <div className="event-seat-numbers">
                                            <span>Booked: {bookedSeats}</span>
                                            <span>Available: {event.availableSeats}</span>
                                        </div>
                                    </div>
                                </section>

                                <section className="event-booking-card">
                                    <div className="booking-heading">
                                        <span>RESERVE YOUR PLACE</span>
                                        <h2>Book Your Seats</h2>
                                        <p>
                                            Enter your details to reserve seats for this event.
                                        </p>
                                    </div>

                                    {event.availableSeats > 0 ? (
                                        <form onSubmit={handleBooking}>
                                            <label>Full Name</label>
                                            <input
                                                type="text"
                                                name="customerName"
                                                placeholder="Enter your name"
                                                value={bookingData.customerName}
                                                onChange={handleChange}
                                                required
                                            />

                                            <label>Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Enter your email"
                                                value={bookingData.email}
                                                onChange={handleChange}
                                                required
                                            />

                                            <label>Number of Seats</label>
                                            <input
                                                type="number"
                                                name="seats"
                                                min="1"
                                                max={event.availableSeats}
                                                value={bookingData.seats}
                                                onChange={handleChange}
                                                required
                                            />

                                            <p className="booking-availability">
                                                {event.availableSeats} seats currently available
                                            </p>

                                            <button
                                                type="submit"
                                                className="confirm-booking-button"
                                                disabled={bookingLoading}
                                            >
                                                {bookingLoading
                                                    ? "Booking..."
                                                    : "Confirm Booking"}
                                            </button>
                                        </form>
                                    ) : (
                                        <div className="sold-out-message">
                                            <h3>Event Fully Booked</h3>
                                            <p>Sorry, no seats are currently available.</p>
                                        </div>
                                    )}
                                </section>

                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default EventDetails;
