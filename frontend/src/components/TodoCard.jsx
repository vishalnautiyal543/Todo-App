import React from 'react'
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import "./TodoCard.css"

const TodoCard = ({data,todoDeleteHandler,todoUpdateHandler}) => {
  return (
    <>
       <div className='todo_con'>
        <div className='content'>
            <p>{data.todoData}</p>
        </div>
        <div className='btns'>
            <FaRegEdit 
            className='edit'
            onClick={()=>todoUpdateHandler(data.todoData,data._id)}
            />

            <MdDeleteOutline 
            className='delete'
            onClick={()=>todoDeleteHandler(data._id)}
            />
        </div>
       </div>
    </>
  )
}

export default TodoCard