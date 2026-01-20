import React from 'react';
import './CategoryTabs.css';

const CategoryTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'today', label: '오늘' },
    { id: 'week', label: '이번주' },
    { id: 'later', label: '나중에' }
  ];

  return (
    <div className="category-tabs">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`tab ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
