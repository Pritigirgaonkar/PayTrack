import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from "./routes/authRoutes.js";

import connectDB from "./config/db.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
// Authentication routes
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.status(200).json({
        sucess: true,
        message: "Welcome to the server",
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try{
        await connectDB();

        app.listen(PORT, () => {
            console.log(`PayTrack server running on port ${PORT}`);

        });
          
    }catch(error){
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();