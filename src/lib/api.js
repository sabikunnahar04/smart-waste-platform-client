import { authClient } from "./auth-client";

const API_URL = "http://localhost:5000/api";

export const apiRequest = async (endpoint, options = {}) => {
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error("Please login first!");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.token}`,
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong!");
  }

  return result;
};