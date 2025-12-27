// Admin: Update Venue
exports.updateVenue = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, maxCapacity, status } = req.body;
    const venue = await Venue.findByIdAndUpdate(
      id,
      { name, location, maxCapacity, status },
      { new: true, runValidators: true }
    );
    if (!venue) {
      return res.status(404).json({ message: "Venue not found" });
    }
    res.json({ message: "Venue updated", venue });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
// Admin: Delete Venue
exports.deleteVenue = async (req, res) => {
  try {
    const { id } = req.params;
    const venue = await Venue.findByIdAndDelete(id);
    if (!venue) {
      return res.status(404).json({ message: "Venue not found" });
    }
    res.json({ message: "Venue deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
const Venue = require("../models/Venue");

// Admin: Create Venue
exports.createVenue = async (req, res) => {
  try {
    const { name, location, maxCapacity, status } = req.body;
    if (!name || !location || !maxCapacity) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const venue = await Venue.create({
      name,
      location,
      maxCapacity,
      status: status || "active",
    });
    res.status(201).json({ message: "Venue created", venue });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Venue name already exists" });
    }
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: List Venues
exports.getVenues = async (req, res) => {
  try {
    // Debug: print user info
    console.log("REQ.USER =", req.user);
    const venues = await Venue.find().sort({ createdAt: -1 });
    res.json({ venues });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
