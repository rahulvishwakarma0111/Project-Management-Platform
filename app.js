import express from "express";
import cors from "cors";
import healthcheckRoutes from "./src/routes/healthcheck.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import cookieParser from "cookie-parser";

const app = express();


// Basic Configurations

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

// CORS Configuration

app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

// Routes Configuration

app.use("/api/v1/healthcheck", healthcheckRoutes);
app.use("/api/v1/auth", authRoutes);

export default app;




// app.js is main entry point of the application. It sets up the Express server and configures middleware, routes, and other settings. The app is then exported for use in other parts of the application, such as the index.js file where it is imported and used to start the server.

// urlencoded is a middleware function in Express that parses incoming requests with URL-encoded payloads. It is based on the body-parser library and is used to handle form submissions and other types of data sent in the URL-encoded format. The extended option allows for rich objects and arrays to be encoded into the URL-encoded format, allowing for a more complex data structure to be sent in the request body.

// For example, if you have a form that submits data with multiple fields, the urlencoded middleware will parse the incoming request and make the data available in the req.body object. This allows you to easily access and manipulate the submitted data in your route handlers.