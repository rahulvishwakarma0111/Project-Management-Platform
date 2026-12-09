import dotenv from "dotenv";
import app from "../app.js";
import connectDB from "./db/index.js";

dotenv.config({
    path: "./.env",
    // override: true
});

const PORT = process.env.PORT || 8000;

connectDB()
    .then(() => {
        console.log("Database connected successfully");

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
        process.exit(1);
    });



