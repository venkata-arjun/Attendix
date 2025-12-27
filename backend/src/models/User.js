const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: ["student", "faculty", "admin"],
    required: true,
  },

  branch: {
    type: String,
    enum: ["IT", "CSE", "EEE", "ECE", "MECH", "CIVIL", "CSBS", "AIDS", "AIML"],
    default: null,
  },
});

module.exports = mongoose.model("User", userSchema);
