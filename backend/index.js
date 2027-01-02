import "dotenv/config";
import express from 'express';
import {connectDb} from "./config/Db.js";
import cors from 'cors';
import { router } from "./routes/routes.js";
import { errorHandler } from "./middlewares/errorMiddleware.js";

const APP = express();

APP.use(express.json());
const configuredOrigins = (process.env.FRONTEND_URL || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
const allowedOrigins = new Set([
    "https://mern-todo-client-eoba.onrender.com",
    "https://mern-task-manager-ashy-kappa.vercel.app",
    ...configuredOrigins,
]);

APP.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.has(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
            return callback(null, true);
        }
        return callback(new Error("Origin is not allowed by CORS"));
    }
}));
APP.use(router);
APP.use(errorHandler);

APP.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
});

const startServer = async () => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured");
    }
    await connectDb();
    const port = process.env.PORT || 3000;
    APP.listen(port, "0.0.0.0", () => {
        console.log(`Server running on port ${port}`);
    });
};

startServer().catch((err) => {
    console.error(err.message);
    process.exit(1);
});

