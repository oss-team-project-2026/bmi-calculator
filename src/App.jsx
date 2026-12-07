import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import BMIPage from "./pages/BMIPage";
import ExercisesPage from "./pages/ExercisesPage";

const App = () => {
  return (
    // Routes: 현재 URL과 일치하는 Route를 찾아 그 element를 렌더링
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/bmi" element={<BMIPage />} />
      <Route path="/exercises" element={<ExercisesPage />} />
      {/* *: 위 Route에 매칭되지 않는 주소는 홈으로 이동 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
