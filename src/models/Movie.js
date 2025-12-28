import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    image: { type: String, required: true }, // Poster URL
    banner: { type: String, required: true }, // Wide Banner URL
    rating: { type: Number, default: 0 },
    votes: { type: String, default: "0" },
    duration: { type: String, required: true },
    genre: { type: [String], required: true },
    language: { type: String, required: true },
    certificate: { type: String, default: "UA" },
    description: { type: String, required: true },
    trailer: { type: String },
    cast: [{
        name: String,
        role: String,
        image: String
    }]
}, {
    timestamps: true
});

export const Movie = mongoose.model("Movie", movieSchema);