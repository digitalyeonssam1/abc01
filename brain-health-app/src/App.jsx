import { useState } from 'react';
import MemoryTest from './components/MemoryTest';
import AttentionTest from './components/AttentionTest';
import OrientationTest from './components/OrientationTest';
import ResultScreen from './components/ResultScreen';
import HistoryScreen from './components/HistoryScreen';
import { useTestHistory } from './hooks/useTestHistory';
import './App.css';

const STEPS = ['memory', 'attention', 'orientation', 'result'];

export default function App() {
  const [screen, setScreen] = useState('home');
  const [stepIndex, setStepIndex] = useState(0);
  const [results, setResults] = useState([]);
  const { history, addResult, clearHistory } = useTestHistory();

  function startTest() {
    setResults([]);
    setStepIndex(0);
    setScreen('test');
  }

  function handleStepComplete(result) {
    const updated = [...results, result];
    setResults(updated);
    if (stepIndex + 1 >= STEPS.length - 1) {
      const totalScore = updated.reduce((s, r) => s + r.score, 0);
      const totalMax = updated.reduce((s, r) => s + r.max, 0);
      addResult({ results: updated, totalScore, totalMax });
      setScreen('result');
    } else {
      setStepIndex(i => i + 1);
    }
  }

  const currentStep = STEPS[stepIndex];

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🧠 뇌건강 자가검사</h1>
        {screen !== 'home' && screen !== 'result' && (
          <button className="btn-text" onClick={() => setScreen('home')}>처음으로</button>
        )}
      </header>

      <main className="app-main">
        {screen === 'home' && (
          <div className="home-screen">
            <div className="brain-icon">🧠</div>
            <h2>인지 기능 자가검사</h2>
            <p className="home-desc">
              기억력, 집중력, 시간 지남력을<br />
              간단한 테스트로 확인해보세요.<br />
              약 3~5분 소요됩니다.
            </p>
            <div className="test-info">
              <div className="info-item">
                <span className="info-icon">📝</span>
                <span>기억력</span>
              </div>
              <div className="info-item">
                <span className="info-icon">🎯</span>
                <span>집중력</span>
              </div>
              <div className="info-item">
                <span className="info-icon">🕐</span>
                <span>시간 지남력</span>
              </div>
            </div>
            <button className="btn-primary btn-large" onClick={startTest}>검사 시작하기</button>
            {history.length > 0 && (
              <button className="btn-secondary" onClick={() => setScreen('history')}>
                이전 기록 보기 ({history.length}회)
              </button>
            )}
          </div>
        )}

        {screen === 'test' && (
          <div>
            <div className="step-indicator">
              {STEPS.slice(0, -1).map((s, i) => (
                <div key={s} className={`step-dot ${i < stepIndex ? 'done' : i === stepIndex ? 'active' : ''}`} />
              ))}
            </div>
            {currentStep === 'memory' && <MemoryTest onComplete={handleStepComplete} />}
            {currentStep === 'attention' && <AttentionTest onComplete={handleStepComplete} />}
            {currentStep === 'orientation' && <OrientationTest onComplete={handleStepComplete} />}
          </div>
        )}

        {screen === 'result' && (
          <ResultScreen
            results={results}
            history={history}
            onRetry={startTest}
            onViewHistory={() => setScreen('history')}
          />
        )}

        {screen === 'history' && (
          <HistoryScreen
            history={history}
            onBack={() => setScreen(results.length ? 'result' : 'home')}
            onClear={() => { clearHistory(); setScreen('home'); }}
          />
        )}
      </main>
    </div>
  );
}
