import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ActivityGoal from "../components/ActivityGoal";
import WorkoutLog from "../components/WorkoutLog";
import WorkoutTimer from "../components/WorkoutTimer";

const Dashboard = () => {
  

  // 운동 상세 페이지에서 선택한 운동 이름 전달받기
  const location = useLocation();
  const selectedExercise = location.state?.exerciseName || "";

  // 운동 기록 영역으로 자동 이동
  useEffect(() => {
    if (location.hash === "#workout-log") {
      document.getElementById("workout-log")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [location]);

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

        
        {/* 대시보드 레이아웃 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">

          {/* 왼쪽: 활동 링 및 운동 목표 */}
          <div className="min-w-0">
            <ActivityGoal />
          </div>

          {/* 오른쪽: 타이머 및 운동 기록 */}
          <div className="min-w-0 space-y-5">

            {/* 운동 세트 타이머 */}
            <WorkoutTimer />

            {/* 운동 기록 */}
            <div id="workout-log" className="scroll-mt-20">
              <WorkoutLog selectedExercise={selectedExercise} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
