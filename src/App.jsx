import { useState, useEffect } from 'react';
import './App.css'
import AddTodo from './components/AddTodo'
import AppName from './components/AppName'
import TodoItems from './components/TodoItems'

function App() {

  const [todoItems, setTodoItems] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const handleNewItem = (itemName, itemDate) => {
    const newTodoItems = [
      ...todoItems,
      { name: itemName, date: itemDate }
    ];

    setTodoItems(newTodoItems);
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoItems));
  }, [todoItems]);

  return (
    <>
      <center className='bg-success w-50 mx-auto py-3'>
        <AppName />
        <AddTodo onNewItem={handleNewItem} />
        <TodoItems todoItems={todoItems}/>
      </center>
    </>
  )
}

export default App