import { useSelector , useDispatch } from 'react-redux'
import { removeTodo, updateTodo  } from '../features/todos/todoSlice'
import { useState } from 'react'



function Todo() {


    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()

    const [editId, setEditId] = useState(null)
    const [editText, setEditText] = useState('')

    const startEdit = (todo) => {
      setEditId(todo.id)
      setEditText(todo.text)
    }

    const saveEdit = (id) => {
      if (!editText.trim()) return
        dispatch(updateTodo({ id, text: editText }))
        setEditId(null)
        setEditText('')
    }
    
  return (
    <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-neutral-200 bg-neutral-50/70">
        <span className="text-xs font-medium text-neutral-500">Tasks</span>
        <span className="text-xs text-neutral-400">{todos.length}</span>
      </div>
      <ul className="list-none divide-y divide-neutral-200">
        {todos.map((todo) => (
          <li
            className="flex justify-between items-center px-4 py-3 gap-3 hover:bg-neutral-50/80 transition-colors"
            key={todo.id}
          >
            {editId === todo.id ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="bg-white text-neutral-900 border border-neutral-400 focus:border-neutral-900 px-2.5 py-1 rounded-md outline-none flex-1 text-sm"
              />
            ) : (
              <div className="text-neutral-800 text-sm break-words flex-1">
                {todo.text}
              </div>
            )}
            <div className="flex items-center gap-1.5 shrink-0">
              {editId === todo.id ? (
                <button
                  onClick={() => saveEdit(todo.id)}
                  className="text-white bg-neutral-900 hover:bg-neutral-800 py-1 px-2.5 rounded-md text-xs font-medium transition-colors cursor-pointer"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => startEdit(todo)}
                  className="text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/70 py-1 px-2.5 rounded-md text-xs font-medium transition-colors cursor-pointer"
                >
                  Edit
                </button>
              )}
              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="text-neutral-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-md transition-colors cursor-pointer"
                aria-label="Delete todo"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                  />
                </svg>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todo