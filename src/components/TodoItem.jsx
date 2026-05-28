const TodoItem = ({ todo, dispatch }) => {
  return (
    <div className='todo-item'>
      <h4 className={todo.completed ? 'completed' : ''}>{todo.text}</h4>

      <div className='btn-group'>
        <button
          className='complete-btn'
          onClick={() =>
            dispatch({
              type: 'COMPLETE_TODO',
              payload: todo.id,
            })
          }
        >
          ✔
        </button>

        <button
          className='delete-btn'
          onClick={() =>
            dispatch({
              type: 'DELETE_TODO',
              payload: todo.id,
            })
          }
        >
          ✖
        </button>
      </div>
    </div>
  )
}

export default TodoItem