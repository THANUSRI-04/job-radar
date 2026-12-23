const db = require("../config/db");

const saveJob = (req,res) =>{

    const userId = req.user.id;

    const {jobId} = req.body;

    if(!jobId){
        return res.status(400).json({
            message:"Job id is required"
        });
    }
 
    const sql = "INSERT INTO saved_jobs (user_id,job_id) VALUES (? , ?)";

    db.query(sql,[userId,jobId],(err,result)=>{

        if(err){
            if(err.code === 'ER_DUP_ENTRY'){
                return res.status(409).json({
                    message:"Job already saved"
                });
            }

            return res.status(500).json({
                message: "Database error"
            });
        }

        return res.status(201).json({
            message: "Job saved successfully"
        });
    });
};

const unsaveJob = (req,res) =>{
    const userId = req.user.id;
    const {jobId} = req.body;

    const sql = "DELETE FROM saved_jobs WHERE user_id = ? AND job_id = ?";

    db.query(sql,[userId,jobId],(err,result)=>{
        if(err){
            return res.status(500).json({
                message: "Database error"
            });
        }
        if(result.affectedRows===0){
            res.status(404).json({
                message: "Saved job not found"
            });
        }

        return res.status(200).json({
            message:"Job removed from saved jobs"
        });
    });
}

const getSavedJobs = (req,res) => {
    const userId = req.user.id;

    const sql = `
        SELECT jobs.*
        FROM saved_jobs
        JOIN jobs ON saved_jobs.job_id = jobs.id
        WHERE saved_jobs.user_id = ?
        ORDER BY saved_jobs.saved_at DESC
        `;

    db.query(sql,[userId],(err,result) => {
        if(err){
            return res.status(500).json({
                message: "Database error"
            });
        }

        return res.status(200).json({
            savedJobs : result
        });
    });
}
module.exports = { saveJob , unsaveJob ,getSavedJobs};