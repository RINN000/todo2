// 로컬 스토리지 키
const TODOS_KEY = 'todos';
const FOLDERS_KEY = 'folders';

// 기본 폴더 데이터
export const defaultFolders = [
  { id: 'work', name: '업무', color: '#B4D7FF' },
  { id: 'personal', name: '개인', color: '#FFB4D1' },
  { id: 'study', name: '공부', color: '#B4FFD1' }
];

// Todos 로드
export const loadTodos = () => {
  try {
    const todos = localStorage.getItem(TODOS_KEY);
    return todos ? JSON.parse(todos) : [];
  } catch (error) {
    console.error('Failed to load todos:', error);
    return [];
  }
};

// Todos 저장
export const saveTodos = (todos) => {
  try {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Failed to save todos:', error);
  }
};

// Folders 로드
export const loadFolders = () => {
  try {
    const folders = localStorage.getItem(FOLDERS_KEY);
    return folders ? JSON.parse(folders) : defaultFolders;
  } catch (error) {
    console.error('Failed to load folders:', error);
    return defaultFolders;
  }
};

// Folders 저장
export const saveFolders = (folders) => {
  try {
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
  } catch (error) {
    console.error('Failed to save folders:', error);
  }
};
