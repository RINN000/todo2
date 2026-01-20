import React from 'react';
import { formatDateDisplay, formatTime } from '../utils/dateUtils';
import './TodoItem.css';

const TodoItem = ({ todo, folder, onToggle, onEdit, onDelete }) => {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
      </div>
      
      <div className="todo-content" onClick={() => onEdit(todo)}>
        <div className="todo-header">
          <h3 className="todo-title">{todo.title}</h3>
          {folder && (
            <span 
              className="todo-folder-tag" 
              style={{ backgroundColor: folder.color }}
            >
              {folder.name}
            </span>
          )}
        </div>
        
        {todo.memo && (
          <p className="todo-memo">{todo.memo}</p>
        )}
        
        {todo.dueDate && (
          <div className="todo-due">
            <span className="due-date">
              {formatDateDisplay(todo.dueDate)}
            </span>
            {todo.dueTime && (
              <span className="due-time">
                {formatTime(todo.dueTime)}
              </span>
            )}
          </div>
        )}
      </div>
      
      <button 
        className="todo-delete"
        onClick={() => onDelete(todo.id)}
        aria-label="삭제"
      >
        ×
      </button>
    </div>
  );
};

export default TodoItem;
