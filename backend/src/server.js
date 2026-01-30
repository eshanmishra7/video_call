
import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import { ENV } from './lib/env.js';
import { connectDB } from './lib/db.js';
import path from 'path';
import cors from 'cors';
import { clerkMiddleware } from '@clerk/express';
import { protectRoute } from './middleware/protectRoute.js';
import chatRoutes from './routes/chatRoutes.js';
import sessionRoutes from './routes/sessionRoutes.js';
const app = express();

console.log(ENV.PORT);
console.log(ENV.DB_URL);
app.get('/', (req, res) => {
    res.status(200).json({ msg: "success from backend" });
})

const __dirname = path.resolve();

//middlewares
app.use(express.json());
app.use(cors({ origin: ENV.CLIENT_URL, credentials: true }));
app.use(clerkMiddleware());


//app.use("/api/inngest",serve({client:inngest,functions}));

app.use("/api/chat", chatRoutes);

app.use("/api/sessions", sessionRoutes);

app.get("/video-calls", protectRoute, (req, res) => {
    res.status(200).json({ "msg": "Access granted to video calls" });
});


const startServer = async () => {
    try {
        await connectDB();
        app.listen(ENV.PORT, () => console.log("Server is running on port", ENV.PORT));
    }
    catch (error) {
        console.log("Error in starting server:", error);
    }
};

startServer();

