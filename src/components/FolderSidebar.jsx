import React from 'react';
import './FolderSidebar.css';

const FolderSidebar = ({ folders, selectedFolder, onFolderSelect, isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <div className={`folder-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>폴더</h3>
          <button className="sidebar-close" onClick={onClose}>×</button>
        </div>
        
        <div className="folder-list">
          <button
            className={`folder-item ${selectedFolder === null ? 'active' : ''}`}
            onClick={() => {
              onFolderSelect(null);
              if (window.innerWidth <= 768) onClose();
            }}
          >
            <span className="folder-icon">📋</span>
            <span className="folder-name">전체</span>
          </button>
          
          {folders.map(folder => (
            <button
              key={folder.id}
              className={`folder-item ${selectedFolder === folder.id ? 'active' : ''}`}
              onClick={() => {
                onFolderSelect(folder.id);
                if (window.innerWidth <= 768) onClose();
              }}
              style={{
                '--folder-color': folder.color
              }}
            >
              <span 
                className="folder-color" 
                style={{ backgroundColor: folder.color }}
              />
              <span className="folder-name">{folder.name}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default FolderSidebar;
