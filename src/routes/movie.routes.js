import { Router } from "express";
import { addMovie, getMovies, getMovieById, deleteMovie } from "../controllers/movie.controller.js";
import { upload } from "../middleware/multer.middleware.js";

const router = Router();

router.route("/")
    .get(getMovies)
    .post(
        upload.fields([
            { name: "image", maxCount: 1 },  
            { name: "banner", maxCount: 1 }  
        ]),
        addMovie
    );

router.route("/:id")
    .get(getMovieById)
    .delete(deleteMovie);

export default router;