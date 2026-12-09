
import { useState } from "react";
import "./ActivityGoal.css";

function ActivityGoal({ records = [] }) {
  // 운동 목표
  const [recordGoal, setRecordGoal] = useState(() => {
    return Number(localStorage.getItem("recordGoal")) || 3;
  });

  const [setGoal, setSetGoal] = useState(() => {
    return Number(localStorage.getItem("setGoal")) || 10;
  });

  const [repGoal, setRepGoal] = useState(() => {
    return Number(localStorage.getItem("repGoal")) || 100;
  });

  // 목표 입력값
  const [recordInput, setRecordInput] = useState(recordGoal);
  const [setInput, setSetInput] = useState(setGoal);
  const [repInput, setRepInput] = useState(repGoal);

  // 오늘 날짜 구하기
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  const today = `${year}-${month}-${day}`;

  // 오늘의 운동 기록 조회
  const todayRecords = records.filter(
    (record) => record.date === today
  );

  // 오늘의 운동 기록 수
  const recordCount = todayRecords.length;

  // 오늘의 세트 수와 총 반복 횟수
  let totalSets = 0;
  let totalReps = 0;

  todayRecords.forEach((record) => {
    totalSets = totalSets + Number(record.sets);
    totalReps = totalReps + Number(record.sets) * Number(record.reps);
  });

  // 목표 달성률 계산
  const recordProgress = Math.min(
    100, (recordCount / recordGoal) * 100
  );

  const setProgress = Math.min(
    100, (totalSets / setGoal) * 100
  );

  const repProgress = Math.min(
    100, (totalReps / repGoal) * 100
  );

  // 운동 목표 저장
  const saveGoal = (e) => {
    e.preventDefault();

    setRecordGoal(Number(recordInput));
    setSetGoal(Number(setInput));
    setRepGoal(Number(repInput));

    // 운동 목표 localStorage 저장
    localStorage.setItem("recordGoal", recordInput);
    localStorage.setItem("setGoal", setInput);
    localStorage.setItem("repGoal", repInput);
  };

  return (
    <div className="activity-goal">
      <h2>오늘의 운동 목표</h2>

      <form onSubmit={saveGoal}>
        <label>목표 운동 기록 수</label>
        <input
          type="number"
          min="1"
          value={recordInput}
          onChange={(e) => setRecordInput(e.target.value)}
          required
        />

        <label>목표 세트 수</label>
        <input
          type="number"
          min="1"
          value={setInput}
          onChange={(e) => setSetInput(e.target.value)}
          required
        />

        <label>목표 반복 횟수</label>
        <input
          type="number"
          min="1"
          value={repInput}
          onChange={(e) => setRepInput(e.target.value)}
          required
        />

        <button type="submit">목표 저장</button>
      </form>

      <h3>오늘의 운동 현황</h3>

      <div className="activity-dashboard">
        <div
          className="record-ring"
          style={{
            background: `conic-gradient(
              #e50158 ${recordProgress}%,
              #fce7f3 0
            )`
          }}
        >
          <div
            className="set-ring"
            style={{
              background: `conic-gradient(
                #65a30d ${setProgress}%,
                #ecfccb 0
              )`
            }}
          >
            <div
              className="rep-ring"
              style={{
                background: `conic-gradient(
                  #0891b2 ${repProgress}%,
                  #cffafe 0
                )`
              }}
            >
              <div className="ring-center"></div>
            </div>
          </div>
        </div>

        <div className="activity-info">
          <p style={{ color: "#e50158" }}>
            운동 기록: {recordCount} / {recordGoal}건
          </p>

          <p style={{ color: "#65a30d" }}>
            운동 세트: {totalSets} / {setGoal}세트
          </p>

          <p style={{ color: "#0891b2" }}>
            총 반복: {totalReps} / {repGoal}회
          </p>
        </div>
      </div>

      <h3>오늘의 배지</h3>

      <div className="activity-badges">
        <div>
          <p>{recordCount > 0 ? "🔥" : "🔒"}</p>
          첫 운동
        </div>

        <div>
          <p>
            {recordProgress >= 100 ||
            setProgress >= 100 ||
            repProgress >= 100
              ? "🏅"
              : "🔒"}
          </p>
          목표 달성
        </div>

        <div>
          <p>
            {recordProgress >= 100 &&
            setProgress >= 100 &&
            repProgress >= 100
              ? "🏆"
              : "🔒"}
          </p>
          퍼펙트 데이
        </div>
      </div>
    </div>
  );
}

export default ActivityGoal;
