const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let status = "off";

app.post("/api/status", (req, res) => {
    status = req.body.status;
    res.json({ currentStatus: status });
});

app.get("/api/status", (req, res) => {
    res.json({ currentStatus: status });
});

app.listen(PORT, () => {
    console.log("Server running on port", PORT);
});
