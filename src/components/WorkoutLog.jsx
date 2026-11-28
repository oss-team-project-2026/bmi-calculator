
import { useState } from "react";

function WorkoutLog() {
  // 운동 기록 상태
  const [records, setRecords] = useState([]);
  const [nextId, setNextId] = useState(1);

  // 입력값 상태
  const [date, setDate] = useState("");
  const [exercise, setExercise] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");

  // 운동 기록 등록
  const addRecord = (e) => {
    e.preventDefault();

    if (!exercise.trim()) {
      return;
    }

    const newRecord = {
      id: nextId,
      date: date,
      exercise: exercise,
      sets: Number(sets),
      reps: Number(reps),
    };

    setRecords(prev => [...prev, newRecord]);
    setNextId(nextId + 1);

    // 입력값 초기화
    setDate("");
    setExercise("");
    setSets("");
    setReps("");
  };
  // 운동 기록 삭제
  const deleteRecord = (id) => {
    setRecords(records.filter((record) => record.id !== id));
  };

  return (
    <div>
      <h2>운동 기록</h2>

      <form onSubmit={addRecord}>
        <label>운동 날짜</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label>운동 이름</label>
        <input
          type="text"
          value={exercise}
          onChange={(e) => setExercise(e.target.value)}
          required
        />

        <label>세트 수</label>
        <input
          type="number"
          value={sets}
          min="1"
          onChange={(e) => setSets(e.target.value)}
          required
        />

        <label>반복 횟수</label>
        <input
          type="number"
          value={reps}
          min="1"
          onChange={(e) => setReps(e.target.value)}
          required
        />

        <button type="submit">등록</button>
      </form>

      <h3>운동 기록 목록</h3>

      {records.map((record) => (
        <div key={record.id}>
            <p>
            {record.date} / {record.exercise} /
            {record.sets}세트 / {record.reps}회
            </p>

            <button onClick={() => deleteRecord(record.id)}>
            삭제
            </button>
        </div>
      ))}
    </div>
  );
}

export default WorkoutLog;
