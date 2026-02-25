import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    todoData: {
      type: String,
      required: true,
      trim: true,
    },

    completed: {
      type: Boolean,
      default: false,
    }
  }
);

export const Todo = mongoose.model("Todo",todoSchema)