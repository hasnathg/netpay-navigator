const express = require("express");
const router = express.Router();

// Endpoint
router.post("/",(req,res) =>{
    return res.json({
        message: "Calculation endpoint is working",
        receivedData: req.body
    });
});

module.exports = router;


