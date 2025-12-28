import { asyncHandler } from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { Booking } from "../models/Booking.js";
import { sendTicketEmail } from "../utils/emailService.js"; 

const createBooking = asyncHandler(async (req, res) => {
    const { 
        userEmail, 
        movieId, 
        movieTitle, 
        theater, 
        date, 
        time, 
        seats, 
        totalPrice, 
        paymentId, 
        poster 
    } = req.body;

    if (!userEmail || !movieId || !seats || !totalPrice) {
        throw new ApiError(400, "Missing required booking details");
    }

    const booking = await Booking.create({
        userEmail,
        movieId,
        movieTitle,
        theater,
        date: date || new Date().toISOString(),
        time,
        seats,
        totalPrice,
        paymentId,
        poster 
    });

    if (!booking) {
        throw new ApiError(500, "Failed to create booking");
    }
    sendTicketEmail(booking); 

    return res.standardSuccess(booking, "Booking confirmed successfully", 201);
});

const getUserBookings = asyncHandler(async (req, res) => {
    const { email } = req.params;
    if (!email) throw new ApiError(400, "Email is required");
    const bookings = await Booking.find({ userEmail: email }).sort({ createdAt: -1 });
    return res.standardSuccess(bookings, "User bookings fetched successfully");
});

export { createBooking, getUserBookings };