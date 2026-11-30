import { useState } from "react";

function ActivityGoal({ records = [] }) {
  // 현재 운동 목표
  const [recordGoal, setRecordGoal] = useState(3);
  const [setGoal, setSetGoal] = useState(10);
  const [repGoal, setRepGoal] = useState(100);

  // 목표 입력값
  const [recordInput, setRecordInput] = useState(3);
  const [setInput, setSetInput] = useState(10);
  const [repInput, setRepInput] = useState(100);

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
    totalSets = totalSets + record.sets;
    totalReps = totalReps + record.sets * record.reps;
  });
  // 운동 목표 설정
  const saveGoal = (e) => {
    e.preventDefault();

    setRecordGoal(Number(recordInput));
    setSetGoal(Number(setInput));
    setRepGoal(Number(repInput));
  };

  return (
    <div>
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

      <p>
         운동 기록: {recordCount} / {recordGoal}건
      </p>

      <p>
         운동 세트: {totalSets} / {setGoal}세트
      </p>

      <p>
         총 반복 횟수: {totalReps} / {repGoal}회
      </p>
    </div>
  );
}

export default ActivityGoal;
