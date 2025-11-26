import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRoute from "./routes/authRoute.js";
import noteRouter from "./routes/notesRoute.js";
import { connectDB } from "./lib/db.js";



dotenv.config();

const app = express();
connectDB();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true,              
}));


app.use("/api/auth", authRoute);
app.use("/api/notes", noteRouter);

app.listen(5001, () => console.log("Server running on port 5001"));
