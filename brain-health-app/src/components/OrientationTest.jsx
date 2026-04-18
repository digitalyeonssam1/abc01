import { useState } from 'react';
import { ORIENTATION_QUESTIONS } from '../data/testData';

export default function OrientationTest({ onComplete }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const total = ORIENTATION_QUESTIONS.length;
  const current = ORIENTATION_QUESTIONS[step];
  const correctAnswer = current.getAnswer();

  function handleAnswer(answer) {
    const correct = answer === correctAnswer;
    setFeedback(correct ? 'correct' : 'wrong');
    const newScore = correct ? score + 1 : score;

    setTimeout(() => {
      setFeedback(null);
      if (step + 1 >= total) {
        onComplete({ type: '시간지남력', score: newScore, max: total, detail: `${total}문제 중 ${newScore}개 정답` });
      } else {
        setScore(newScore);
        setStep(s => s + 1);
      }
    }, 800);
  }

  return (
    <div className="test-card">
      <h2 className="test-title">시간 지남력 테스트</h2>
      <p className="progress-text">{step + 1} / {total}</p>
      <p className="instruction">{current.question}</p>
      <div className="option-grid">
        {current.options.map(opt => (
          <button
            key={opt}
            className={`option-btn ${feedback ? 'disabled' : ''}`}
            onClick={() => handleAnswer(opt)}
          >{opt}</button>
        ))}
      </div>
      {feedback && <div className={`feedback ${feedback}`}>{feedback === 'correct' ? '정답!' : `오답 (정답: ${correctAnswer})`}</div>}
    </div>
  );
}
