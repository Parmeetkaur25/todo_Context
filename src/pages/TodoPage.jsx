import { useEffect, useReducer, useState } from 'react'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'
import SearchBar from '../components/Searchbar'
import CompletedCount from '../components/CompletedCount'
import { todoReducer } from '../reducers/todoReducer'
import useDebounce from '../hooks/useDebounce'
import useFetch from '../hooks/useFetch'

const TodoPage = () => {
  const [todos, dispatch] = useReducer(todoReducer, [])

  const [search, setSearch] = useState('')

  const debouncedSearch = useDebounce(search, 500)

  const { data } = useFetch(
    'https://jsonplaceholder.typicode.com/todos'
  )

  useEffect(() => {
    const formattedTodos = data.map(item => ({
      id: item.id,
      text: item.title,
      completed: item.completed,
    }))

    dispatch({
      type: 'SET_TODOS',
      payload: formattedTodos,
    })
  }, [data])

  const filteredTodos = todos.filter(todo =>
    todo.text
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase())
  )

  const completedCount = todos.filter(todo => todo.completed).length

  return (
    <div className='page'>
      <div className='todo-container'>
        <h1>Task Dashboard 🚀</h1>

        <CompletedCount count={completedCount} />

        <SearchBar search={search} setSearch={setSearch} />

        <TodoForm dispatch={dispatch} />

        <TodoList todos={filteredTodos} dispatch={dispatch} />
      </div>
    </div>
  )
}

export default TodoPage