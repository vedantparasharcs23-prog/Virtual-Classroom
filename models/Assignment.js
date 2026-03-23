const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({
user:String,
file:String
});

module.exports = mongoose.model("Assignment", assignmentSchema);