const User = require("../models/User");

// Get current student profile
exports.getStudentProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user || user.role !== "student") {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ name: user.name, email: user.email, role: user.role });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get current faculty profile
exports.getFacultyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user || user.role !== "faculty") {
      return res.status(404).json({ message: "Faculty not found" });
    }
    res.json({ name: user.name, email: user.email, role: user.role });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
