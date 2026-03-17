
import './App.css'

function App() {

  return (
    <>
      <center>
        <h1>Todo-app</h1>
      </center>
      <div class="container border w-50 text-center mt-5">
        <div class="row">
          <div class="col-5"><input type="text" placeholder='Enter to-do' /></div>
          <div className='col-4'><input type="date" name="" id="" /></div>
          <div class="col-3"><button className='btn btn-primary w-75'>Add</button></div>
        </div>
      </div>

    </>
  )
}

export default App
