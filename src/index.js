import dotenv from "dotenv";
import app from "../app.js";

const PORT = process.env.PORT || 8000;

dotenv.config({
    path: "./.env",
    // override: true
});




app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
