const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const { checkIn, checkOut, getTodayAttendance, getAttendanceHistory } = require("../controllers/attendanceController");

router.post("/check-in", protect, checkIn);
router.post("/check-out", protect, checkOut);
router.get("/today", protect, getTodayAttendance);
router.get("/history", protect, getAttendanceHistory);

module.exports = router;