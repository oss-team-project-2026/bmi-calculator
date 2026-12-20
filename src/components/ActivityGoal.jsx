import { useState, useEffect } from "react";
import {
  Flame,
  Target,
  Trophy,
  Lock,
  Dumbbell,
  Check,
  Trash2,
  Plus,
} from "lucide-react";
import "./ActivityGoal.css";

// 운동 배지 디자인
function SportBadge({ name, title, Icon, earned, type }) {
  return (
    <div className="sport-badge">
      <div className={`badge-shape ${earned ? type : "locked"}`}>
        {earned ? <Icon size={30} /> : <Lock size={28} />}
        <span>{title}</span>
      </div>

      <p className="badge-name">{name}</p>

      <span className="badge-status">
        {earned ? "획득 완료" : "미획득"}
      </span>
    </div>
  );
}

function ActivityGoal({ activeTab = "goal" }) {
  // 저장된 운동 목표 불러오기
  const [goals, setGoals] = useState(() => {
    const savedGoals = localStorage.getItem("dailyWorkoutGoals");

    if (savedGoals) {
      return JSON.parse(savedGoals);
    }

    return [];
  });

  // 목표 입력값
  const [exercise, setExercise] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");

  // 저장된 배지 불러오기
  const [earnedBadges, setEarnedBadges] = useState(() => {
    const savedBadges = localStorage.getItem("earnedBadges");

    if (savedBadges) {
      return JSON.parse(savedBadges);
    }

    return [];
  });

  // 오늘 날짜 구하기
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  const today = `${year}-${month}-${day}`;

  // 오늘의 운동 목표 조회
  const todayGoals = goals.filter(
    (goal) => goal.date === today
  );

  // 오늘 완료한 운동 목표 조회
  const completedGoals = todayGoals.filter(
    (goal) => goal.completed
  );

  // 운동 목표 합계 계산
  const recordGoal = todayGoals.length;

  let setGoal = 0;
  let repGoal = 0;

  todayGoals.forEach((goal) => {
    setGoal = setGoal + Number(goal.sets);
    repGoal = repGoal + Number(goal.sets) * Number(goal.reps);
  });

  // 오늘 완료한 운동 수
  const recordCount = completedGoals.length;

  // 오늘 완료한 세트 수와 총 반복 횟수
  let totalSets = 0;
  let totalReps = 0;

  completedGoals.forEach((goal) => {
    totalSets = totalSets + Number(goal.sets);
    totalReps =
      totalReps + Number(goal.sets) * Number(goal.reps);
  });

  // 목표 달성률 계산
  const recordProgress =
    recordGoal > 0 ? (recordCount / recordGoal) * 100 : 0;

  const setProgress =
    setGoal > 0 ? (totalSets / setGoal) * 100 : 0;

  const repProgress =
    repGoal > 0 ? (totalReps / repGoal) * 100 : 0;

  // 배지 획득 조건
  const firstWorkout = recordCount > 0;

  const goalAchieved = recordProgress >= 50;

  const perfectDay =
    recordGoal > 0 && recordProgress >= 100;

  // 배지 획득 및 중복 방지
  useEffect(() => {
    const newBadges = [...earnedBadges];

    if (firstWorkout && !newBadges.includes("first")) {
      newBadges.push("first");
    }

    if (goalAchieved && !newBadges.includes("goal")) {
      newBadges.push("goal");
    }

    if (perfectDay && !newBadges.includes("perfect")) {
      newBadges.push("perfect");
    }

    if (newBadges.length !== earnedBadges.length) {
      setEarnedBadges(newBadges);
    }
  }, [firstWorkout, goalAchieved, perfectDay, earnedBadges]);

  // 획득한 배지 저장
  useEffect(() => {
    localStorage.setItem(
      "earnedBadges",
      JSON.stringify(earnedBadges)
    );
  }, [earnedBadges]);

  // 운동 목표 localStorage 저장
  useEffect(() => {
    localStorage.setItem(
      "dailyWorkoutGoals",
      JSON.stringify(goals)
    );
  }, [goals]);

  // 운동 목표 추가
  const addGoal = (e) => {
    e.preventDefault();

    if (!exercise.trim()) {
      return;
    }

    const newGoal = {
      id: Date.now(),
      date: today,
      exercise: exercise.trim(),
      sets: Number(sets),
      reps: Number(reps),
      completed: false,
    };

    setGoals((prev) => [...prev, newGoal]);

    // 입력값 초기화
    setExercise("");
    setSets("");
    setReps("");
  };

  // 운동 목표 완료 및 완료 취소
  const toggleGoal = (id) => {
    setGoals((prev) =>
      prev.map((goal) => {
        if (goal.id === id) {
          return {
            ...goal,
            completed: !goal.completed,
          };
        }

        return goal;
      })
    );
  };

  // 운동 목표 삭제
  const deleteGoal = (id) => {
    setGoals((prev) =>
      prev.filter((goal) => goal.id !== id)
    );
  };

  return (
    <div className="activity-goal">

      {/* 운동 목표 화면 */}
      <div
        className={
          activeTab === "goal"
            ? "block"
            : "hidden lg:block"
        }
      >
        <h2>오늘의 운동 현황</h2>

        {/* 활동 링 */}
        <div className="activity-dashboard">
          <div
            className="record-ring"
            style={{
              background: `conic-gradient(
                #FF5A36 ${recordProgress}%,
                #FFF0EB 0
              )`,
            }}
          >
            <div
              className="set-ring"
              style={{
                background: `conic-gradient(
                  #65a30d ${setProgress}%,
                  #ecfccb 0
                )`,
              }}
            >
              <div
                className="rep-ring"
                style={{
                  background: `conic-gradient(
                    #0891b2 ${repProgress}%,
                    #cffafe 0
                  )`,
                }}
              >
                <div className="ring-center">
                  {Math.round(recordProgress)}%
                </div>
              </div>
            </div>
          </div>

          <div className="activity-info">
            <div>
              <span>운동 완료</span>
              <p style={{ color: "#FF5A36" }}>
                {recordCount} / {recordGoal}개
              </p>
            </div>

            <div>
              <span>운동 세트</span>
              <p style={{ color: "#65a30d" }}>
                {totalSets} / {setGoal}세트
              </p>
            </div>

            <div>
              <span>총 반복 횟수</span>
              <p style={{ color: "#0891b2" }}>
                {totalReps} / {repGoal}회
              </p>
            </div>
          </div>
        </div>

        {/* 오늘의 운동 목표 */}
        <h3>
          오늘의 운동 목표
          <span className="goal-count">
            {recordCount} / {recordGoal} 완료
          </span>
        </h3>

        {/* 운동 목표 목록 */}
        <div className="daily-goal-list">
          {todayGoals.length === 0 && (
            <p className="goal-empty">
              오늘의 운동 목표를 추가해 주세요.
            </p>
          )}

          {todayGoals.map((goal) => (
            <div
              key={goal.id}
              className={`daily-goal-item ${
                goal.completed ? "completed" : ""
              }`}
            >
              <div className="goal-icon">
                {goal.completed ? (
                  <Check size={20} />
                ) : (
                  <Dumbbell size={20} />
                )}
              </div>

              <div className="goal-detail">
                <p className="goal-name">
                  {goal.exercise}
                </p>

                <span>
                  {goal.sets}세트 × {goal.reps}회
                </span>
              </div>

              <button
                type="button"
                className="goal-complete-btn"
                onClick={() => toggleGoal(goal.id)}
              >
                {goal.completed ? "완료 취소" : "완료"}
              </button>

              <button
                type="button"
                className="goal-delete-btn"
                onClick={() => deleteGoal(goal.id)}
                aria-label="운동 목표 삭제"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>

        {/* 운동 목표 입력 */}
        <form className="goal-form" onSubmit={addGoal}>
          <div className="goal-field full-width">
            <label htmlFor="goal-exercise">
              운동 이름
            </label>

            <input
              id="goal-exercise"
              type="text"
              value={exercise}
              placeholder="예: 벤치프레스"
              onChange={(e) => setExercise(e.target.value)}
              required
            />
          </div>

          <div className="goal-field">
            <label htmlFor="goal-sets">
              목표 세트 수
            </label>

            <input
              id="goal-sets"
              type="number"
              min="1"
              value={sets}
              placeholder="3"
              onChange={(e) => setSets(e.target.value)}
              required
            />
          </div>

          <div className="goal-field">
            <label htmlFor="goal-reps">
              세트당 반복 횟수
            </label>

            <input
              id="goal-reps"
              type="number"
              min="1"
              value={reps}
              placeholder="10"
              onChange={(e) => setReps(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="goal-add-btn">
            <Plus size={17} />
            운동 목표 추가
          </button>
        </form>
      </div>

      {/* 배지 화면 */}
      <div
        className={
          activeTab === "badge"
            ? "block"
            : "hidden lg:block"
        }
      >

        {/* 오늘의 배지 */}
        <h3>오늘의 배지</h3>

        <div className="activity-badges">
          <SportBadge
            name="첫 운동"
            title="START"
            Icon={Flame}
            earned={firstWorkout}
            type="start"
          />

          <SportBadge
            name="목표 달성"
            title="GOAL"
            Icon={Target}
            earned={goalAchieved}
            type="goal"
          />

          <SportBadge
            name="퍼펙트 데이"
            title="PERFECT"
            Icon={Trophy}
            earned={perfectDay}
            type="perfect"
          />
        </div>

        {/* 나의 배지 보관함 */}
        <h3>
          나의 배지 보관함
          <span className="goal-count">
            {earnedBadges.length} / 3
          </span>
        </h3>

        <div className="activity-badges">
          <SportBadge
            name="첫 운동"
            title="START"
            Icon={Flame}
            earned={earnedBadges.includes("first")}
            type="start"
          />

          <SportBadge
            name="목표 달성"
            title="GOAL"
            Icon={Target}
            earned={earnedBadges.includes("goal")}
            type="goal"
          />

          <SportBadge
            name="퍼펙트 데이"
            title="PERFECT"
            Icon={Trophy}
            earned={earnedBadges.includes("perfect")}
            type="perfect"
          />
        </div>

      </div>
    </div>
  );
}

export default ActivityGoal;
