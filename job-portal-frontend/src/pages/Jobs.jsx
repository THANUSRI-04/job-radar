
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import '../styles/Jobs.css';
function Jobs() {

    const { category } = useParams();

    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");
    const [jobType, setJobType] = useState("All");
    const [experience, setExperience] = useState("All");
    const [savedJobs, setSavedJobs] = useState([]);
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        async function fetchJobs() {

            try {
                const response = await fetch('http://localhost:5000/api/jobs');
                const data = await response.json();
                if (response.ok) {
                    setJobs(data.jobs);
                }
            } catch (error) {
                console.log("Error fetching jobs:", error);
            }
        }
        fetchJobs();
    }, [])

    const filteredJobs = jobs.filter((job) => {
        return (
            job.category == category &&
            job.title.toLowerCase().includes(search.toLowerCase()) &&
            job.location.toLowerCase().includes(location.toLowerCase()) &&
            (jobType === "All" || job.type === jobType) &&
            (experience === "All" || job.experience === experience)
        );
    })

    async function handleBookmark(jobId) {

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login to save job");
            return;
        }

        const isSaved = savedJobs.includes(jobId);

        try {
            const response = await fetch(`http://localhost:5000/api/saved-jobs/${isSaved ? "unsave" : "save"}`,
                {
                    method: isSaved ? "DELETE" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ jobId })
                }
            );

            const data = await response.json();
            if (!response.ok) {
                alert(data.message);
                return;
            }
            if (isSaved) {
                setSavedJobs(savedJobs.filter(id => id !== jobId));
            } else {
                setSavedJobs([...savedJobs, jobId]);
            }
        } catch (error) {
            console.log("Bookmark error:", error);
        }
    }
    function clearfilters() {
        setSearch("");
        setLocation("");
        setJobType("All");
        setExperience("All");
    }
    useEffect(() => {
        async function fetchSavedJobs() {
            const token = localStorage.getItem("token");

            if (!token) {
                return;
            }

            try {
                const response = await fetch(
                    "http://localhost:5000/api/saved-jobs/my-saved-jobs",
                    {
                        headers: {
                            authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    const savedJobIds = data.savedJobs.map(job => job.id);
                    setSavedJobs(savedJobIds);
                }
            } catch (error) {
                console.log("Error fetching saved jobs:", error)
            }
        }
        fetchSavedJobs();
    }, []);

    function applyJob(url) {
        if (!url) {
            return alert("Application link is not available");
        }

        window.open(url, "_blank", "noopener,noreferrer");
    }
    return (
        <div className="jobs-page">
            <h1>{category} Jobs</h1>

            <div className="filters">
                <input type="text" placeholder="Search job title"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)} />

                <input type="text" placeholder="Enter location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)} />

                <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
                    <option value="All">All Job Types</option>
                    <option value="Internship">Internships</option>
                    <option value="Full-time">Full-time</option>
                </select>

                <select value={experience} onChange={(e) => setExperience(e.target.value)}>
                    <option value="All">All Experience</option>
                    <option value="Fresher">Fresher</option>
                    <option value="0-2 Years">0-2 Years</option>
                </select>

                <button onClick={clearfilters}>Clear Filters</button>
            </div>

            <div className="job-list">
                <h2>Available Jobs ({filteredJobs.length})</h2>

                {
                    filteredJobs.length > 0 ? (
                        filteredJobs.map((job) => (
                            <div className="job-card" key={job.id}>

                                <div className="job-card-header">
                                    <h3>{job.title}</h3>

                                    <button className="bookmark-btn"
                                        onClick={() => { handleBookmark(job.id) }} title="Save Job">
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill={savedJobs.includes(job.id) ? "currentColor" : "none"}
                                            stroke="currentColor"
                                            strokeWidth="2">
                                            <path d="M6 3h12v18l-6-4-6 4V3z" />
                                        </svg>
                                    </button>
                                    <button className="apply-btn" onClick={() => applyJob(job.apply_url)}>Apply Job</button>
                                </div>
                                <p>{job.company}</p>
                                <p>{job.location}</p>
                                <p>{job.type}</p>
                                <p>{job.experience}</p>
                            </div>
                        ))
                    ) : (<p>No jobs found.</p>)
                }
            </div>
        </div>
    );
}

export default Jobs;
