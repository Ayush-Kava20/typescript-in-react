import React, { useContext, useRef } from 'react';
import classes from './NewTodo.module.css'
import { todosContext } from '../store/todos-contex';

const NewTodo: React.FC = () => {
  const todoCtx = useContext(todosContext);
  const todoTextRef = useRef<HTMLInputElement>(null);
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const enteredText = todoTextRef.current!.value;

    if (!enteredText) {
      return;
    }

    todoCtx.addTodo(enteredText)
  };

  return (
    <form onSubmit={handleSubmit} className={classes.form}>
      <label htmlFor="text">Enter Todo</label>
      <input type="text" id="text" ref={todoTextRef} />
      <button>Add todo</button>
    </form>
  );
};

export default NewTodo;
