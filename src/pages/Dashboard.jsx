import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import ActivityGoal from "../components/ActivityGoal";
import WorkoutLog from "../components/WorkoutLog";
import WorkoutTimer from "../components/WorkoutTimer";
import DashboardNav from "../components/DashboardNav";

const Dashboard = () => {
  // 운동 상세 페이지에서 선택한 운동 이름 전달받기
  const location = useLocation();
  const selectedExercise = location.state?.exerciseName || "";

  // 모바일 대시보드 메뉴 상태
  const [activeTab, setActiveTab] = useState(
    location.hash === "#workout-log" ? "record" : "goal"
  );

  // 운동 기록 영역으로 자동 이동
  useEffect(() => {
    if (location.hash === "#workout-log") {
      setActiveTab("record");

      // PC에서는 기존 자동 스크롤 기능 유지
      if (window.innerWidth >= 1024) {
        document.getElementById("workout-log")?.scrollIntoView({
          behavior: "smooth",
        });
      } else {
        window.scrollTo(0, 0);
      }
    }
  }, [location]);

  // 모바일 메뉴 변경
  const changeTab = (tab) => {
    setActiveTab(tab);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-surface text-ink">
      <div className="max-w-6xl mx-auto p-4 sm:p-6 pb-[calc(100px+env(safe-area-inset-bottom))] sm:pb-[calc(100px+env(safe-area-inset-bottom))] lg:pb-6">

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

          {/* 왼쪽: 활동 링, 운동 목표 및 배지 */}
          <div
            className={`min-w-0 ${
              activeTab === "goal" || activeTab === "badge"
                ? "block"
                : "hidden lg:block"
            }`}
          >
            <ActivityGoal activeTab={activeTab} />
          </div>

          {/* 오른쪽: 타이머 및 운동 기록 */}
          <div
            className={`min-w-0 flex-col gap-5 ${
              activeTab === "timer" || activeTab === "record"
                ? "flex"
                : "hidden lg:flex"
            }`}
          >

            {/* 운동 세트 타이머 */}
            <div
              className={
                activeTab === "timer"
                  ? "block"
                  : "hidden lg:block"
              }
            >
              <WorkoutTimer />
            </div>

            {/* 운동 기록 */}
            <div
              id="workout-log"
              className={`scroll-mt-20 ${
                activeTab === "record"
                  ? "block"
                  : "hidden lg:block"
              }`}
            >
              <WorkoutLog selectedExercise={selectedExercise} />
            </div>

          </div>
        </div>
      </div>

      {/* 모바일 하단 네비게이션 */}
      <DashboardNav
        activeTab={activeTab}
        onTabChange={changeTab}
      />
    </div>
  );
};

export default Dashboard;
