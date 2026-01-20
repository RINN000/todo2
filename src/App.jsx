import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import CategoryTabs from './components/CategoryTabs';
import FolderSidebar from './components/FolderSidebar';
import TodoList from './components/TodoList';
import TodoModal from './components/TodoModal';
import { loadTodos, saveTodos, loadFolders } from './utils/storage';
import { isToday, isThisWeek, isLater } from './utils/dateUtils';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [folders, setFolders] = useState([]);
  const [activeTab, setActiveTab] = useState('today');
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // 초기 데이터 로드
  useEffect(() => {
    const loadedTodos = loadTodos();
    const loadedFolders = loadFolders();
    setTodos(loadedTodos);
    setFolders(loadedFolders);
  }, []);

  // Todos 변경 시 저장
  useEffect(() => {
    if (todos.length > 0 || localStorage.getItem('todos')) {
      saveTodos(todos);
    }
  }, [todos]);

  // 할 일 추가
  const handleAddTodo = (formData) => {
    const newTodo = {
      id: Date.now().toString(),
      title: formData.title,
      memo: formData.memo,
      dueDate: formData.dueDate ? new Date(formData.dueDate).toISOString() : null,
      dueTime: formData.dueTime,
      folderId: formData.folderId,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTodos([...todos, newTodo]);
    setIsModalOpen(false);
  };

  // 할 일 수정
  const handleEditTodo = (formData) => {
    setTodos(todos.map(todo => 
      todo.id === editingTodo.id
        ? {
            ...todo,
            title: formData.title,
            memo: formData.memo,
            dueDate: formData.dueDate ? new Date(formData.dueDate).toISOString() : null,
            dueTime: formData.dueTime,
            folderId: formData.folderId
          }
        : todo
    ));
    setIsModalOpen(false);
    setEditingTodo(null);
  };

  // 할 일 삭제
  const handleDeleteTodo = (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      setTodos(todos.filter(todo => todo.id !== id));
    }
  };

  // 완료 토글
  const handleToggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // 모달 열기 (추가)
  const openAddModal = () => {
    setEditingTodo(null);
    setIsModalOpen(true);
  };

  // 모달 열기 (수정)
  const openEditModal = (todo) => {
    setEditingTodo(todo);
    setIsModalOpen(true);
  };

  // 모달 닫기
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTodo(null);
  };

  // 모달 저장
  const handleSaveTodo = (formData) => {
    if (editingTodo) {
      handleEditTodo(formData);
    } else {
      handleAddTodo(formData);
    }
  };

  // 필터링된 할 일 목록
  const getFilteredTodos = () => {
    let filtered = todos;

    // 폴더 필터
    if (selectedFolder) {
      filtered = filtered.filter(todo => todo.folderId === selectedFolder);
    }

    // 카테고리 필터
    switch (activeTab) {
      case 'today':
        filtered = filtered.filter(todo => isToday(todo.dueDate));
        break;
      case 'week':
        filtered = filtered.filter(todo => isThisWeek(todo.dueDate));
        break;
      case 'later':
        filtered = filtered.filter(todo => isLater(todo.dueDate));
        break;
      default:
        break;
    }

    // 날짜순 정렬 (날짜 없는 것은 뒤로)
    return filtered.sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    });
  };

  const filteredTodos = getFilteredTodos();

  return (
    <div className="app">
      <FolderSidebar
        folders={folders}
        selectedFolder={selectedFolder}
        onFolderSelect={setSelectedFolder}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="main-content">
        <header className="app-header">
          <button 
            className="menu-button"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="메뉴 열기"
          >
            ☰
          </button>
          <h1>할일 관리</h1>
          <button 
            className="add-button"
            onClick={openAddModal}
            aria-label="할 일 추가"
          >
            +
          </button>
        </header>

        <div className="content-wrapper">
          <Dashboard todos={todos} folders={folders} />
          
          <div className="todos-section">
            <CategoryTabs 
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
            
            <TodoList
              todos={filteredTodos}
              folders={folders}
              onToggle={handleToggleTodo}
              onEdit={openEditModal}
              onDelete={handleDeleteTodo}
            />
          </div>
        </div>
      </div>

      <TodoModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSaveTodo}
        todo={editingTodo}
        folders={folders}
      />
    </div>
  );
}

export default App;
