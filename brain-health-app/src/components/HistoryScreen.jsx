import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export default function HistoryScreen({ history, onBack, onClear }) {
  const chartData = history.map((h, i) => ({
    name: h.date || `${i + 1}회`,
    점수: Math.round((h.totalScore / h.totalMax) * 100),
  }));

  return (
    <div className="result-screen">
      <h2 className="test-title">검사 기록</h2>

      {history.length === 0 ? (
        <p className="empty-text">아직 검사 기록이 없습니다.</p>
      ) : (
        <>
          <div className="chart-section">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip formatter={v => [`${v}점`]} />
                <ReferenceLine y={60} stroke="#f59e0b" strokeDasharray="4 4" />
                <ReferenceLine y={80} stroke="#22c55e" strokeDasharray="4 4" />
                <Line type="monotone" dataKey="점수" stroke="#6366f1" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="history-list">
            {[...history].reverse().map((h, i) => {
              const pct = Math.round((h.totalScore / h.totalMax) * 100);
              const color = pct >= 80 ? '#22c55e' : pct >= 60 ? '#f59e0b' : '#ef4444';
              return (
                <div key={i} className="history-item">
                  <span className="history-date">{h.date}</span>
                  <span className="history-score" style={{ color }}>{pct}점</span>
                  <span className="history-detail">
                    {h.results?.map(r => `${r.type} ${r.score}/${r.max}`).join(' · ')}
                  </span>
                </div>
              );
            })}
          </div>

          <button className="btn-danger" onClick={onClear}>기록 초기화</button>
        </>
      )}

      <button className="btn-secondary" onClick={onBack}>돌아가기</button>
    </div>
  );
}
