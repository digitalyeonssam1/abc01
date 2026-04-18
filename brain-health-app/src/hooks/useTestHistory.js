import { useState, useEffect } from 'react';

const STORAGE_KEY = 'brain_health_history';

export function useTestHistory() {
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  function addResult(result) {
    setHistory(prev => [...prev, { ...result, date: new Date().toLocaleDateString('ko-KR') }]);
  }

  function clearHistory() {
    setHistory([]);
  }

  return { history, addResult, clearHistory };
}
