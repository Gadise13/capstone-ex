import React, { useEffect, useState } from "react";
import { getMyProfile } from "../api/profile";
import { Link } from "react-router-dom";

export default function NewcomerDashboard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await getMyProfile();
        setProfile(data);
      } catch (err) {
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="container">Loading dashboard...</div>;
  if (error) return <div className="container text-danger">{error}</div>;

  return (
    <div className="container py-4">
      <h2>Welcome, {profile.first_name} {profile.last_name}</h2>
      <p className="text-muted">{profile.email}</p>

      <div className="card shadow-sm my-3">
        <div className="card-body">
          <h4>Your Profile</h4>
          <p><strong>Location:</strong> {profile.location}</p>
          <p><strong>Language Level:</strong> {profile.language_level}</p>
          <p><strong>Native Language:</strong> {profile.native_language}</p>
          <p><strong>Availability:</strong> {profile.availability || "Not specified"}</p>
          <p><strong>Bio:</strong> {profile.bio}</p>

          <img
            src={profile.profile_picture_url || "https://via.placeholder.com/120"}
            alt="profile"
            className="mt-3 rounded-circle"
            width={120}
            height={120}
            style={{ objectFit: "cover" }}
          />

          <div className="mt-3 d-flex gap-2">
            <Link to="/profile" className="btn btn-outline-secondary">View Profile</Link>
            <Link to="/profile/edit" className="btn btn-primary">Edit Profile</Link>
          </div>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <h4>Quick Actions</h4>
          <Link to="/matching" className="btn btn-outline-primary w-100 my-1">
            Find a Volunteer Match
          </Link>
          <Link to="/sessions" className="btn btn-outline-success w-100 my-1">
            View Your Sessions
          </Link>
        </div>
      </div>
    </div>
  );
}