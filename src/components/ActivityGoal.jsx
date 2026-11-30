import { useState } from "react";

function ActivityGoal() {
  // 현재 운동 목표
  const [recordGoal, setRecordGoal] = useState(3);
  const [setGoal, setSetGoal] = useState(10);
  const [repGoal, setRepGoal] = useState(100);

  // 목표 입력값
  const [recordInput, setRecordInput] = useState(3);
  const [setInput, setSetInput] = useState(10);
  const [repInput, setRepInput] = useState(100);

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

      <h3>설정된 운동 목표</h3>

      <p>운동 기록: {recordGoal}건</p>
      <p>운동 세트: {setGoal}세트</p>
      <p>총 반복 횟수: {repGoal}회</p>
    </div>
  );
}

export default ActivityGoal;
