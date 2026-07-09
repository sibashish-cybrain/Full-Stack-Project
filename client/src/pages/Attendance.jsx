import { useState, useEffect } from "react";
import "../styles/Attendance.css";
import {
  getTodayAttendance,
  getAttendanceHistory,
} from "../Services/attendanceServices";

import OverviewCard from "../components/OverviewCard";
import TimingCard from "../components/TimingCard";
import QuickActions from "../components/QuickActions";
import CalendarCard from "../components/CalendarCard";
import AttendanceTable from "../components/AttendanceTable";
import WeeklySummary from "../components/WeeklySummary";

function Attendance() {
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [attendanceHistory, setAttendanceHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch today's attendance
  const fetchTodayAttendance = async () => {
    try {
      setLoading(true);

      const response = await getTodayAttendance();
      setTodayAttendance(response.attendance);

    } catch (error) {
      console.error("Error fetching today's attendance:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch attendance history
  const fetchAttendanceHistory = async () => {
    try {
      const response = await getAttendanceHistory();

      // Change this if your backend returns a different key
      setAttendanceHistory(response.attendance);

    } catch (error) {
      console.error("Error fetching attendance history:", error);
    }
  };

  const refreshAttendance = async () => {
  await Promise.all([
    fetchTodayAttendance(),
    fetchAttendanceHistory(),
  ]);
};

  useEffect(() => {
    fetchTodayAttendance();
    fetchAttendanceHistory();
    refreshAttendance();
  }, []);

  return (
    <div className="attendance-page">
      <h1 className="attendance-title">
        Attendance Dashboard
      </h1>

      <div className="top-section">
        <OverviewCard
          attendance={todayAttendance}
          loading={loading}
        />

        <TimingCard
          attendance={todayAttendance}
          loading={loading}
        />

        <QuickActions
          attendance={todayAttendance}
          refreshAttendance={refreshAttendance}
        />
      </div>

      <div className="calendar-section">
        <CalendarCard
            history={attendanceHistory}
        />
      </div>

      <div className="history-section">
        <AttendanceTable
          history={attendanceHistory}
          loading={loading}
        />
      </div>

      <div className="summary-section">
        <WeeklySummary
    history={attendanceHistory}
/>
      </div>
    </div>
  );
}

export default Attendance;