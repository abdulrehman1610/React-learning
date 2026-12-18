import { useState } from 'react'
import './App.css'
import { TodoProvider } from './contexts'
import { useEffect } from 'react'
import { TodoForm , TodoItem } from './components'

function App() {

  const [todos , setTodos] = useState([])
  /*
  Another Good Practice to use useState with local host

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos")
    return saved ? JSON.parse(saved) : []
  })

  *****so the separate useEffect for get item isn't required***** i.e:

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem('todos'))
    
    if (todos && todos.length > 0){
      setTodos(todos)
    }
  } , [todos])




  
  */ 

  const addTodo = (todo) => {
    setTodos((prev) => [{id: Date.now() , ...todo} , ...prev])
  }

  const updateTodo = (id ,todo) => {
    setTodos( (prev) => prev.map( (prevTodo) => (prevTodo.id === id ? todo : prevTodo) ))  
  }
  //Map always returns an array of the same length

  const deleteTodo = (id) => {
    setTodos( (prev) => prev.filter( (todo) => todo.id !== id ) )
  }
// Filter keeps the only only items that pass the condition

  const toggleComplete = (id) => {
    setTodos( (prev) => prev.map( (prevTodo) => prevTodo === id ? {...prevTodo , completed : !prevTodo.completed}: prevTodo))
  }
  

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem('todos'))
    
    if (todos && todos.length > 0){
      setTodos(todos)
    }
  } , [todos])

  useEffect(() => {
    localStorage.setItem('todos' ,JSON.stringify(todos))
  },[todos])



  return (
    <TodoProvider value={{todos, updateTodo, addTodo , deleteTodo, toggleComplete }}>

      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            <TodoForm/>
          </div>
          <div className="flex flex-wrap gap-y-3">
            {todos.map( (todo) => (
              <div key={todo.id} className='w-full'>
                <TodoItem todo={todo}/>
              </div>
            ))}
          </div>
        </div>
      </div>

    </TodoProvider>
  )
}

export default App
