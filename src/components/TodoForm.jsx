import React, { useState } from 'react'
import { useTodo } from '../contexts/TodoContext'

const TodoForm = () => {
  const [todo, setTodo] = useState('')
  const {Addtodo} = useTodo()

  const addTodo = (e) => {
    e.preventDefault()

    if(!todo) return

    Addtodo({todo, completed: false})
    setTodo("")
  }

  return (
    <form
    onSubmit={addTodo}
    className='flex'>
        <input 
        placeholder='Type here....'
        className='w-full border-white/10 duration-150 bg-pink-100 outline-none border rounded-l-2xl py-2 px-3'
         type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          />
        <button className='bg-pink-800 text-white cursor-pointer hover:bg-pink-900 rounded-r-2xl px-3 shrink-0'>
            Add
        </button>
    </form>
  )
}

export default TodoForm
