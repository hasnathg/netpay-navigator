const express = require("express");
const cors = require("cors");
require("dotenv").config();


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/",(req,res) =>{
    res.json({message: "NetPay-Navigator backend is running"});
});

// Use calculate route
const calculateRoute = require("./routes/calculateRoute");
app.use("/api/calculate", calculateRoute);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});

