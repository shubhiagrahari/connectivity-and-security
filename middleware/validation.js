const { body } = require("express-validator");

const internshipValidation = [
  body("title").notEmpty().withMessage("Title is required"),

  body("company").notEmpty().withMessage("Company is required"),

  body("location").notEmpty().withMessage("Location is required")
];

module.exports = internshipValidation;