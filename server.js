import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import schoolRouter from "./src/routes/school.routes.js";

//Initialize Express App
const app = express();
dotenv.config();

//middleware
app.use(express.json());
app.use(morgan("dev"));

// Mount API routes at root so endpoints are available as /addSchool and /listSchools
app.use("/", schoolRouter);

const port = process.env.PORT || 3000;

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})

app.get("/", (req, res) => res.send("API is running and ready for School!"));

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: "Something went wrong on the server!",
        error: err.message
    });
});