import { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import TodoItems from './components/TodoItems'
import { TodoProvider } from './contexts/TodoContext'

function App() {
  const [todos, setTodos] = useState([])

  const Addtodo = (todo) => {
    setTodos((prevTodo) => [...prevTodo, {id: Date.now(), ...todo}])
    // console.log(todos)
  }

  // console.log(todos)

  const Updatetodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo) => (
      prevTodo.id === id ? { ...prevTodo, ...todo} : prevTodo
    )))
  }

  const Deletetodo = (id) => {
    setTodos((prev) => prev.filter((val) => val.id !== id))
  }

  const ToggleCompleted = (id) => {
    setTodos((prev) => prev.map((val) => val.id === id ? {...val, completed: !val.completed} : val))
  }

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"))
    if(todos && todos.length > 0){
      setTodos(todos)
    }
  }, [])

  useEffect(() => {
   localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])
  

  return (
    <TodoProvider value={{todos, Addtodo, Updatetodo, Deletetodo, ToggleCompleted}}>
   <div id='container' className='min-h-screen py-8'>
    <div className='w-full max-w-2xl mx-auto shadow-md bg-white/30 rounded-lg px-4 py-3 text-pink-900'>
      <h1 className='text-center text-2xl font-bold font-serif mb-2'>Your Todos</h1>
      <div>
        <TodoForm />
      </div>

      <div className='flex flex-wrap gap-y-3 mt-4'>
       {
        todos.map((todo) => (
           <div key={todo.id} className='w-full'>
          <TodoItems todo={todo}/>
        </div>
        ))
       }
      </div>
    </div>
   </div>
   </TodoProvider>
  )
}

export default App
