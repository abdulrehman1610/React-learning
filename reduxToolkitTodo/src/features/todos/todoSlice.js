import {createSlice , nanoid} from '@reduxjs/toolkit';

const initialState = {
    todos : [
        {
            id : 1,
            text : "Hello World",
        }
    ]
}

const todoSlice = createSlice({
    name : 'todo',
    initialState,

    reducers : {
        // reducers syntax => reducers : { property : function(state , action)}
        addTodo: (state , action) => {
            const todo = {
                id : nanoid(),
                text: action.payload
            } 
            state.todos.push(todo);     
        },
        removeTodo: (state , action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)     
        },
        updateTodo: (state , action ) => {
            const {id ,tex}
        }

    }
})

