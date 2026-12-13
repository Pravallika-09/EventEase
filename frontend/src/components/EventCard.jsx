
import React from "react";
import { useNavigate } from "react-router-dom";

function EventCard({ event, onDelete }) {
    const navigate = useNavigate();

    return (
        <div className="event-card">
            <h2>{event.title}</h2>
            <p>{event.description}</p>
            <p>Category: {event.category}</p>
            <p>Date: {new Date(event.date).toLocaleDateString()}</p>
            <p>Venue: {event.venue}</p>
            <p>Available Seats: {event.availableSeats}</p>

            <button onClick={() => navigate(`/event/${event._id}`)}>
                View Details
            </button>

            <button onClick={() => navigate(`/edit-event/${event._id}`)}>
                Edit
            </button>

            <button onClick={() => onDelete(event._id)}>
                Delete
            </button>
        </div>
    );
}

export default EventCard;
