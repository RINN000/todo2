// 오늘 날짜인지 확인
export const isToday = (date) => {
  if (!date) return false;
  const today = new Date();
  const targetDate = new Date(date);
  return (
    targetDate.getDate() === today.getDate() &&
    targetDate.getMonth() === today.getMonth() &&
    targetDate.getFullYear() === today.getFullYear()
  );
};

// 이번 주인지 확인 (일요일 시작)
export const isThisWeek = (date) => {
  if (!date) return false;
  const today = new Date();
  const targetDate = new Date(date);
  
  // 이번 주의 일요일
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  
  // 이번 주의 토요일
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);
  
  return targetDate >= startOfWeek && targetDate <= endOfWeek;
};

// 나중에(이번 주 이후 또는 기한 없음)
export const isLater = (date) => {
  if (!date) return true;
  return !isToday(date) && !isThisWeek(date);
};

// 날짜 포맷팅 (YYYY-MM-DD)
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// 날짜 표시용 포맷팅 (M월 D일)
export const formatDateDisplay = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return `${d.getMonth() + 1}월 ${d.getDate()}일`;
};

// 시간 포맷팅 (HH:MM)
export const formatTime = (time) => {
  if (!time) return '';
  return time;
};
