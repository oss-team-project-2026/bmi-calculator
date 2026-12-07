import { Link } from "react-router-dom";

// 랜딩 페이지 (UI는 다음 단계에서 구성)
const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-extrabold text-gray-800">FitUp</h1>
      <p className="text-gray-600">BMI 측정부터 운동 기록, 레벨업까지</p>
      {/* Link: 새로고침 없이 Client-side로 페이지 이동 */}
      <Link to="/bmi" className="px-5 py-2 rounded-lg bg-gray-900 text-white font-semibold">
        시작하기
      </Link>
    </div>
  );
};

export default Home;
