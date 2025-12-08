// Acknowledgment: The assistance of generative AI tools were utilized when needed to assist in writing and refining portions of the following code.
// Utility functions for JWT authentication


export const getToken = () => localStorage.getItem("token");

export const setToken = (token) => {
  localStorage.setItem("token", token);
};

export const clearToken = () => {
  localStorage.removeItem("token");
};

export const isLoggedIn = () => {
  return Boolean(getToken());
};
