import { useState } from 'react'

const TodoForm = ({ dispatch }) => {
  const [text, setText] = useState('')

  const handleSubmit = e => {
    e.preventDefault()

    if (!text.trim()) return

    dispatch({
      type: 'ADD_TODO',
      payload: text,
    })

    setText('')
  }

  return (
    <form className='todo-form' onSubmit={handleSubmit}>
      <input
        type='text'
        placeholder='Add a task...'
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <button>Add</button>
    </form>
  )
}

export default TodoForm