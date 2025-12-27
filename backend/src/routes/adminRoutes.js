const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const {
  createFaculty,
  createStudent,
  getAllStudents,
  getAllFaculties,
  deleteStudent,
  deleteFaculty,
  updateStudent,
  updateFaculty,
} = require("../controllers/adminController");
// ADMIN: Update student
router.put("/students/:id", authMiddleware, allowRoles("admin"), updateStudent);

// ADMIN: Update faculty
router.put(
  "/faculties/:id",
  authMiddleware,
  allowRoles("admin"),
  updateFaculty
);
// ADMIN: Delete student
router.delete(
  "/students/:id",
  authMiddleware,
  allowRoles("admin"),
  deleteStudent
);

// ADMIN: Delete faculty
router.delete(
  "/faculties/:id",
  authMiddleware,
  allowRoles("admin"),
  deleteFaculty
);
// ADMIN: Get all students
router.get("/students", authMiddleware, allowRoles("admin"), getAllStudents);

// ADMIN: Get all faculties
router.get("/faculties", authMiddleware, allowRoles("admin"), getAllFaculties);
/* ADMIN → CREATE STUDENT */
router.post(
  "/create-student",
  authMiddleware,
  allowRoles("admin"),
  createStudent
);

/* ADMIN → CREATE FACULTY */
router.post(
  "/create-faculty",
  authMiddleware,
  allowRoles("admin"),
  createFaculty
);

module.exports = router;
