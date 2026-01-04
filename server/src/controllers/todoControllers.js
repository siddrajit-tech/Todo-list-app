const { Todo } = require("../model/Todo");

async function getAllTodos(req, res, next) {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (error) {
    console.log("Caught error, passing to next()");
    next(error);
  }
}

async function createTodo(req, res, next) {
  try {
    const newTodo = await Todo.create({
      name: req.body.name,
      complete: req.body.complete,
    });
    res.status(201).json(newTodo);
  } catch (error) {
    console.log("Caught error, passing to next()");
    next(error);
  }
}

async function updateTodo(req, res, next) {
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(updatedTodo);
  } catch (error) {
    next(error);
  }
}

async function deleteTodo(req, res, next) {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);

    if (!deletedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    next(error);
  }
}

async function toggleComplete(req, res, next) {
  try {
    if (typeof req.body.complete !== "boolean")
      return res.status(400).json({
        message: "Completed field must be a boolean",
      });

    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { complete: req.body.complete },
      { new: true }
    );

    if (!todo)
      return res.status(404).json({
        message: "Todo not found",
      });

    res.status(200).json(todo);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  toggleComplete,
};
