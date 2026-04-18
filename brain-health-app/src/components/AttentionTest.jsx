import { useState, useEffect } from 'react';
import { ATTENTION_TASKS, NUMBER_SEQUENCES } from '../data/testData';

export default function AttentionTest({ onComplete }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const tasks = [
    ...ATTENTION_TASKS.slice(0, 2),
    { type: 'number', sequence: NUMBER_SEQUENCES[Math.floor(Math.random() * NUMBER_SEQUENCES.length)] },
    ...ATTENTION_TASKS.slice(2, 4),
  ];

  const total = tasks.length;
  const current = tasks[step];

  function handleAnswer(answer) {
    const correct = current.type === 'number'
      ? answer === [...current.sequence].sort((a, b) => a - b)[0].toString()
      : answer === current.answer;

    setFeedback(correct ? 'correct' : 'wrong');
    if (correct) setScore(s => s + 1);

    setTimeout(() => {
      setFeedback(null);
      if (step + 1 >= total) {
        onComplete({ type: '집중력', score: correct ? score + 1 : score, max: total, detail: `${total}문제 중 ${correct ? score + 1 : score}개 정답` });
      } else {
        setStep(s => s + 1);
      }
    }, 800);
  }

  if (current.type === 'number') {
    return (
      <div className="test-card">
        <h2 className="test-title">집중력 테스트</h2>
        <p className="progress-text">{step + 1} / {total}</p>
        <p className="instruction">다음 숫자들 중 가장 작은 수는?</p>
        <div className="number-display">
          {current.sequence.map((n, i) => <span key={i} className="number-badge">{n}</span>)}
        </div>
        <div className="option-grid">
          {current.sequence.map(n => (
            <button
              key={n}
              className={`option-btn ${feedback ? 'disabled' : ''}`}
              onClick={() => handleAnswer(n.toString())}
            >{n}</button>
          ))}
        </div>
        {feedback && <div className={`feedback ${feedback}`}>{feedback === 'correct' ? '정답!' : '오답'}</div>}
      </div>
    );
  }

  return (
    <div className="test-card">
      <h2 className="test-title">집중력 테스트</h2>
      <p className="progress-text">{step + 1} / {total}</p>
      <p className="instruction">{current.instruction}</p>
      <div className="option-grid">
        {current.options.map(opt => (
          <button
            key={opt}
            className={`option-btn ${feedback ? 'disabled' : ''}`}
            onClick={() => handleAnswer(opt)}
          >{opt}</button>
        ))}
      </div>
      {feedback && <div className={`feedback ${feedback}`}>{feedback === 'correct' ? '정답!' : '오답'}</div>}
    </div>
  );
}
