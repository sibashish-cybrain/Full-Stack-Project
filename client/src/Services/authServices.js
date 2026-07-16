import api from "./axiosInstance";

// Authentication
export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

export const verifyOTP = async (email, otp) => {
  const response = await api.post("/auth/verify-otp", {
    email,
    otp,
  });

  return response.data;
};

export const resendOTP = async (email) => {
  const response = await api.post("/auth/resend-otp", {
    email,
  });

  return response.data;
};

export const loginUser = async (userData) => {
  const response = await api.post("/auth/login", userData);
  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

// User Profile
export const getProfile = async () => {
  const response = await api.get("/auth/profile");
  return response.data;
};

export const updateProfile = async (userData) => {
  const response = await api.put(
    "/auth/update-profile",
    userData
  );
  return response.data;
};

export const uploadProfileImage = async (formData) => {
  const response = await api.put(
    "/auth/upload-profile-image",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const changePassword = async (passwordData) => {
  const response = await api.put(
    "/auth/change-password",
    passwordData
  );
  return response.data;
};

// Admin
export const getAllUsers = async () => {
  const response = await api.get("/admin/users");
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await api.delete(
    `/admin/users/${id}`
  );
  return response.data;
};

// Password Reset
export const forgotPassword = async (email) => {
  const response = await api.post(
    "/auth/forgot-password",
    { email }
  );
  return response.data;
};

export const resetPassword = async (
  token,
  password
) => {
  const response = await api.put(
    `/auth/reset-password/${token}`,
    { password }
  );
  return response.data;
};