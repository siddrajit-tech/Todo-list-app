const express = require("express");
const router = express.Router();
const todoControllers = require("../controllers/todoControllers");

router
  .route("/")
  .get(todoControllers.getAllTodos)
  .post(todoControllers.createTodo);

router
  .route("/:id")
  .put(todoControllers.updateTodo)
  .patch(todoControllers.toggleComplete)
  .delete(todoControllers.deleteTodo);

module.exports = router;
