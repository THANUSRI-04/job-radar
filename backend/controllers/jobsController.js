const db = require("../config/db");

const getAllJobs = (req, res) => {

    const sql = "SELECT * FROM jobs";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }
        return res.status(200).json({
            jobs: result
        });
    });
}
/*
{
    "jobs": [
        {
            "id": 1,
            "title": "Software Engineer",
            "company": "Deloitte"
        }
    ]
}
*/

module.exports = { getAllJobs };