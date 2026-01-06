const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  projectId: String,
  title: String,
  deadline: String,
  status: { type: String, default: "Pending" }
});

module.exports = mongoose.model("Task", TaskSchema);
