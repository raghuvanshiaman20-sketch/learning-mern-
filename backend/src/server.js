import express from "express";
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv"
import rateLimiter from "./middleware/ratelimiter.js";
dotenv.config()
const app=express();
const PORT=process.env.PORT||5001

// middleware
app.use(express.json());//use to parse json bodies

app.use(rateLimiter);
// simple logging middleware
// app.use((req,res,next) =>{
//     console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//     next();
// });
app.use("/api/notes",notesRoutes);

// first connect to database and then start the server
connectDB().then(() => {
    app.listen(5001,() => {
        console.log("Server started on port:",PORT);
    });
});

