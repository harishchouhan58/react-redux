import React, { useState } from 'react'
import {useDispatch} from 'react-redux'
import { addTodo } from '../features/todo/todoSlice';

const AddTodo = () => {
    const [input,setInput] = useState('');
    const dispatch = useDispatch();

    const addTodoHandler = (e) => {
        e.preventDefault();
        dispatch(addTodo(input))
        setInput('')
    }

  return (
    <div>
        <input type='text' value={input} onChange={(e)=>setInput(e.target.value)} />
        <button onClick={addTodoHandler}>Add Todo</button>
    </div>
  )
}

export default AddTodo