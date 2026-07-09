function OverviewCard({ attendance, loading }) {
  if (loading) {
    return (
      <div className="attendance-card">
        <h2>Attendance Overview</h2>
        <p>Loading attendance...</p>
      </div>
    );
  }

  if (!attendance) {
    return (
      <div className="attendance-card">
        <h2>Attendance Overview</h2>

        <div className="status-badge pending">
          Not Checked In
        </div>

        <div className="overview-item">
          <span className="overview-label">🕘 Check In</span>
          <span className="overview-value">--</span>
        </div>

        <div className="overview-item">
          <span className="overview-label">🕕 Check Out</span>
          <span className="overview-value">--</span>
        </div>

        <div className="overview-item">
          <span className="overview-label">⏱ Working Hours</span>
          <span className="overview-value">0 hrs</span>
        </div>
      </div>
    );
  }

  return (
    <div className="attendance-card">
      <h2>Attendance Overview</h2>

      <div
        className={`status-badge ${
          attendance.status === "Present"
            ? "present"
            : "absent"
        }`}
      >
        {attendance.status}
      </div>

      <div className="overview-item">
        <span className="overview-label">
          🕘 Check In
        </span>

        <span className="overview-value">
          {new Date(
            attendance.checkIn
          ).toLocaleTimeString()}
        </span>
      </div>

      <div className="overview-item">
        <span className="overview-label">
          🕕 Check Out
        </span>

        <span className="overview-value">
          {attendance.checkOut
            ? new Date(
                attendance.checkOut
              ).toLocaleTimeString()
            : "--"}
        </span>
      </div>

      <div className="overview-item">
        <span className="overview-label">
          ⏱ Working Hours
        </span>

        <span className="overview-value">
          {attendance.workingHours ?? 0} hrs
        </span>
      </div>
    </div>
  );
}

export default OverviewCard;