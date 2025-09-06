import React from 'react';
import Todo from '../models/todo';
import TodoItem from './TodoItem';
import classes from './Todos.module.css'
import { useContext } from 'react';
import { todosContext } from '../store/todos-contex';

const Todos: React.FC= () => {
  const  todosCtx = useContext(todosContext)

  return (
    <ul className={classes.todos}>
      {todosCtx.items.map((item) => (
        <TodoItem  key={item.id} text={item.text} onRemoved={todosCtx.removeTodo.bind(null, item.id)}/>
      ))}
    </ul>
  );
};


export default Todos;