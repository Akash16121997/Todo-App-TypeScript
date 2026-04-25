
import "../components/style.css";
import { Todo } from "./models/models";
import { SingleTodo } from "./models/SingleTodo";

interface props {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}


const ToDoList : React.FC<props> =({todos,setTodos})=>{
    return(
        <>
    
        {todos.map((todo)=><SingleTodo todos={todos}
          todo={todo}
          key={todo.id}
          setTodos={setTodos} />)}
       
        </>
    )
}

 export default ToDoList