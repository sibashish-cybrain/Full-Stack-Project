const Attendance = require("../models/Attendance");
const { getIO } = require("../config/socket");
const User = require("../models/User");

const checkIn = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    // Format: YYYY-MM-DD
    const today = new Date().toISOString().split("T")[0];

    // Check if attendance already exists for today
    const existingAttendance = await Attendance.findOne({
      user: userId,
      date: today,
    });

    // Attendance already exists
    if (existingAttendance) {

      // User has already checked in
      if (existingAttendance.checkIn) {
        return res.status(400).json({
          success: false,
          message: "You have already checked in today.",
        });
      }

      // Convert auto-created Absent record into Present
      existingAttendance.checkIn = new Date();
      existingAttendance.checkOut = null;
      existingAttendance.workingHours = 0;
      existingAttendance.status = "Present";

      await existingAttendance.save();

      const io = getIO();

      io.emit("employeeCheckedIn", {
        name: user.name,
        checkIn: existingAttendance.checkIn,
      });

      return res.status(200).json({
        success: true,
        message: "Check-in successful.",
        attendance: existingAttendance,
      });
    }

    const attendance = await Attendance.create({
      user: userId,
      date: today,
      checkIn: new Date(),
      status: "Present",
    });

    const io = getIO();

    io.emit("employeeCheckedIn", {
      name: user.name,
      checkIn: attendance.checkIn,
    });

    res.status(201).json({
      success: true,
      message: "Check-in successful.",
      attendance,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const checkOut = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date().toISOString().split("T")[0];

    const attendance = await Attendance.findOne({
      user: userId,
      date: today,
    });

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: "You have not checked in today.",
      });
    }

    if (attendance.checkOut) {
      return res.status(400).json({
        success: false,
        message: "You have already checked out today.",
      });
    }

    attendance.checkOut = new Date();

    // Calculate working hours
    const milliseconds = attendance.checkOut.getTime() - attendance.checkIn.getTime();
    const hours = milliseconds / (1000 * 60 * 60);
    attendance.workingHours = Number(hours.toFixed(2));
    await attendance.save();

    res.status(200).json({
      success: true,
      message: "Check-out successful.",
      attendance,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getTodayAttendance = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date().toISOString().split("T")[0];

    const attendance = await Attendance.findOne({
      user: userId,
      date: today,
    });

    if (!attendance) {
      return res.status(200).json({
        success: true,
        attendance: null,
        message: "No attendance found for today.",
      });
    }

    res.status(200).json({
      success: true,
      attendance,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAttendanceHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const attendance = await Attendance.find({
      user: userId,
    }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: attendance.length,
      attendance,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Automatically mark users absent
const markAbsentUsers = async () => {
  try {
    const User = require("../models/User");
    const today = new Date().toISOString().split("T")[0];
    const currentDay = new Date().getDay();

    // 0 = Sunday, 6 = Saturday
    if (currentDay === 0 || currentDay === 6) {
      console.log("Today is a weekend. Skipping absent marking.");
      return;
    }

    // Get all users
    const users = await User.find({
      role: "user",
      status: "verified",
    });

    for (const user of users) {
      // Check if attendance already exists
      const attendanceExists = await Attendance.findOne({
        user: user._id,
        date: today,
      });

      if (!attendanceExists) {
        await Attendance.create({
          user: user._id,
          date: today,
          status: "Absent",
        });
      }
    }

    console.log("Absent users marked successfully.");
  } catch (error) {
    console.error("Error marking absent users:", error);
  }
};

module.exports = {
  checkIn,
  checkOut,
  getTodayAttendance,
  getAttendanceHistory,
  markAbsentUsers,
};