function AttendanceTable({ history, loading }) {

  // Loading state
  if (loading) {
    return (
      <div className="attendance-card">
        <h2>Attendance History</h2>
        <p>Loading attendance history...</p>
      </div>
    );
  }

  // No attendance records
  if (!history || history.length === 0) {
    return (
      <div className="attendance-card">
        <h2>Attendance History</h2>
        <p>No attendance records found.</p>
      </div>
    );
  }

  return (
    <div className="attendance-card">
      <h2>Attendance History</h2>

      <table className="attendance-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Working Hours</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {history.map((record) => (
            <tr key={record._id}>
              <td>
                {new Date(record.date).toLocaleDateString()}
              </td>

              <td>
                {record.checkIn
                  ? new Date(record.checkIn).toLocaleTimeString()
                  : "--"}
              </td>

              <td>
                {record.checkOut
                  ? new Date(record.checkOut).toLocaleTimeString()
                  : "--"}
              </td>

              <td>
                {record.workingHours ?? 0} hrs
              </td>

              <td>
                {record.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceTable;