const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const savedJobsRoutes = require("./routes/savedJobsRoutes");
const jobRoutes = require("./routes/jobRoutes");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

require("./config/db");

app.get("/", (req, res) => {
    res.send("Job radar backend Running");
});

const PORT = process.env.PORT || 5000;

app.use("/api/auth", authRoutes);

app.use('/api/saved-jobs', savedJobsRoutes);

app.use('/api/jobs', jobRoutes);

app.listen(PORT, () => {
    console.log(`server started running on port ${PORT}`)
})