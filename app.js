import "dotenv/config"; 
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { apiResponse } from "./src/utils/apiResponse.js";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN || "*",
    credentials: true
}));

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

app.use(apiResponse);

import movieRouter from "./src/routes/movie.routes.js";
import bookingRouter from "./src/routes/booking.routes.js";

app.use("/api/v1/movies", movieRouter);
app.use("/api/v1/bookings", bookingRouter);

app.get("/", (req, res) => {
    res.send("API is running...");
});

export { app };