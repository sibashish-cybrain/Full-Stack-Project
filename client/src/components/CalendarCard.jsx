import { useState } from "react";
import { holidays } from "../data/holidays";

function CalendarCard({ history }) {
  // Stores the currently displayed month
  const [currentDate, setCurrentDate] = useState(new Date());

  // Get month and year
  const month = currentDate.toLocaleString("default", {
    month: "long",
  });

  const year = currentDate.getFullYear();

  // First day of the current month
  const firstDay = new Date(year, currentDate.getMonth(), 1);

  // Last day of the current month
  const lastDay = new Date(year, currentDate.getMonth() + 1, 0);

  // Total number of days in the month
  const daysInMonth = lastDay.getDate();

  // Day of the week the month starts on (0 = Sunday)
  const startDay = (firstDay.getDay() + 6) % 7;

  // Weekday labels
  const weekDays = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ];

  // Stores all cells of the calendar
  const calendarDays = [];

  // Add empty cells before the first day
  for (let i = 0; i < startDay; i++) {
    calendarDays.push(null);
  }

  // Add all days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  // Navigate to previous month
  const previousMonth = () => {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - 1,
        1
      )
    );
  };

  // Navigate to next month
  const nextMonth = () => {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        1
      )
    );
  };

  // Returns Present / Absent for a calendar day
  const getAttendanceStatus = (day) => {
  if (!day) return "";

  // Build YYYY-MM-DD manually
  const selectedDate = `${year}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const record = history?.find(
    (attendance) => attendance.date === selectedDate
  );
  return record?.status || "";
};

  // Checks if the day is today
  const isToday = (day) => {
    if (!day) return false;
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  // Checks if the given day is Saturday or Sunday
  const isHoliday = (day) => {
    if (!day) return false;
    const date = new Date(year, currentDate.getMonth(), day);
    const weekDay = date.getDay();
    if (weekDay === 0) return true;
    if (weekDay === 6) {
      const saturdayNumber = Math.ceil(day / 7);

      // Find the last Saturday of the month
      const lastDay = new Date(
        year,
        currentDate.getMonth() + 1,
        0
      ).getDate();

      let lastSaturday = lastDay;
      while (
        new Date(year, currentDate.getMonth(), lastSaturday).getDay() !== 6
      ) {
        lastSaturday--;
      }

      // 2nd Saturday or Last Saturday
      return (
        saturdayNumber === 2 ||
        day === lastSaturday
      );
    }
    return false;
  };

  const getNationalHoliday = (day) => {
    if (!day) return null;
    const selectedDate = `${year}-${String(
      currentDate.getMonth() + 1
    ).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return holidays.find(
      (holiday) => holiday.date === selectedDate
    );
  };

  return (
    <div className="attendance-card">
      <h2>Attendance Calendar</h2>

      <div className="calendar-header">
        <button onClick={previousMonth}> ◀ </button>
        <h3> {month} {year} </h3>
        <button onClick={nextMonth}> ▶ </button>
      </div>

      <div className="calendar-grid">
        {/* Weekday Headers */}
        {weekDays.map((day) => (
          <div
            key={day}
            className="calendar-day-header"
          >
            {day}
          </div>
        ))}

        {/* Calendar Days */}
        {calendarDays.map((day, index) => {
          const status = getAttendanceStatus(day);
          const nationalHoliday = getNationalHoliday(day);

          return (
            <div
              key={index}
              title={nationalHoliday ? nationalHoliday.name : ""}
              className={`calendar-day
                ${status.toLowerCase()}
                ${isHoliday(day) || nationalHoliday ? "holiday" : ""}
                ${isToday(day) ? "today" : ""}`}
            >
              {day || ""}
            </div>
          );
        })}
      </div>

      <div className="calendar-legend">
        <div><span className="legend present"></span> Present </div>
        <div><span className="legend absent"></span> Absent </div>
        <div><span className="legend today"></span> Today </div>
        <div><span className="legend holiday"></span> Holiday </div>
      </div>
    </div>
  );
}

export default CalendarCard;