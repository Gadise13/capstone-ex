import { api } from "./client";

export const getMyProfile = async () => {
  const res = await api.get("/api/profile/me");
  return res.data;
};