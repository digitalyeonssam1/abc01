import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

function getRiskLevel(pct) {
  if (pct >= 80) return { label: '정상', color: '#22c55e', advice: '인지 기능이 양호합니다. 꾸준히 유지하세요!' };
  if (pct >= 60) return { label: '주의', color: '#f59e0b', advice: '일부 영역에서 주의가 필요합니다. 매일 꾸준히 훈련하세요.' };
  return { label: '경고', color: '#ef4444', advice: '인지 기능 저하 가능성이 있습니다. 전문의 상담을 권장합니다.' };
}

export default function ResultScreen({ results, history, onRetry, onViewHistory }) {
  const totalScore = results.reduce((s, r) => s + r.score, 0);
  const totalMax = results.reduce((s, r) => s + r.max, 0);
  const pct = Math.round((totalScore / totalMax) * 100);
  const risk = getRiskLevel(pct);

  const chartData = history.slice(-7).map((h, i) => ({
    name: h.date || `${i + 1}회`,
    점수: Math.round((h.totalScore / h.totalMax) * 100),
  }));

  return (
    <div className="result-screen">
      <h2 className="test-title">검사 결과</h2>

      <div className="score-circle" style={{ borderColor: risk.color }}>
        <span className="score-number" style={{ color: risk.color }}>{pct}점</span>
        <span className="score-label" style={{ color: risk.color }}>{risk.label}</span>
      </div>

      <div className="advice-box" style={{ borderLeftColor: risk.color }}>
        <p>{risk.advice}</p>
      </div>

      <div className="result-breakdown">
        {results.map(r => {
          const p = Math.round((r.score / r.max) * 100);
          return (
            <div key={r.type} className="breakdown-item">
              <span className="breakdown-label">{r.type}</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${p}%`, backgroundColor: getRiskLevel(p).color }} />
              </div>
              <span className="breakdown-score">{r.detail}</span>
            </div>
          );
        })}
      </div>

      {chartData.length > 1 && (
        <div className="chart-section">
          <h3>최근 기록 추이</h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
              <Tooltip formatter={v => [`${v}점`]} />
              <ReferenceLine y={60} stroke="#f59e0b" strokeDasharray="4 4" label={{ value: '주의', fontSize: 11 }} />
              <Line type="monotone" dataKey="점수" stroke="#6366f1" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="btn-group">
        <button className="btn-primary" onClick={onRetry}>다시 검사하기</button>
        {history.length > 1 && (
          <button className="btn-secondary" onClick={onViewHistory}>전체 기록 보기</button>
        )}
      </div>
    </div>
  );
}
