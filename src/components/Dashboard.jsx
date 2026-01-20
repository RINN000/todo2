import React from 'react';
import { isToday } from '../utils/dateUtils';
import './Dashboard.css';

const Dashboard = ({ todos, folders }) => {
  const todayTodos = todos.filter(todo => isToday(todo.dueDate));
  const completedToday = todayTodos.filter(todo => todo.completed).length;
  const totalToday = todayTodos.length;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>오늘의 일정</h2>
        <div className="dashboard-date">
          {new Date().toLocaleDateString('ko-KR', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
          })}
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-number">{totalToday}</div>
          <div className="stat-label">전체</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{completedToday}</div>
          <div className="stat-label">완료</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{totalToday - completedToday}</div>
          <div className="stat-label">남은 할일</div>
        </div>
      </div>

      {totalToday > 0 && (
        <div className="dashboard-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ 
                width: `${totalToday > 0 ? (completedToday / totalToday) * 100 : 0}%` 
              }}
            />
          </div>
          <div className="progress-text">
            {totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0}% 완료
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
