function WeeklySummary({ history }) {
  // No attendance records
  if (!history || history.length === 0) {
    return (
      <div className="attendance-card">
        <h2>Weekly Summary</h2>
        <p>No attendance data available.</p>
      </div>
    );
  }

  // Count present days
  const presentDays = history.filter(
    (record) => record.status === "Present"
  ).length;

  // Count absent days
  const absentDays = history.filter(
    (record) => record.status === "Absent"
  ).length;

  // Calculate total working hours
  const totalWorkingHours = history.reduce(
    (total, record) => total + (record.workingHours || 0),
    0
  );

  // Calculate attendance percentage
  const attendancePercentage = (
    (presentDays / history.length) *
    100
  ).toFixed(1);

  return (
    <div className="attendance-card">
      <h2>Weekly Summary</h2>

      <div className="summary-grid">

        <div className="summary-box">
          <div className="summary-icon">✅</div>
          <div className="summary-title">
            Present Days
          </div>
          <div className="summary-value">
            {presentDays}
          </div>
        </div>

        <div className="summary-box">
          <div className="summary-icon">❌</div>
          <div className="summary-title">
            Absent Days
          </div>
          <div className="summary-value">
            {absentDays}
          </div>
        </div>

        <div className="summary-box">
          <div className="summary-icon">⏱</div>
          <div className="summary-title">
            Working Hours
          </div>
          <div className="summary-value">
            {totalWorkingHours.toFixed(2)} hrs
          </div>
        </div>

        <div className="summary-box">
          <div className="summary-icon">📊</div>
          <div className="summary-title">
            Attendance
          </div>
          <div className="summary-value">
            {attendancePercentage}%
          </div>
        </div>

      </div>
    </div>
  );
}

export default WeeklySummary;