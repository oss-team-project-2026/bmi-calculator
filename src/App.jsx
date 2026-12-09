import ExerciseDetailPage from "./pages/ExerciseDetailPage";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import BMIPage from "./pages/BMIPage";
import ExercisesPage from "./pages/ExercisesPage";

const App = () => {
  return (
    // Routes: 현재 URL과 일치하는 Route를 찾아 그 element를 렌더링
    <Routes>
      {/* 랜딩은 Layout 밖: 네비게이션 바 없이 전체 화면 */}
      <Route path="/" element={<Home />} />

      {/* Layout 안의 페이지들: Navbar + <Outlet /> 자리에 각 페이지 표시 */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bmi" element={<BMIPage />} />
        <Route path="/exercises" element={<ExercisesPage />} />
        {/* 운동 상세 페이지 */}
        <Route path="/exercises/:exerciseId" element={<ExerciseDetailPage />} />
      </Route>

      {/* *: 위 Route에 매칭되지 않는 주소는 홈으로 이동 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
