import React from 'react';
import TodoList from '../components/todos';

function Todo() {
  return (
    <div className="container flex flex-col justify-center items-center m-auto p-4">
        <TodoList />
    </div>
  )
}

export default Todo