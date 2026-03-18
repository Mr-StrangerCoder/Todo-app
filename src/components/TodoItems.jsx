const TodoItems = ({ todoItems, onDeleteItem, onToggleComplete }) => {

  if (todoItems.length === 0) {
    return (
      <h4 className="text-white mt-3">
        📭 No tasks yet. Add your first todo!
      </h4>
    );
  }

  return (
    <>
      {todoItems.map((item, index) => (
        <div
          className="container text-center mt-2 text-white fw-bold fs-5  rounded p-2"
          key={index}
        >
          <div className="row align-items-center">

            <div className="col-1">
              <input
                type="checkbox"
                checked={item.completed || false}
                onChange={() => onToggleComplete(index)}
              />
            </div>

            <div
              className="col-4"
              style={{
                textDecoration: item.completed ? "line-through" : "none",
                opacity: item.completed ? 0.6 : 1
              }}
            >
              {item.name}
            </div>

            <div className="col-4">{item.date}</div>

            <div className="col-3">
              <button
                className="btn btn-danger w-75"
                onClick={() => onDeleteItem(index)}
              >
                🗑 Delete
              </button>
            </div>

          </div>
        </div>
      ))}
    </>
  );
};

export default TodoItems;