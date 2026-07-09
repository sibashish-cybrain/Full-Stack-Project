import { useState } from "react";
import { checkIn, checkOut } from "../Services/attendanceServices";
import { toast } from "react-toastify";

function QuickActions({ attendance, refreshAttendance }) {
  const [checkInLoading, setCheckInLoading] = useState(false);
  const [checkOutLoading, setCheckOutLoading] = useState(false);

  // User can check in only if there's no attendance record for today
  const canCheckIn = attendance === null;

  // User can check out only if they have checked in
  // but haven't checked out yet
  const canCheckOut =
    attendance !== null && attendance.checkOut === null;

  // Handle Check-In
  const handleCheckIn = async () => {
    try {
      setCheckInLoading(true);

      await checkIn();

      // Refresh attendance data
      await refreshAttendance();

      toast.success("Checked in successfully!");

    } catch (error) {
      console.error("Check-In Failed:", error);

      toast.error(
        error.response?.data?.message || "Check-In failed."
      );

    } finally {
      setCheckInLoading(false);
    }
  };

  // Handle Check-Out
  const handleCheckOut = async () => {
    try {
      setCheckOutLoading(true);

      await checkOut();

      // Refresh attendance data
      await refreshAttendance();

      toast.success("Checked out successfully!");

    } catch (error) {
      console.error("Check-Out Failed:", error);

      toast.error(
        error.response?.data?.message || "Check-Out failed."
      );

    } finally {
      setCheckOutLoading(false);
    }
  };

  return (
    <div className="attendance-card">
      <h2>Quick Actions</h2>

      <button
        onClick={handleCheckIn}
        disabled={!canCheckIn || checkInLoading}
      >
        {checkInLoading ? "Checking In..." : "Check In"}
      </button>

      <button
        onClick={handleCheckOut}
        disabled={!canCheckOut || checkOutLoading}
      >
        {checkOutLoading ? "Checking Out..." : "Check Out"}
      </button>
    </div>
  );
}

export default QuickActions;