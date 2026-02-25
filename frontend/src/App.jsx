import { useEffect, useState } from "react";
import "./App.css";
import Input from "./components/Input";
import TodoCards from "./components/TodoCards";
import axios from "axios"
import {toast} from "react-toastify"


function App() {

  const [inputData, setInputData] = useState("")
  const [todos, setTodos] = useState([])
  const [updateId, setUpdateId] = useState('');


  //fetch todos
  const fetchTodos =async()=>{
    try {
      const res = await axios.get("http://localhost:8000/api/getTodo")
      // console.log(res.data.data);
      setTodos(res.data.data)
      
    } catch (error) {
      console.log(error.error)
    }
  }


  useEffect(()=>{
  fetchTodos()
  },[])
  


  //delete Todo
  const todoDeleteHandler = async(id)=>{
    try {
      const res = await axios.delete(`http://localhost:8000/api/deleteTodo/${id}`)
      // console.log(res.data);
      fetchTodos()
      toast.success(res.data.message)
    } catch (error) {
      console.log(error);
    }
    
    
  }

  //createTodo Api call

  const handleFormSubmit =async (e) =>{
      e.preventDefault();
      try {
        if (updateId) {
          const res = await axios.post(
          `http://localhost:8000/api/updateTodo/${updateId}`,
          {text:inputData} 
        )
        //  console.log(res.data);
        setInputData("")
         setUpdateId("")
         fetchTodos()
         toast.success(res.data.message)

        } else {

          const res = await axios.post(
          "http://localhost:8000/api/createTodo",
          {text:inputData}
        )
        // console.log(res.data);
        setInputData("")
        fetchTodos()
        toast.success(res.data.message)
        }
        
      } catch (error) {
        console.log(error);
        
      }
      
  }

  //update todo
  const todoUpdateHandler =(todoData,id)=>{
    setInputData(todoData)
    setUpdateId(id)
    
  }



  
  return (
    <>
      <div className="container">
        <div className="wrapper">
          <h2>Todo App</h2>
          <Input
           setInputData ={setInputData}
           inputData={inputData}
           handleFormSubmit={handleFormSubmit} 
           updateId={updateId}
           />
          <TodoCards 
          todoDeleteHandler={todoDeleteHandler}
          todoUpdateHandler={todoUpdateHandler}
          todos ={todos} />
        </div>
      </div>
    </>
  );
}

export default App;
