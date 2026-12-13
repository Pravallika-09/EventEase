
const Booking = require("../models/Booking");
const Event = require("../models/Event");

// Create a new booking
const createBooking = async (req, res) => {
    try {
        const { eventId, customerName, email, seats } = req.body;

        if (!eventId || !customerName || !email || !seats) {
            return res.status(400).json({
                message: "Please provide all booking details."
            });
        }

        const seatCount = Number(seats);

        if (!Number.isInteger(seatCount) || seatCount < 1) {
            return res.status(400).json({
                message: "Please enter a valid number of seats."
            });
        }

        const event = await Event.findOneAndUpdate(
            {
                _id: eventId,
                availableSeats: { $gte: seatCount }
            },
            {
                $inc: { availableSeats: -seatCount }
            },
            { new: true }
        );

        if (!event) {
            const existingEvent = await Event.findById(eventId);

            if (!existingEvent) {
                return res.status(404).json({
                    message: "Event not found."
                });
            }

            return res.status(400).json({
                message: "Not enough seats available."
            });
        }

        try {
            const booking = await Booking.create({
                event: eventId,
                customerName: customerName.trim(),
                email: email.trim(),
                seats: seatCount
            });

            res.status(201).json({
                message: "Booking successful!",
                booking,
                availableSeats: event.availableSeats
            });
        } catch (error) {
            await Event.findByIdAndUpdate(eventId, {
                $inc: { availableSeats: seatCount }
            });

            throw error;
        }

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all bookings
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("event", "title date venue category")
            .sort({ createdAt: -1 });

        res.status(200).json(bookings);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createBooking,
    getAllBookings
};
