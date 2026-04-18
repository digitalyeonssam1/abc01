import { useState, useEffect } from 'react';
import { WORD_SETS } from '../data/testData';

const SHOW_DURATION = 5000;

export default function MemoryTest({ onComplete }) {
  const [phase, setPhase] = useState('show'); // show | recall
  const [words] = useState(() => WORD_SETS[Math.floor(Math.random() * WORD_SETS.length)]);
  const [input, setInput] = useState('');
  const [recalled, setRecalled] = useState([]);
  const [timeLeft, setTimeLeft] = useState(SHOW_DURATION / 1000);

  useEffect(() => {
    if (phase !== 'show') return;
    const interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    const timer = setTimeout(() => {
      setPhase('recall');
      clearInterval(interval);
    }, SHOW_DURATION);
    return () => { clearTimeout(timer); clearInterval(interval); };
  }, [phase]);

  function handleAdd() {
    const word = input.trim();
    if (word && !recalled.includes(word)) {
      setRecalled(prev => [...prev, word]);
    }
    setInput('');
  }

  function handleSubmit() {
    const correct = recalled.filter(w => words.includes(w)).length;
    onComplete({ type: '기억력', score: correct, max: words.length, detail: `${words.length}개 중 ${correct}개 기억` });
  }

  return (
    <div className="test-card">
      <h2 className="test-title">기억력 테스트</h2>

      {phase === 'show' ? (
        <div>
          <p className="instruction">{timeLeft}초 안에 다음 단어들을 기억하세요</p>
          <div className="word-grid">
            {words.map(w => <span key={w} className="word-badge">{w}</span>)}
          </div>
          <div className="timer-bar">
            <div className="timer-fill" style={{ width: `${(timeLeft / (SHOW_DURATION / 1000)) * 100}%` }} />
          </div>
        </div>
      ) : (
        <div>
          <p className="instruction">기억나는 단어를 모두 입력하세요</p>
          <div className="input-row">
            <input
              className="text-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
              placeholder="단어 입력 후 Enter"
              autoFocus
            />
            <button className="btn-secondary" onClick={handleAdd}>추가</button>
          </div>
          <div className="tag-list">
            {recalled.map(w => (
              <span key={w} className={`tag ${words.includes(w) ? 'tag-correct' : 'tag-wrong'}`}>{w}</span>
            ))}
          </div>
          <button className="btn-primary" onClick={handleSubmit} disabled={recalled.length === 0}>
            완료 ({recalled.length}개 입력)
          </button>
        </div>
      )}
    </div>
  );
}
