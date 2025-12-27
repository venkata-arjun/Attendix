const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const {
  createVenue,
  getVenues,
  deleteVenue,
  updateVenue,
} = require("../controllers/venueController");
// Admin: Update venue by ID
router.put("/:id", authMiddleware, allowRoles("admin"), updateVenue);
// Admin: Delete venue by ID
router.delete("/:id", authMiddleware, allowRoles("admin"), deleteVenue);

// Admin only
router.post("/", authMiddleware, allowRoles("admin"), createVenue);

router.get("/", authMiddleware, allowRoles("admin"), getVenues);

module.exports = router;
