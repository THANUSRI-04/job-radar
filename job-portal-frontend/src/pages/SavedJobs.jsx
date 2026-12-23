import React, { useEffect, useState } from "react";
import '../styles/SavedJobs.css';

function SavedJobs() {

    const [savedJobs, setSavedJobs] = useState([]);

    useEffect(() => {
        async function fetchSavedJobs() {

            const token = localStorage.getItem("token");

            try {
                const response = await fetch('http://localhost:5000/api/saved-jobs/my-saved-jobs',
                    {
                        headers: {
                            authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();
                if (response.ok) {
                    setSavedJobs(data.savedJobs);
                }
            } catch (error) {
                console.log("Error fetching saved jobs:", error);
            }
        }
        fetchSavedJobs();
    }, []);

    async function handleUnsave(jobId) {
        const token = localStorage.getItem("token");

        try {
            const response = await fetch(
                'http://localhost:5000/api/saved-jobs/unsave',
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                        authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ jobId })
                }
            );

            const data = await response.json();
            if (response.ok) {
                setSavedJobs(savedJobs.filter(job => job.id !== jobId));
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.log("Error removing saved job:", error);
        }
    }
    return (
        <div className="saved-jobs-page">
            <h1>My Saved Jobs</h1>

            <div className="saved-jobs-list">
                {
                    savedJobs.length > 0 ? (
                        savedJobs.map((job) => (
                            <div className="job-card" key={job.id}>
                                <h3>{job.title}</h3>
                                <p>{job.company}</p>
                                <p>{job.location}</p>
                                <p>{job.type}</p>
                                <p>{job.experience}</p>
                                <button onClick={() => handleUnsave(job.id)}>
                                    Remove
                                </button>
                            </div>
                        ))
                    ) : (<p className="empty-message">You haven't saved any jobs yet.</p>)
                }
            </div>
        </div>
    )
}

export default SavedJobs;