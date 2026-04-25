import React, { useState } from 'react';

import './App.css';
import InputFeild from './components/InputFeild';
import { Todo } from './components/models/models';
import ToDoList from './components/ToDoList';

const App : React.FC =()=> {
const [todo ,setTodo] = useState<string>("")
const [todos, setTodos] = useState<Todo[]>([]);

const handleadd =(e: React.FormEvent)=>{
 e.preventDefault()
    if (todo) {
      setTodos([...todos, { id: Date.now(), todo, isDone: false }]);
      setTodo("");
    }
}

console.log(todos,"todos")

  return (
    <div className="App ">
      <p className='heading'>   Taskify</p>
      <InputFeild todo={todo} setTodo={setTodo} handleadd={handleadd} />
      <ToDoList todos ={todos} setTodos={setTodos}/>
    </div>
  );
}

export default App;
