
import './App.css'
import AddTodo from './components/AddTodo'
import AppName from './components/AppName'
import TodoItem from './TodoItem'

function App() {

  return (
    <>
      <center className='bg-success w-50 mx-auto py-3'>
        <AppName />
        <AddTodo />
        <TodoItem />
        <TodoItem />
        <TodoItem />
      </center>
    </>
  )
}

export default App
