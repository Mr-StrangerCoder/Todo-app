import React, { useState } from 'react'

const Todo = () => {

  const [inputValue , setInputValue] = useState("")
  const [task, setTask] = useState([])


  const handleFormSumbmit =(event)=>{
      event.preventDefault();

      if(!inputValue) return;
      if(task.includes(inputValue)) return;

      setTask((prev)=>[...prev, inputValue])

      setInputValue("")

  }
  console.log(task)
  return (
    <section className=''>
      <header>
        <h1>Todo List</h1>

      </header>
      <section className='form'>
        <form onSubmit={handleFormSumbmit}>
            <div>
              <input type="text" className='todo-input me-5' autoComplete='off' value={inputValue} onChange={(e)=> setInputValue(e.target.value)}/>
              <button className='todo-bth btn btn-primary' type='submit'>Add task</button>
            </div>
        </form>

      </section>
    </section>
  )
}

export default Todo