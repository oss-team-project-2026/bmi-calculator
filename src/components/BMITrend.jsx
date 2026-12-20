// BMI 기록 추이 그래프 (라이브러리 없이 SVG로 직접 그림)
const WIDTH = 320;
const HEIGHT = 170;
const PAD_X = 28;
const PAD_TOP = 24;
const PAD_BOTTOM = 30;
const MAX_POINTS = 10; // 최근 10개까지만 표시

const BMITrend = ({ history = [] }) => {
  // 가장 최근 기록의 이름과 같은 사람의 기록만 사용 (여러 사람 기록이 섞이지 않게)
  const latestName = history[0]?.name;
  const points = history
    .filter((item) => item.name === latestName)
    .slice(0, MAX_POINTS)
    .reverse() // history는 최신순 → 그래프는 오래된 순(왼쪽 → 오른쪽)
    .map((item) => ({
      id: item.id,
      bmi: Number(item.bmi),
      date: item.createdAt ? item.createdAt.slice(5) : "", // "2026-12-20" → "12-20"
    }));

  if (points.length < 2) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">BMI 추이</h2>
        <p className="text-gray-500">기록이 2개 이상 쌓이면 변화 그래프를 볼 수 있어요.</p>
      </div>
    );
  }

  // y축 범위: 기록의 최소~최대에 여유 1씩
  const values = points.map((p) => p.bmi);
  const minY = Math.floor(Math.min(...values) - 1);
  const maxY = Math.ceil(Math.max(...values) + 1);

  // 값 → SVG 좌표 변환
  const toX = (index) => PAD_X + (index * (WIDTH - PAD_X * 2)) / (points.length - 1);
  const toY = (value) =>
    PAD_TOP + ((maxY - value) * (HEIGHT - PAD_TOP - PAD_BOTTOM)) / (maxY - minY);

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${toX(i)} ${toY(p.bmi)}`).join(" ");

  // 정상 구간 경계선(18.5, 25) 중 그래프 범위 안에 있는 것만 표시
  const boundaries = [18.5, 25].filter((v) => v > minY && v < maxY);

  // 처음 대비 변화량
  const diff = (points[points.length - 1].bmi - points[0].bmi).toFixed(1);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold text-gray-800">BMI 추이</h2>
        <span className="text-xs text-gray-500">{latestName || "사용자"} · 최근 {points.length}회</span>
      </div>

      <p className="text-sm text-gray-600 mb-3">
        처음 기록보다{" "}
        <span className="font-bold text-primary">
          {diff > 0 ? `+${diff}` : diff}
        </span>
      </p>

      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full h-auto" role="img" aria-label="BMI 추이 그래프">
        {/* 정상 구간 경계선 */}
        {boundaries.map((v) => (
          <g key={v}>
            <line
              x1={PAD_X}
              x2={WIDTH - PAD_X}
              y1={toY(v)}
              y2={toY(v)}
              className="stroke-gray-300"
              strokeDasharray="4 4"
            />
            <text x={WIDTH - PAD_X} y={toY(v) - 4} textAnchor="end" className="fill-gray-400" fontSize="9">
              {v}
            </text>
          </g>
        ))}

        {/* 선 */}
        <path d={linePath} fill="none" className="stroke-primary" strokeWidth="2.5" />

        {/* 점 + 값 + 날짜 */}
        {points.map((p, i) => (
          <g key={p.id ?? i}>
            <circle cx={toX(i)} cy={toY(p.bmi)} r="4" className="fill-white stroke-primary" strokeWidth="2" />
            <text x={toX(i)} y={toY(p.bmi) - 9} textAnchor="middle" className="fill-gray-700" fontSize="10" fontWeight="600">
              {p.bmi.toFixed(1)}
            </text>
            <text x={toX(i)} y={HEIGHT - 10} textAnchor="middle" className="fill-gray-400" fontSize="9">
              {p.date}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export default BMITrend;
