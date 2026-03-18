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
      { name: itemName, date: itemDate, completed: false }
    ];
    setTodoItems(newTodoItems);
  };

  const handleDeleteItem = (indexToDelete) => {
    const newTodoItems = todoItems.filter(
      (item, index) => index !== indexToDelete
    );
    setTodoItems(newTodoItems);
  };

  const handleToggleComplete = (indexToToggle) => {
    const newTodoItems = todoItems.map((item, index) =>
      index === indexToToggle ? { ...item, completed: !item.completed } : item
    );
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
        <TodoItems
          todoItems={todoItems}
          onDeleteItem={handleDeleteItem}
          onToggleComplete={handleToggleComplete}
        />
      </center>
    </>
  );
}

export default App;