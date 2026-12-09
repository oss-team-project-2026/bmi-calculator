import { useState, useEffect } from "react";
import "./WorkoutLog.css";

function WorkoutLog({ onRecordsChange, selectedExercise = "" }) {
   // 운동 기록 상태
  const [records, setRecords] = useState(() => {
        const savedRecords = localStorage.getItem("workoutRecords");

        if (savedRecords) {
            return JSON.parse(savedRecords);
        }

        return [];
  });
  // 저장된 ID 불러오기
  const [nextId, setNextId] = useState(() => {
    const savedId = localStorage.getItem("workoutNextId");

    if (savedId) {
        return Number(savedId);
    }

    return 1;
  });
  const [editingId, setEditingId] = useState(null);
  
  // 오늘 날짜 구하기
  const getToday = () => {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };
  // 입력값 상태
  const [date, setDate] = useState(getToday);
  const [exercise, setExercise] = useState(selectedExercise);
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");
  // 조회할 날짜 상태
  const [filterDate, setFilterDate] = useState("");
  // 운동 기록 저장 및 전달
  useEffect(() => {
    localStorage.setItem("workoutRecords", JSON.stringify(records));
    onRecordsChange(records);
  }, [records, onRecordsChange]);

  // 다음 기록 ID 저장
  useEffect(() => {
    localStorage.setItem("workoutNextId", nextId);
  }, [nextId]);
  
  // 운동 기록 등록 및 수정
  const addRecord = (e) => {
    e.preventDefault();

    if (!exercise.trim()) {
      return;
    }

    if (editingId === null) {
      // 새로운 운동 기록 등록
      const newRecord = {
        id: nextId,
        date: date,
        exercise: exercise,
        sets: Number(sets),
        reps: Number(reps),
        weight: weight === "" ? null : Number(weight),
      };

      setRecords(prev => [...prev, newRecord]);
      setNextId(nextId + 1);

    } else {
      // 기존 운동 기록 수정
      setRecords(records.map((record) => {
        if (record.id === editingId) {
          return {
            id: editingId,
            date: date,
            exercise: exercise,
            sets: Number(sets),
            reps: Number(reps),
            weight: weight === "" ? null : Number(weight),
          };
        }

        return record;
      }));
    }

    // 입력값 초기화
    setEditingId(null);
    setDate(getToday());
    setExercise("");
    setSets("");
    setReps("");
    setWeight("");
  };

  // 운동 기록 삭제
  const deleteRecord = (id) => {
    setRecords(records.filter((record) => record.id !== id));
  };

  // 운동 기록 수정
  const editRecord = (record) => {
    setEditingId(record.id);
    setDate(record.date);
    setExercise(record.exercise);
    setSets(record.sets);
    setReps(record.reps);
    setWeight(record.weight ?? "");
  };

  return (
    <div className="workout-log">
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

        <label>운동 무게 (kg)</label>
        <input
          type="number"
          value={weight}
          min="0"
          step="any"
          placeholder="선택 입력"
          onChange={(e) => setWeight(e.target.value)}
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

        <button type="submit">
        {editingId === null ? "등록" : "수정 저장"}
        </button>
      </form>

      <h3>운동 기록 목록</h3>

      <div className="workout-filter">
        <label>날짜별 조회</label>
        <input
        type="date"
        value={filterDate}
        onChange={(e) => setFilterDate(e.target.value)}
        />

        <button onClick={() => setFilterDate("")}>
        전체 조회
        </button>
      </div>
      {records.filter((record) =>
        filterDate === "" || record.date === filterDate
      ).map((record) => (
        <div key={record.id} className="workout-record">
           <p>
             {record.date} / {record.exercise} /
             {record.weight != null && ` ${record.weight}kg / `}
             {record.sets}세트 / {record.reps}회
           </p>

            <button onClick={() => editRecord(record)}>
             수정
            </button>

            <button className="delete-btn" onClick={() => deleteRecord(record.id)}>
            삭제
            </button>
        </div>
      ))}
    </div>
  );
}

export default WorkoutLog;
