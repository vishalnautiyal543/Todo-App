import { Todo } from "../model/todo.js";

// create new Todo

const createTodo = async (req, res) => {
  const { text } = req.body;

  try {
    if (!text) {
      res.status(401).json({
        message: "please provide some text",
      });
    }

    await Todo.create({
      todoData: text,
    });

    res.status(200).json({
      success: "true",
      message: "todo created successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "something went wrong",
    });
  }
};

//update todo

const updateTodo = async (req, res) => {
  const { id } = req.params;
  const { text, status } = req.body;

  try {
    if (!text) {
      res.status(401).json({
        message: "please provide some text",
      });
    }
    await Todo.findByIdAndUpdate(id, {
      todoData: text,
      completed: status,
    });
    res.status(200).json({
      success: "true",
      message: "todo updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "something went wrong",
    });
  }
};

// get all todo

const getAllTodo = async (req, res) => {
  try {
    const allTodos = await Todo.find({});
    res.status(200).json({
      success: true,
      data: allTodos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "something went wrong",
    });
  }
};

//delete todo

const deleteTodo = async (req, res) =>{
    const {id}  = req.params;

    try{
        await Todo.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "todo deleted successfully",
          });
        

    }catch(error){
        res.status(500).json({
            success: false,
            message: "something went wrong",
          });
    }
}

export { createTodo, updateTodo, getAllTodo, deleteTodo };
