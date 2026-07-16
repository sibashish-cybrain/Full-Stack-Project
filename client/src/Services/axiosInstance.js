import axios from "axios";

// Create a reusable Axios instance with a base URL and cookie support.
const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});

// Intercept every response to handle authentication errors automatically.
api.interceptors.response.use(
  (response) => response,
  
  async (error) => {
    const originalRequest = error.config;

    // Prevent an infinite loop by not retrying the refresh-token request.
    if (
      originalRequest.url === "/auth/refresh-token"
    ) {
      return Promise.reject(error);
    }

    // If the access token has expired, refresh it once and retry the original request.
    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        // Request a new access token using the refresh token.
        await api.post("/auth/refresh-token");

        // Retry the original request after a successful token refresh.
        return api(originalRequest);
      } catch (err) {
        // If refreshing fails, reject the error so the app can handle logout.
        return Promise.reject(err);
      }
    }

    // Pass all other errors back to the calling code.
    return Promise.reject(error);
  }
);

// Export the configured Axios instance for use throughout the application.
export default api;