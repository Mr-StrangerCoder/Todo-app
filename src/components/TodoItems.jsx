const TodoItems = ({ todoItems, onDeleteItem }) => {
  return (
    <>
      {todoItems.map((item, index) => (
        <div className="container text-center mt-2 text-white fw-bold fs-4" key={index}>
          <div className="row">
            <div className="col-5">{item.name}</div>
            <div className="col-4">{item.date}</div>
            <div className="col-3">
              <button
                className="btn btn-danger w-75"
                onClick={() => onDeleteItem(index)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default TodoItems;