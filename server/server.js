const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const dishRoutes = require("./Routes/dishRoutes");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/dishes", dishRoutes);
const PORT = process.env.PORT || 5000;
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(PORT, () => {
            console.log("Server running on port", PORT);
        });
    })
    .catch((err) => {
        console.error("DB connection error:", err);
    });
