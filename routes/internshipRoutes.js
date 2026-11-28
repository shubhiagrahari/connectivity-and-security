const express = require("express");

const router = express.Router();

const {
  getAllInternships,
  getInternshipById,
  createInternship,
  updateInternship,
  deleteInternship
} = require("../controllers/controller internship");

const internshipValidation = require("../middleware/validation");

router.get("/", getAllInternships);
router.get("/:id", getInternshipById);

router.post("/", internshipValidation, createInternship);
router.put("/:id", internshipValidation, updateInternship);
router.delete("/:id", deleteInternship);

module.exports = router;

