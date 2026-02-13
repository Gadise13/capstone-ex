const BASE_URL = "http://localhost:5500/api/auth";

export const signup = async (data) => {
    const res = await fetch(`${BASE_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await res.json();

    if(!res.ok) {
        throw new Error(result.error || "Signup failed");
    }
    return result;
};

export const signin = async (data) => {
    const res = await fetch(`${BASE_URL}/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await res.json();

    if (!res.ok) {
        throw new Error(result.error || "Signin failed");
    }
    return result;
};