
import { useState } from "react";
import ActivityGoal from "../components/ActivityGoal";
import WorkoutLog from "../components/WorkoutLog";
import WorkoutTimer from "../components/WorkoutTimer";

const Dashboard = () => {
  const [workoutRecords, setWorkoutRecords] = useState([]);

  return (
    <div className="min-h-screen bg-surface text-ink">
      <div className="max-w-6xl mx-auto p-4 sm:p-6">

        {/* 대시보드 제목 */}
        <div className="mb-6">
          <p className="text-sm font-bold text-primary">
            MY DASHBOARD
          </p>

          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
            오늘도 한 걸음 더.
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            운동 목표를 달성하고 건강한 습관을 만들어 보세요.
          </p>
        </div>

        {/* 활동 링 및 타이머 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          <ActivityGoal records={workoutRecords} />
          <WorkoutTimer />
        </div>

        {/* 운동 기록 */}
        <div className="mt-4">
          <WorkoutLog onRecordsChange={setWorkoutRecords} />
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
