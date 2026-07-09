import { useState, useEffect } from "react";

function TimingCard({ attendance, loading }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Get current date
  const currentDate = currentTime.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Determine attendance status
  let status = "Not Checked In";
  let statusClass = "pending";

  if (attendance) {
    if (attendance.checkOut) {
      status = "Checked Out";
      statusClass = "present";
    } else {
      status = "Working";
      statusClass = "present";
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className="attendance-card">
        <h2>Today's Timings</h2>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="attendance-card">
      <h2>Today's Timings</h2>

      <div className={`status-badge ${statusClass}`}>
        {status}
      </div>

      <div className="overview-item">
        <span className="overview-label">
          📅 Date
        </span>

        <span className="overview-value">
          {currentDate}
        </span>
      </div>

      <div className="overview-item">
        <span className="overview-label">
          🕒 Current Time
        </span>

        <span className="overview-value">
          {currentTime.toLocaleTimeString()}
        </span>
      </div>

      <div className="overview-item">
        <span className="overview-label">
          🕘 Check In
        </span>

        <span className="overview-value">
          {attendance
            ? new Date(attendance.checkIn).toLocaleTimeString()
            : "--"}
        </span>
      </div>

      <div className="overview-item">
        <span className="overview-label">
          🕕 Check Out
        </span>

        <span className="overview-value">
          {attendance?.checkOut
            ? new Date(attendance.checkOut).toLocaleTimeString()
            : "--"}
        </span>
      </div>

      <div className="overview-item">
        <span className="overview-label">
          ⏱ Working Hours
        </span>

        <span className="overview-value">
          {attendance?.workingHours ?? 0} hrs
        </span>
      </div>
    </div>
  );
}

export default TimingCard;