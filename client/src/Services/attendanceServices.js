import axios from "axios";

const ATD_API_URL = "http://localhost:5000/api/attendance";

export const checkIn = async () => {
  const response = await axios.post(
    `${ATD_API_URL}/check-in`,
    {},
    {
      withCredentials: true,
    }
  );
  return response.data;
};

export const checkOut = async () => {
  const response = await axios.post(
    `${ATD_API_URL}/check-out`,
    {},
    {
      withCredentials: true,
    }
  );
  return response.data;
};

export const getTodayAttendance = async () => {
  const response = await axios.get(`${ATD_API_URL}/today`, {
    withCredentials: true,
  });
  return response.data;
};

export const getAttendanceHistory = async () => {
  const response = await axios.get(`${ATD_API_URL}/history`, {
    withCredentials: true,
  });
  return response.data;
};