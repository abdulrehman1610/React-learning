import {useState} from 'react'
import {useDispatch} from 'react-redux'
import { addTodo } from '../features/todos/todoSlice'

function AddTodo() {

    const [input , setInput] = useState('')
    const dispatch = useDispatch() //Dipatch uses reducers to change values in store
    const addTodoHandler = (e) => {
        e.preventDefault()
        dispatch(addTodo(input))
        setInput('')
    }


  return (
    <form onSubmit={addTodoHandler} className="flex gap-2 mb-6">
      <input
        type="text"
        className="flex-1 bg-neutral-900 rounded-lg border border-neutral-800 focus:border-neutral-500 text-sm outline-none text-neutral-100 placeholder-neutral-500 py-2.5 px-3.5 transition-colors"
        placeholder="Add a task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="text-neutral-950 bg-neutral-100 hover:bg-white font-medium py-2.5 px-4 rounded-lg text-sm transition-colors cursor-pointer shrink-0"
      >
        Add
      </button>
    </form>
  )
}

export default AddTodo