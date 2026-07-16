import api from "./axiosInstance";

const ATD_API_URL = "/attendance";

// Check In
export const checkIn = async () => {
  const response = await api.post(
    `${ATD_API_URL}/check-in`
  );
  return response.data;
};

// Check Out
export const checkOut = async () => {
  const response = await api.post(
    `${ATD_API_URL}/check-out`
  );
  return response.data;
};

// Get Today's Attendance
export const getTodayAttendance = async () => {
  const response = await api.get(
    `${ATD_API_URL}/today`
  );
  return response.data;
};

// Get Attendance History
export const getAttendanceHistory = async () => {
  const response = await api.get(
    `${ATD_API_URL}/history`
  );
  return response.data;
};