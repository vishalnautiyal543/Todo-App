import React from 'react'
import TodoCard from './TodoCard'

const TodoCards = (props) => {

  const todos = props.todos;
  const todoDeleteHandler = props.todoDeleteHandler;
  const todoUpdateHandler = props.todoUpdateHandler;

  return (
    <>
    <div className="todos">
      {
        todos.map(t => 
        <TodoCard key={t._id} 
          data={t} 
          todoDeleteHandler={todoDeleteHandler} 
          todoUpdateHandler={todoUpdateHandler}
          />)
      }
        
    </div>
    </>
  )
}

export default TodoCards