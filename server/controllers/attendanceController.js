const Attendance = require("../models/Attendance");

const checkIn = async (req, res) => {
  try {
    const userId = req.user.id;

    // Format: YYYY-MM-DD
    const today = new Date().toISOString().split("T")[0];

    // Check if attendance already exists for today
    const existingAttendance = await Attendance.findOne({
      user: userId,
      date: today,
    });

    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        message: "You have already checked in today.",
      });
    }

    const attendance = await Attendance.create({
      user: userId,
      date: today,
      checkIn: new Date(),
      status: "Present",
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

module.exports = {
  checkIn,
  checkOut,
  getTodayAttendance,
  getAttendanceHistory,
};