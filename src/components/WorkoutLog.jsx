import { Dumbbell, Pencil, Trash2, Plus,} from "lucide-react";
import { useState, useEffect } from "react";
import "./WorkoutLog.css";

function WorkoutLog({ selectedExercise = "" }) {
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
  // 운동 기록 저장
  useEffect(() => {
    localStorage.setItem("workoutRecords", JSON.stringify(records));
  }, [records]);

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
      <h2>
        {editingId === null ? "운동 기록" : "운동 기록 수정"}
      </h2>

      <p className="workout-description">
        오늘의 운동을 기록하고 관리하세요.
      </p>

      {/* 운동 기록 입력창 */}
      <form onSubmit={addRecord}>

        <div className="workout-form-top">

          <div className="workout-field">
            <label htmlFor="workout-date">운동 날짜</label>
            <input
              id="workout-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="workout-field">
            <label htmlFor="workout-exercise">운동 이름</label>
            <input
              id="workout-exercise"
              type="text"
              value={exercise}
              placeholder="예: 벤치프레스"
              onChange={(e) => setExercise(e.target.value)}
              required
            />
          </div>

        </div>

        <div className="workout-form-bottom">

          <div className="workout-field">
            <label htmlFor="workout-weight">무게 (kg)</label>
            <input
              id="workout-weight"
              type="number"
              value={weight}
              min="0"
              step="any"
              placeholder="선택 입력"
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div className="workout-field">
            <label htmlFor="workout-sets">세트 수</label>
            <input
              id="workout-sets"
              type="number"
              value={sets}
              min="1"
              placeholder="3"
              onChange={(e) => setSets(e.target.value)}
              required
            />
          </div>

          <div className="workout-field">
            <label htmlFor="workout-reps">세트당 반복</label>
            <input
              id="workout-reps"
              type="number"
              value={reps}
              min="1"
              placeholder="10"
              onChange={(e) => setReps(e.target.value)}
              required
            />
          </div>

        </div>

        <button type="submit" className="workout-submit">
          {editingId === null ? (
            <Plus size={18} />
          ) : (
            <Pencil size={16} />
          )}

          {editingId === null
            ? "운동 기록 등록"
            : "수정 저장"}
        </button>
      </form>

      {/* 운동 기록 목록 */}
      <div className="workout-list-heading">
        <h3>운동 기록 목록</h3>

        <span>총 {records.length}건</span>
      </div>

      {/* 날짜별 조회 */}
      <div className="workout-filter">
        <label htmlFor="workout-filter-date">
          날짜별 조회
        </label>

        <input
          id="workout-filter-date"
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
        />

        <button
          type="button"
          onClick={() => setFilterDate("")}
        >
          전체 조회
        </button>
      </div>

      {/* 운동 기록 카드 */}
      <div className="workout-record-list">

        {records.filter((record) =>
          filterDate === "" || record.date === filterDate
        ).map((record) => (
          <div
            key={record.id}
            className="workout-record"
          >

            <div className="workout-record-header">

              <div className="workout-record-icon">
                <Dumbbell size={22} />
              </div>

              <div className="workout-record-info">
                <h4>{record.exercise}</h4>
                <span>{record.date}</span>
              </div>

              <div className="workout-record-actions">

                <button
                  type="button"
                  className="edit-btn"
                  onClick={() => editRecord(record)}
                  aria-label="운동 기록 수정"
                  title="수정"
                >
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => deleteRecord(record.id)}
                  aria-label="운동 기록 삭제"
                  title="삭제"
                >
                  <Trash2 size={16} />
                </button>

              </div>
            </div>

            {/* 운동 기록 상세 정보 */}
            <div className="workout-record-stats">

              <div className="workout-stat">
                <span>WEIGHT</span>

                <strong>
                  {record.weight == null
                    ? "-"
                    : record.weight}

                  {record.weight != null && (
                    <small>kg</small>
                  )}
                </strong>
              </div>

              <div className="workout-stat">
                <span>SETS</span>

                <strong>
                  {record.sets}
                  <small>세트</small>
                </strong>
              </div>

              <div className="workout-stat">
                <span>REPS</span>

                <strong>
                  {record.reps}
                  <small>회</small>
                </strong>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default WorkoutLog;

