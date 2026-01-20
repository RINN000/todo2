# 할일 관리 (To-Do Manager)

React 기반의 직관적이고 심플한 할일 관리 웹앱입니다.

## 주요 기능

- ✅ 할일 추가, 수정, 삭제
- 📅 날짜/시간별 할일 관리
- 📁 폴더별 할일 분류 (업무, 개인, 공부)
- 🗂️ 카테고리 탭 (오늘, 이번주, 나중에)
- 📊 오늘의 일정 대시보드
- 💾 로컬 스토리지 데이터 저장
- 📱 반응형 디자인 (모바일/태블릿/데스크톱)
- 🎨 파스텔톤 디자인 & 부드러운 애니메이션

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:5173 으로 접속하세요.

### 빌드

```bash
npm run build
```

## 기술 스택

- React 18
- Vite
- Vanilla CSS
- LocalStorage API

## 폴더 구조

```
src/
├── components/          # React 컴포넌트
│   ├── Dashboard.jsx
│   ├── CategoryTabs.jsx
│   ├── FolderSidebar.jsx
│   ├── TodoList.jsx
│   ├── TodoItem.jsx
│   └── TodoModal.jsx
├── utils/              # 유틸리티 함수
│   ├── storage.js
│   └── dateUtils.js
├── App.jsx             # 메인 앱 컴포넌트
├── main.jsx            # 진입점
└── index.css           # 전역 스타일
```

## 사용 방법

1. **할일 추가**: 우측 상단의 '+' 버튼을 클릭하여 새로운 할일을 추가합니다.
2. **할일 수정**: 할일 항목을 클릭하여 수정합니다.
3. **할일 삭제**: 각 항목의 'x' 버튼을 클릭하여 삭제합니다.
4. **완료 처리**: 체크박스를 클릭하여 완료/미완료를 토글합니다.
5. **카테고리 필터**: 오늘/이번주/나중에 탭을 클릭하여 기간별로 필터링합니다.
6. **폴더 필터**: 좌측 사이드바에서 폴더를 선택하여 필터링합니다.

## 라이선스

MIT
# todo2
