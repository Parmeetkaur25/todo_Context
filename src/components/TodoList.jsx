import TodoItem from './TodoItem'

const TodoList = ({ todos, dispatch }) => {
  return (
    <div className='todo-list'>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
      ))}
    </div>
  )
}

export default TodoList