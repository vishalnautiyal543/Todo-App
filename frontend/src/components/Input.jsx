import React from "react";
import "./Input.css"

const Input = ({inputData,setInputData,handleFormSubmit,updateId}) => {



  return (
    <>
      <form onSubmit={handleFormSubmit} >
        <input
         type="text"
         onChange={(e)=>setInputData(e.target.value)}
         value={inputData}
         placeholder="enter todo..."
         />
         
        <button>{updateId?"update":"add todo"}</button>
      </form>
    </>
  );
};

export default Input;
