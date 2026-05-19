const express = require("express");

const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const postRoutes = require("./routes/postRoutes");


const app = express();

const PORT = 5000;


// CONNECT DATABASE

connectDB();


// MIDDLEWARE

app.use(cors());

app.use(express.json());

app.use("/uploads", express.static("uploads"));

// ROUTES

app.use("/api/auth", authRoutes);


// HOME ROUTE

app.get("/", (req, res) => {

    res.send("ADUNU FAMILY SERVER RUNNING ❤️");
});


// START SERVER

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);
});

app.use("/api/posts", postRoutes);