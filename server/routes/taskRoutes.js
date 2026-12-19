
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

const {
  validateTask,
  checkTaskValidation
} = require("../validators/taskValidator");

// All task routes require authentication
router.use(protect);

// CREATE TASK
router.post(
  "/",
  validateTask,
  checkTaskValidation,
  createTask
);

// GET ALL TASKS
router.get("/", getTasks);

// UPDATE TASK
router.put(
  "/:id",
  validateTask,
  checkTaskValidation,
  updateTask
);

// DELETE TASK
router.delete("/:id", deleteTask);

module.exports = router;
