import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import { Button } from 'react-bootstrap';


export default function Todo(){
const [todo , setTodo] = useState([{task:"sample task",id:uuidv4() ,isDone:false}]);
const [newTask,setnewTask] = useState("");

const changeTask = ()=>{
    setTodo((prevTodo) =>{
    return [...prevTodo, {task:newTask , id:uuidv4() , isDone:false}];
    });
    setnewTask("");
};
const todoValue = (event)=>{
   setnewTask( event.target.value);
}
let deleteTodo=(id)=>{
    setTodo((prevTodo)=>todo.filter((prevTodo) => prevTodo.id != id));
}
let taskDone = (id)=>{
    setTodo((prevTodo)=>
    prevTodo.map((todo)=>{
        if (todo.id == id){
            return{...todo,isDone:true};
        }else{
            return todo;
        }
    })
);

};
    return(
        <div>
        <h1>TO-DO APP </h1>
<input type="text" placeholder="Write your task" value={newTask}  onChange={todoValue}/>
        <br /><br />
        <Button variant="success"  onClick={changeTask}>Add task</Button>
       <hr />
        <ul>
         {todo.map((todo)=>(
            <li key={todo.id}>
                <span style = {todo.isDone ? {textDecorationLine:"line-through"} : {}}>
            {todo.task}</span>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <Button variant="success" onClick={()=>deleteTodo(todo.id)}>Delete</Button>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <Button variant="success" onClick={()=>taskDone(todo.id)}>Done</Button>
                </li>))}
        </ul>


        </div>
    );
}