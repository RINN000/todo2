import React from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

const TodoList = ({ todos, folders, onToggle, onEdit, onDelete }) => {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>할 일이 없습니다 ✨</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map(todo => {
        const folder = folders.find(f => f.id === todo.folderId);
        return (
          <TodoItem
            key={todo.id}
            todo={todo}
            folder={folder}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        );
      })}
    </div>
  );
};

export default TodoList;
