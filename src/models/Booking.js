import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    userEmail: { type: String, required: true },
    movieId: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true },
    movieTitle: { type: String, required: true },
    theater: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    seats: { type: [String], required: true },
    totalPrice: { type: Number, required: true },
    paymentId: { type: String, required: true },
    poster: { type: String }, 
    status: { type: String, default: "Confirmed", enum: ["Confirmed", "Cancelled"] }
}, {
    timestamps: true
});

export const Booking = mongoose.model("Booking", bookingSchema);