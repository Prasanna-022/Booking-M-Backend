import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import { app } from "./app.js";
import { configureCloudinary } from "./src/utils/cloudinary.js"

dotenv.config({
    path: './.env'
});

configureCloudinary(); 

const PORT = process.env.PORT || 5000;

connectDB()
.then(() => {
    app.on("error", (error) => {
        console.log("ERR: ", error);
        throw error;
    });

    app.listen(PORT, () => {
        console.log(` Server is running at port : ${PORT}`);
    });
})
.catch((err) => {
    console.log("MONGO db connection failed !!! ", err);
});