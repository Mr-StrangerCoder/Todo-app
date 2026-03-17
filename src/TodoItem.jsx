import React from 'react'

const TodoItem = () => {
  return (
     <div class="container  text-center mt-2 text-white fw-bold fs-4">
        <div class="row">
          <div class="col-5">milk</div>
          <div className='col-4'>26/11/26</div>
          <div class="col-3"><button className='btn btn-danger w-75'>Delete</button></div>
        </div>
      </div>
  )
}

export default TodoItem