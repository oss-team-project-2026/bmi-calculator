import { useState } from "react";
import ActivityGoal from "../components/ActivityGoal";
import WorkoutLog from "../components/WorkoutLog";

// 대시보드: 운동 기록 + 오늘의 활동 링
// 기존 App.jsx에 있던 운동 기록 공유 state를 그대로 옮김
const Dashboard = () => {
  const [workoutRecords, setWorkoutRecords] = useState([]);

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <ActivityGoal records={workoutRecords} />
      <WorkoutLog onRecordsChange={setWorkoutRecords} />
    </div>
  );
};

export default Dashboard;
