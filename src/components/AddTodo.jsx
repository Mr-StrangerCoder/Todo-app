import React, { useState } from 'react'

const AddTodo = ({ onNewItem }) => {

  const [todoName , setTodoName] = useState("")
  const [dueDate, setDueDate] = useState("")

  const handleAddButtonClick = () => {

     if (!todoName || !dueDate) {
    alert("Please enter todo and date");
    return;
  }
    onNewItem(todoName, dueDate)
    setTodoName("")
    setDueDate("")
  }

  return (
    <div className="container text-center mt-5 mb-5">
      <div className="row">
        <div className="col-5">
          <input
            type="text"
            placeholder="Enter to-do"
            value={todoName}
            onChange={(e)=> setTodoName(e.target.value)}
          />
        </div>

        <div className="col-4">
          <input
            type="date"
            value={dueDate}
            onChange={(e)=> setDueDate(e.target.value)}
          />
        </div>

        <div className="col-3">
          <button
            onClick={handleAddButtonClick}
            className="btn btn-primary w-75">
            Add
          </button>
        </div>

      </div>
    </div>
  )
}

export default AddTodo