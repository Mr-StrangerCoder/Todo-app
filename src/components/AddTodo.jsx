import React from 'react'

const AddTodo = () => {
  return (
    <div class="container  text-center mt-5 mb-5">
        <div class="row">
          <div class="col-5"><input type="text" placeholder='Enter to-do' /></div>
          <div className='col-4'><input type="date" name="" id="" /></div>
          <div class="col-3"><button className='btn btn-primary w-75'>Add</button></div>
        </div>
      </div>
  )
}

export default AddTodo