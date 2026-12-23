import React, { useState } from "react";
import { useEffect } from "react";
import "../styles/Profile.css";

function Profile() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function fetchProfile() {

            const token = localStorage.getItem("token");

            try {
                const response = await fetch(
                    "http://localhost:5000/api/auth/profile",
                    {
                        method: "GET",
                        headers: {
                            authorization: `Bearer ${token}`
                        }
                    }
                );

                let data = await response.json();

                if (response.ok) {
                    setUser(data.user);
                } else {
                    alert(data.message);
                }
            } catch (error) {
                console.log("Profile error:", error);
            }
        }
        fetchProfile();
    }, []);

    if (!user) {
        return <h2>Loading user...</h2>
    }

    return (
        <div className="profile-page">
            <div className="profile-card">

                <div className="profile-avatar">
                    {user.full_name.charAt(0).toUpperCase()}
                </div>

                <h1>My Profile</h1>
                <p className="profile-subtitle">
                    Welcome to your JobRadar account
                </p>

                <div className="profile-details">

                    <div className="profile-detail">
                        <label>Full Name</label>
                        <p>{user.full_name}</p>
                    </div>

                    <div className="profile-detail">
                        <label>Email Address</label>
                        <p>{user.email}</p>
                    </div>

                </div>

                <div className="profile-footer">
                    <span>JobRadar Member</span>
                </div>

            </div>
        </div>
    );
}

export default Profile;