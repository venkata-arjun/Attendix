// ADMIN: Update student
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, branch } = req.body;
    if (!name || !email || !branch) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const normalizedEmail = email.toLowerCase();
    const allowedBranches = [
      "IT",
      "CSE",
      "EEE",
      "ECE",
      "MECH",
      "CIVIL",
      "CSBS",
      "AIDS",
      "AIML",
    ];
    if (!allowedBranches.includes(branch)) {
      return res.status(400).json({ message: "Invalid branch" });
    }
    // College email restriction
    if (!normalizedEmail.endsWith(ALLOWED_DOMAIN)) {
      return res
        .status(400)
        .json({ message: `Student email must be a ${ALLOWED_DOMAIN} address` });
    }
    const student = await User.findOneAndUpdate(
      { _id: id, role: "student" },
      { name, email: normalizedEmail, branch },
      { new: true }
    );
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student updated successfully", student });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// ADMIN: Update faculty
exports.updateFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, branch } = req.body;
    if (!name || !email || !branch) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const normalizedEmail = email.toLowerCase();
    const allowedBranches = [
      "IT",
      "CSE",
      "EEE",
      "ECE",
      "MECH",
      "CIVIL",
      "CSBS",
      "AIDS",
      "AIML",
    ];
    if (!allowedBranches.includes(branch)) {
      return res.status(400).json({ message: "Invalid branch" });
    }
    // College email restriction
    if (!normalizedEmail.endsWith(ALLOWED_DOMAIN)) {
      return res
        .status(400)
        .json({ message: `Faculty email must be a ${ALLOWED_DOMAIN} address` });
    }
    const faculty = await User.findOneAndUpdate(
      { _id: id, role: "faculty" },
      { name, email: normalizedEmail, branch },
      { new: true }
    );
    if (!faculty) {
      return res.status(404).json({ message: "Faculty not found" });
    }
    res.json({ message: "Faculty updated successfully", faculty });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
// ADMIN: Delete student
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await User.findOneAndDelete({ _id: id, role: "student" });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// ADMIN: Delete faculty
exports.deleteFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    const faculty = await User.findOneAndDelete({ _id: id, role: "faculty" });
    if (!faculty) {
      return res.status(404).json({ message: "Faculty not found" });
    }
    res.json({ message: "Faculty deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
// ADMIN: Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select(
      "_id name email branch"
    );
    res.json({ students });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// ADMIN: Get all faculties
exports.getAllFaculties = async (req, res) => {
  try {
    const faculties = await User.find({ role: "faculty" }).select(
      "_id name email branch"
    );
    res.json({ faculties });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
/* ADMIN → CREATE STUDENT */
exports.createStudent = async (req, res) => {
  let { name, email, password, branch } = req.body;

  // Normalize email FIRST
  const normalizedEmail = email?.toLowerCase();

  // Basic validation
  if (!name || !normalizedEmail || !password || !branch) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const allowedBranches = [
    "IT",
    "CSE",
    "EEE",
    "ECE",
    "MECH",
    "CIVIL",
    "CSBS",
    "AIDS",
    "AIML",
  ];
  if (!allowedBranches.includes(branch)) {
    return res.status(400).json({ message: "Invalid branch" });
  }

  // College email restriction (use normalized email)
  if (!normalizedEmail.endsWith(ALLOWED_DOMAIN)) {
    return res.status(400).json({
      message: `Student email must be a ${ALLOWED_DOMAIN} address`,
    });
  }

  // Check existing user using normalized email
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create student
  const student = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    role: "student",
    branch,
  });

  res.status(201).json({
    message: "Student created successfully",
    student: {
      id: student._id,
      name: student.name,
      email: student.email,
    },
  });
};
const User = require("../models/User");
const bcrypt = require("bcryptjs");

const ALLOWED_DOMAIN = process.env.ALLOWED_EMAIL_DOMAIN;

/* ADMIN → CREATE FACULTY */
exports.createFaculty = async (req, res) => {
  let { name, email, password, branch } = req.body;

  // Normalize email FIRST
  const normalizedEmail = email?.toLowerCase();

  // Basic validation
  if (!name || !normalizedEmail || !password || !branch) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // College email restriction (use normalized email)
  if (!normalizedEmail.endsWith(ALLOWED_DOMAIN)) {
    return res.status(400).json({
      message: `Faculty email must be a ${ALLOWED_DOMAIN} address`,
    });
  }

  const allowedBranches = [
    "IT",
    "CSE",
    "EEE",
    "ECE",
    "MECH",
    "CIVIL",
    "CSBS",
    "AIDS",
    "AIML",
  ];

  if (!allowedBranches.includes(branch)) {
    return res.status(400).json({ message: "Invalid branch" });
  }

  // Check existing user using normalized email
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create faculty
  const faculty = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    role: "faculty",
    branch,
  });

  res.status(201).json({
    message: "Faculty created successfully",
    faculty: {
      id: faculty._id,
      name: faculty.name,
      email: faculty.email,
      branch: faculty.branch,
    },
  });
};
