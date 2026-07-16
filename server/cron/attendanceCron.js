const cron = require("node-cron");
const { markAbsentUsers } = require("../controllers/attendanceController");

// Runs every day at 11:59 PM midnight
cron.schedule("59 23 * * *", async () => {
  console.log("Running attendance cron...");

  await markAbsentUsers();
});