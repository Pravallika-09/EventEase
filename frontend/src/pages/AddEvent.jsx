
import React, { useState } from "react";
import { createEvent } from "../services/eventService";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function AddEvent() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        date: "",
        venue: "",
        capacity: "",
        availableSeats: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (Number(formData.availableSeats) > Number(formData.capacity)) {
            alert("Available seats cannot exceed total seats.");
            return;
        }

        try {
            await createEvent({
                ...formData,
                capacity: Number(formData.capacity),
                availableSeats: Number(formData.availableSeats)
            });

            alert("Event created successfully!");
            navigate("/events");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to create event.");
        }
    };

    return (
        <div className="add-event-layout">
            <Sidebar />

            <main className="add-event-main">
                <div className="add-event">
                    <div className="add-event-container">

                        <p className="dashboard-label">EVENT MANAGEMENT</p>
                        <h1>Add New Event</h1>

                        <p className="form-subtitle">
                            Fill in the details below to create your event.
                        </p>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Event Title</label>
                                <input
                                    name="title"
                                    placeholder="Enter event title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    placeholder="Describe your event"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select category</option>
                                    <option value="Technology">Technology</option>
                                    <option value="Education">Education</option>
                                    <option value="Sports">Sports</option>
                                    <option value="Cultural">Cultural</option>
                                    <option value="Workshop">Workshop</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Event Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Venue</label>
                                <input
                                    name="venue"
                                    placeholder="Enter event venue"
                                    value={formData.venue}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Total Seats</label>
                                    <input
                                        type="number"
                                        name="capacity"
                                        placeholder="Total seats"
                                        min="1"
                                        value={formData.capacity}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Available Seats</label>
                                    <input
                                        type="number"
                                        name="availableSeats"
                                        placeholder="Available seats"
                                        min="0"
                                        max={formData.capacity || undefined}
                                        value={formData.availableSeats}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="submit">Create Event</button>

                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() => navigate("/events")}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            </main>
        </div>
    );
}

export default AddEvent;
