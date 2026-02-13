export async function getVolunteerDashboard() {
  const token = localStorage.getItem("token");

  const response = await fetch(
    "http://localhost:5500/api/dashboard/volunteer/profile",
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` })
      }
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load dashboard");
  }

  return data;
}
