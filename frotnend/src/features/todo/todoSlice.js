import { createSlice,nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos:[{id:1,text:'Hello World'}]
}

export const todoSlice = createSlice({
    name:'Todos',
    initialState,
    reducers:{
        addTodo: (state,action) => {
            const todo = {
                id:nanoid(),
                text:action.payload // dont want to text again because its property its text
            }
            state.todos.push(todo)
        },
        removeTodo: (state,action) => {
            state.todos = state.todos.filter((todo)=>todo.id !== action.payload)
        }
    }
});

export const {addTodo,removeTodo} = todoSlice.actions;
export default todoSlice.reducer;