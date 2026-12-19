
const { body, validationResult } = require("express-validator");

// TASK VALIDATION
const validateTask = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Task title is required")
    .isLength({ max: 100 })
    .withMessage("Task title cannot exceed 100 characters"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be text"),

  body("status")
    .optional()
    .isIn(["Todo", "In Progress", "Completed"])
    .withMessage("Invalid task status"),

  body("priority")
    .optional()
    .isIn(["Low", "Medium", "High"])
    .withMessage("Invalid task priority"),

  body("dueDate")
    .optional({ values: "null" })
    .isISO8601()
    .withMessage("Please provide a valid due date")
];

// CHECK VALIDATION ERRORS
const checkTaskValidation = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((error) => error.msg)
    });
  }

  next();
};

module.exports = {
  validateTask,
  checkTaskValidation
};
