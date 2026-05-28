import React from 'react';
import { useTodos } from '../features/todos/hooks/useTodos';
import { TodoInput } from '../features/todos/components/TodoInput';
import { TodoList } from '../features/todos/components/TodoList';
import './App.css';

export const App: React.FC = () => {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo } = useTodos();

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Tasks</h1>
        <p className="app-subtitle">
          {completedCount} / {todos.length} completed
        </p>
      </header>

      <main className="app-main">
        <TodoInput onAdd={addTodo} />
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      </main>
    </div>
  );
};
