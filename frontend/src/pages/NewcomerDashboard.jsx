import { useEffect, useState } from "react";
import axios from "axios";
import "./NewcomerDashboard.css";

const NewcomerDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [match, setMatch] = useState([]);
  const [schedule, setSchedule] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const headers = { Authorization: `Bearer ${token}` };

    axios.get("/api/dashboard/newcomer/profile", { headers })
      .then(res => setProfile(res.data))
      .catch(err => console.error(err));

    axios.get("/api/dashboard/newcomer/match", { headers })
      .then(res => setMatch(res.data))
      .catch(err => console.error(err));

    axios.get("/api/dashboard/newcomer/schedule", { headers })
      .then(res => setSchedule(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Welcome, {profile ? profile.name : "Newcomer"}</h1>

      {profile && (
        <div className="card profile-card">
          <h2>Profile</h2>
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Language Level:</strong> {profile.language_level}</p>
          <p><strong>Bio:</strong> {profile.bio}</p>
        </div>
      )}

      <div className="card match-card">
        <h2>Match</h2>
        {match.length > 0 ? (
          match.map((m, i) => (
            <p key={i}><strong>Status:</strong> {m.status}</p>
          ))
        ) : (
          <p>No match assigned yet</p>
        )}
      </div>

      <div className="card schedule-card">
        <h2>Upcoming Sessions</h2>
        {schedule.length > 0 ? (
          schedule.map((s, i) => (
            <div key={i} className="session-item">
              <p><strong>Date:</strong> {s.session_date}</p>
              <p><strong>Time:</strong> {s.session_time}</p>
              <p><strong>Status:</strong> {s.status}</p>
            </div>
          ))
        ) : (
          <p>No sessions scheduled</p>
        )}
      </div>
    </div>
  );
};

export default NewcomerDashboard;
