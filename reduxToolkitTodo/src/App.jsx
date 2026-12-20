import './App.css'
import Todo from './components/Todo'
import AddTodo from './components/AddTodo'

function App() {
  return (
    <div className="min-h-screen bg-[#0c0c0d] text-neutral-100 py-14 px-4">
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-100 mb-6">
          Todos
        </h1>
        <AddTodo/>
        <Todo/>
      </div>
    </div>
  )
}

export default App
