import api from "./api"

export const getMyProfile = async () => {
  const res = await api.get("/api/profile/me");
  return res.data;
};

export const updateMyProfile = async (payload) => {
  const res = await api.put("/api/profile/me", payload);
  return res.data;
};
