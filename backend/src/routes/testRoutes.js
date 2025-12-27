const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const allowRoles = require("../middleware/roleMiddleware");
const {
  getStudentProfile,
  getFacultyProfile,
} = require("../controllers/profileController");

/* ADMIN ONLY */
router.get("/admin", authMiddleware, allowRoles("admin"), (req, res) => {
  res.json({ message: "Admin access granted" });
});

/* FACULTY ONLY */

// Faculty profile (GET /api/test/faculty/me)
router.get(
  "/faculty/me",
  authMiddleware,
  allowRoles("faculty"),
  getFacultyProfile
);

router.get("/faculty", authMiddleware, allowRoles("faculty"), (req, res) => {
  res.json({ message: "Faculty access granted" });
});

/* STUDENT ONLY */

// Student profile (GET /api/test/student/me)
router.get(
  "/student/me",
  authMiddleware,
  allowRoles("student"),
  getStudentProfile
);

router.get("/student", authMiddleware, allowRoles("student"), (req, res) => {
  res.json({ message: "Student access granted" });
});

module.exports = router;
