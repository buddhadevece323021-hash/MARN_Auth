import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import{ connectDB }from "./config/mongoDB.js";
import authRouter from "./rotes/authRoute.js";
import userRouter from "./rotes/userRoute.js";

// app configaretion...
const app = express();
const port = process.env.PORT || 1000;

// DB connection...
connectDB();

// frontend URL...
const allowedOrigins = ['http://localhost:5173']

// middleware....
app.use(express.json());
app.use(cookieParser());

// allow cookies/authorization headers..
app.use(cors({origin:allowedOrigins, credentials: true }));


//api end point
app.get("/", (req, res) => {res.send("Hello user!!");});
app.use('/api/auth',authRouter);
app.use('/api/user',userRouter);

app.listen(port, () => {
    console.log(`Server started at port ${port}`);
})