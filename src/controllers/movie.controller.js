import { asyncHandler } from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { Movie } from "../models/Movie.js";
import { uploadonCloudinary } from "../utils/cloudinary.js";
import mongoose from "mongoose";

const addMovie = asyncHandler(async (req, res) => {
    console.log("Incoming Body:", req.body); 

    const imageLocal = req.files?.image?.[0];
    const bannerLocal = req.files?.banner?.[0];

    let imageUrl = req.body.image;
    let bannerUrl = req.body.banner;

    if (imageLocal) {
        const imageUpload = await uploadonCloudinary(imageLocal.buffer);
        if (!imageUpload) throw new ApiError(500, "Failed to upload Poster");
        imageUrl = imageUpload.secure_url;
    }

    if (bannerLocal) {
        const bannerUpload = await uploadonCloudinary(bannerLocal.buffer);
        if (!bannerUpload) throw new ApiError(500, "Failed to upload Banner");
        bannerUrl = bannerUpload.secure_url;
    }

    if (!imageUrl || !bannerUrl) {
         throw new ApiError(400, "Both Poster (image) and Banner are required");
    }

    const { title, duration, description, rating, certificate, trailer } = req.body;

    let cast = [];
    let genre = [];
    try {
        if (req.body.cast) {
           
            cast = typeof req.body.cast === 'string' ? JSON.parse(req.body.cast) : req.body.cast;
        }
        if (req.body.genre) {
            genre = typeof req.body.genre === 'string' ? JSON.parse(req.body.genre) : req.body.genre;
        }
    } catch (error) {
        throw new ApiError(400, "Invalid format for Cast or Genre");
    }

    const movie = await Movie.create({
        title,
        description: description || "No description provided",
        duration,
        rating: rating || 0,
        certificate: certificate || "UA",
        trailer: trailer || "",
        language: req.body.language || "Hindi",
        image: imageUrl,
        banner: bannerUrl,
        cast,
        genre
    });

    return res.standardSuccess(movie, "Movie added successfully", 201);
});

const getMovies = asyncHandler(async (req, res) => {
    const movies = await Movie.find({}).sort({ createdAt: -1 });
    return res.standardSuccess(movies, "Movies fetched successfully");
});

const getMovieById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!id || id === "undefined" || !mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid Movie ID format");
    }

    const movie = await Movie.findById(id);

    if (!movie) {
        throw new ApiError(404, "Movie not found");
    }

    return res.standardSuccess(movie, "Movie fetched successfully");
});


const deleteMovie = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid Movie ID format");
    }

    const deletedMovie = await Movie.findByIdAndDelete(id);

    if (!deletedMovie) {
        throw new ApiError(404, "Movie not found");
    }

    return res.standardSuccess(deletedMovie, "Movie deleted successfully");
});

export { addMovie, getMovies, getMovieById, deleteMovie };