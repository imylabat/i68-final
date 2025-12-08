// Acknowledgment: The assistance of generative AI tools were utilized when needed to assist in writing and refining portions of the following code.

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

// Attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (err) => Promise.reject(err)
);

export default api;
