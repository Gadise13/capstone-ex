import { useEffect, useState } from "react";
import { getMyProfile, updateMyProfile } from "../services/profileService";
import "../styles/SignUp.css";
import "../styles/Profile.css";

export default function Profile() {
  const userId = 1; 

  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState(null);

  const [avatar, setAvatar] = useState(
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
  );

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    preferredLanguage: "",
    availability: "",
    gender: "",
    location: "",
    bio: "",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getMyProfile(userId);

        setProfile(data || {});
        setForm({
          firstName: data?.firstName || "",
          lastName: data?.lastName || "",
          email: data?.email || "",
          preferredLanguage: data?.preferredLanguage || "",
          availability: data?.availability || "",
          gender: data?.gender || "",
          location: data?.location || "",
          bio: data?.moto || "",
        });
      } catch (err) {
        console.error("Failed to load profile", err);
        setProfile({});
      }
    };

    loadProfile();
  }, [userId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await updateMyProfile(userId, {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email, 
        preferredLanguage: form.preferredLanguage,
        availability: form.availability,
        gender: form.gender,
        location: form.location,
        moto: form.bio,
      });

      alert("Profile updated successfully");
      setEditing(false);
    } catch (err) {
      console.error(err);
      alert("Profile update failed");
    }
  };

  if (!profile) return null;

  return (
    <div className="signup-container">
      <div className="signup-card">

        {/*For view */}
        {!editing ? (
          <>
            <h1 className="signup-title">My Profile</h1>

            <div className="profile-avatar-wrap">
              <img className="profile-avatar" src={avatar} alt="profile" />
            </div>

            <div className="profile-info">
              <p><b>Name:</b> {form.firstName || "-"} {form.lastName || ""}</p>
              <p><b>Email:</b> {form.email || "-"}</p>
              <p><b>Preferred Language:</b> {form.preferredLanguage || "-"}</p>
              <p><b>Availability:</b> {form.availability || "-"}</p>
              <p><b>Gender:</b> {form.gender || "-"}</p>
              <p><b>Location:</b> {form.location || "-"}</p>
              <p className="profile-moto">“{form.bio || "-"}”</p>
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <button
                className="signup-button"
                onClick={() => setEditing(true)}
              >
                Edit Profile
              </button>
            </div>
          </>
        ) : (

          <>
            <h1 className="signup-title">Edit Profile</h1>

            <div className="profile-avatar-wrap">
              <label className="change-photo-label">
                Change Photo
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setAvatar(URL.createObjectURL(file));
                    }
                  }}
                />
              </label>

              <img className="profile-avatar" src={avatar} alt="profile" />
            </div>

            <form className="signup-form" onSubmit={handleUpdate}>

              <div className="form-group">
                <label className="form-label">First Name</label>
                <input
                  className="form-input"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input
                  className="form-input"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  className="form-input"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Preferred Language</label>
                <input
                  className="form-input"
                  name="preferredLanguage"
                  value={form.preferredLanguage}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Availability</label>
                <input
                  className="form-input"
                  name="availability"
                  value={form.availability}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Gender</label>
                <input
                  className="form-input"
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  className="form-input"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Moto</label>
                <input
                  className="form-input"
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="signup-button">
                Update
              </button>

              <button
                type="button"
                className="signup-button ghost"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
