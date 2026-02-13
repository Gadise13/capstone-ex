import { useEffect, useMemo, useState } from "react";
import { getVolunteerDashboard } from "../services/dashboardService";
import "../styles/VolunteerDashboard.css";

export default function VolunteerDashboard() {
  const userRaw = localStorage.getItem("user");
  const user = userRaw ? JSON.parse(userRaw) : null;

  const firstName = user?.first_name || "";
  const lastName = user?.last_name || "";
  const email = user?.email || "";

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      if (!user) return;

      setLoading(true);
      setError("");

      try {
        const data = await getVolunteerDashboard();
        setDashboard(data);
      } catch (err) {
        setError(err?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  const fallbackSessionRequests = useMemo(
    () => [
      {
        sessionId: 1,
        newcomerName: "Alisha booked a new session",
        when: "Nov 28 5–6 PM",
        action: "acceptDecline"
      },
      {
        sessionId: 2,
        newcomerName: "Richa wants to reschedule",
        when: "Oct 1, 5–6 PM → Oct 3, 7–8 PM",
        action: "acceptDecline"
      },
      {
        sessionId: 3,
        newcomerName: "Pranav cancelled upcoming session",
        when: "Nov 22, 5–6 PM",
        action: "dismiss"
      }
    ],
    []
  );

  if (!user) {
    return (
      <div className="vd-page">
        <div className="vd-container">
          <h1 className="vd-welcome">Volunteer Dashboard</h1>
          <p className="vd-loading">No user data found. Please sign in again.</p>
        </div>
      </div>
    );
  }

  const volunteer = dashboard?.volunteer || {};
  const profileCompletion = volunteer.profileCompletion ?? 80;

  const assignedNewcomers = dashboard?.assignedNewcomers || [];
  const sessionRequests = dashboard?.sessionRequests || [];
  const upcomingSessions = dashboard?.upcomingSessions || [];

  const fullName = `${firstName} ${lastName}`.trim() || "Volunteer";

  const displayedSessionRequests = sessionRequests.length
    ? sessionRequests
    : fallbackSessionRequests;

  const assignedFirst = assignedNewcomers[0] || null;

  return (
    <div className="vd-page">
      <div className="vd-topbar">
        <div className="vd-brand">NewCanadian</div>

        <div className="vd-nav">
          <a className="active" href="/volunteer-dashboard">
            Dashboard
          </a>
          <a href="/my-sessions">My sessions</a>
          <a href="/messages">Messages</a>
        </div>

        <div className="vd-icons">
          <button className="vd-icon-btn" aria-label="Apps" type="button">
            <span className="vd-icon-grid"></span>
          </button>

          <button className="vd-icon-btn" aria-label="Notifications" type="button">
            <span className="vd-icon-bell"></span>
          </button>

          <button className="vd-icon-btn" aria-label="Profile" type="button">
            <span className="vd-icon-user"></span>
          </button>
        </div>
      </div>

      <div className="vd-container">
        <h1 className="vd-welcome">Welcome, {fullName}!</h1>
        <p className="vd-subtitle">Here’s what’s happening with your sessions today.</p>

        <p style={{ margin: "0 0 18px", color: "#111", fontWeight: 700 }}>
          Email: <span style={{ fontWeight: 600 }}>{email}</span>
        </p>

        <div className="vd-grid">
          <div className="vd-left">
            <div className="vd-card">
              <div className="vd-card-title">Profile {profileCompletion}% complete</div>
              <div className="vd-pilltext">
                Finish your profile to help newcomers get a better match
              </div>

              <div className="vd-btn-row">
                <button
                  className="vd-btn vd-btn-black"
                  type="button"
                  onClick={() => alert("Complete Profile")}
                >
                  Complete Profile
                </button>
              </div>
            </div>

            <div className="vd-card">
              <div className="vd-card-title">Your Assigned newcomers</div>

              <div className="vd-assigned">
                <div className="vd-avatar" />
                <div style={{ flex: 1 }}>
                  <p className="vd-name">
                    {assignedFirst?.name || "No assigned newcomer"}
                  </p>
                  <p className="vd-meta">Native language: {assignedFirst?.language || "—"}</p>
                  <p className="vd-meta">
                    English language level: {assignedFirst?.level || "—"}
                  </p>
                </div>
              </div>

              <div className="vd-btn-row">
                <button
                  className="vd-btn vd-btn-black"
                  type="button"
                  onClick={() => alert("View All")}
                >
                  View All
                </button>
              </div>
            </div>

            <div className="vd-card">
              <div className="vd-card-title">Upcoming sessions</div>

              <div className="vd-row">
                <div className="vd-calendar" />
                <div>
                  <p className="vd-upcoming-lines">
                    {upcomingSessions[0]?.line1 || "Today 5 PM — Session with Alex"}
                    <br />
                    {upcomingSessions[0]?.line2 || "Tmrw 1 PM — Session with Ali"}
                  </p>
                </div>
              </div>

              <div className="vd-btn-row">
                <button
                  className="vd-btn vd-btn-black"
                  type="button"
                  onClick={() => alert("View details")}
                >
                  View details
                </button>
              </div>
            </div>
          </div>

          <div className="vd-right">
            <div className="vd-card">
              <div className="vd-topspace">
                <div className="vd-card-title" style={{ marginBottom: 0 }}>
                  Session requests/changes
                </div>
              </div>

              {loading ? <p className="vd-loading">Loading dashboard data...</p> : null}
              {error ? <p className="vd-smallstate">{error}</p> : null}

              {displayedSessionRequests.map((s) => (
                <div className="vd-mini" key={s.sessionId}>
                  <div className="vd-mini-left">
                    <p className="vd-mini-title">{s.newcomerName}</p>
                    <p className="vd-mini-sub">{s.when || `${s.date || ""} ${s.time || ""}`}</p>
                  </div>

                  <div className="vd-mini-actions">
                    {s.action === "dismiss" ? (
                      <button
                        className="vd-btn vd-btn-grey"
                        type="button"
                        onClick={() => alert("Dismiss")}
                      >
                        Dismiss
                      </button>
                    ) : (
                      <>
                        <button
                          className="vd-btn vd-btn-black"
                          type="button"
                          onClick={() => alert("Accept")}
                        >
                          Accept
                        </button>
                        <button
                          className="vd-btn vd-btn-grey"
                          type="button"
                          onClick={() => alert("Decline")}
                        >
                          Decline
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="vd-card">
              <div className="vd-card-title">Resources</div>
              <ul className="vd-links">
                <li>
                  <button className="vd-linkbtn" type="button">
                    How to conduct a session
                  </button>
                </li>
                <li>
                  <button className="vd-linkbtn" type="button">
                    Newcomer guidance tips
                  </button>
                </li>
                <li>
                  <button className="vd-linkbtn" type="button">
                    Conversation topics
                  </button>
                </li>
                <li>
                  <button className="vd-linkbtn" type="button">
                    Volunteer handbook
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
