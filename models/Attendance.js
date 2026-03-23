const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
user:String,
date:String
});

module.exports = mongoose.model("Attendance", attendanceSchema);