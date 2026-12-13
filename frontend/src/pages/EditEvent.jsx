
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { getEventById, updateEvent } from "../services/eventService";
import Sidebar from "../components/Sidebar";

function EditEvent() {
    const { id } = useParams();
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

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const event = await getEventById(id);

                setFormData({
                    title: event.title || "",
                    description: event.description || "",
                    category: event.category || "",
                    date: event.date.split("T")[0],
                    venue: event.venue || "",
                    capacity: event.capacity,
                    availableSeats: event.availableSeats
                });
            } catch (error) {
                alert("Unable to load event");
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await updateEvent(id, {
                ...formData,
                capacity: Number(formData.capacity),
                availableSeats: Number(formData.availableSeats)
            });

            alert("Event updated successfully!");
            navigate("/events");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to update event");
        }
    };

    return (
        <div className="edit-event-layout">
            <Sidebar />

            <main className="edit-event-main">
                {loading ? (
                    <p>Loading event...</p>
                ) : (
                    <div className="edit-event-card">
                        <button
                            className="edit-back-button"
                            onClick={() => navigate("/events")}
                        >
                            <ArrowLeft size={18} />
                            Back to Events
                        </button>

                        <div className="edit-event-heading">
                            <span>EVENT MANAGEMENT</span>
                            <h1>Edit Event</h1>
                            <p>Update your event information below.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="edit-event-form">

                            <div className="edit-form-group">
                                <label>Event Title</label>
                                <input
                                    name="title"
                                    placeholder="Enter event title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="edit-form-group">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    placeholder="Describe your event"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="edit-form-row">
                                <div className="edit-form-group">
                                    <label>Category</label>
                                    <input
                                        name="category"
                                        placeholder="Enter category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="edit-form-group">
                                    <label>Event Date</label>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="edit-form-group">
                                <label>Venue</label>
                                <input
                                    name="venue"
                                    placeholder="Enter venue"
                                    value={formData.venue}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="edit-form-row">
                                <div className="edit-form-group">
                                    <label>Total Capacity</label>
                                    <input
                                        type="number"
                                        name="capacity"
                                        min="1"
                                        value={formData.capacity}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="edit-form-group">
                                    <label>Available Seats</label>
                                    <input
                                        type="number"
                                        name="availableSeats"
                                        min="0"
                                        max={formData.capacity}
                                        value={formData.availableSeats}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="edit-save-button">
                                <Save size={18} />
                                Save Changes
                            </button>
                        </form>
                    </div>
                )}
            </main>
        </div>
    );
}

export default EditEvent;
