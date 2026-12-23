const express = require('express');

const { saveJob , unsaveJob ,getSavedJobs} = require("../controllers/savedJobsController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();
router.post("/save",authMiddleware,saveJob);
router.delete("/unsave",authMiddleware,unsaveJob);
router.get("/my-saved-jobs",authMiddleware,getSavedJobs);
module.exports = router;