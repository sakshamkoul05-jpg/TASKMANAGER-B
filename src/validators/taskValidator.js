const { body } = require("express-validator");

// Task validation - title is mandatory
const taskValidation = [
  body("title").notEmpty().withMessage("Task title is required"),
  body("status")
    .optional()
    .isIn(["pending", "in-progress", "completed"])
    .withMessage("Status must be pending, in-progress or completed"),
];

module.exports = { taskValidation };
