import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// 서비스 소개에 보여줄 기능 목록
const features = [
  {
    title: "BMI 계산",
    desc: "키와 몸무게로 현재 상태를 확인하고 기록을 남겨요.",
    to: "/bmi",
  },
  {
    title: "운동 검색",
    desc: "부위별로 운동을 찾아보고 동작을 확인해요.",
    to: "/exercises",
  },
  {
    title: "운동 기록 · 타이머",
    desc: "세트와 반복 횟수를 기록하고 휴식 시간을 관리해요.",
    to: "/dashboard",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-ink">
      {/* 랜딩 헤더 */}
      <header className="border-b border-line">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold">
            Fit<span className="text-primary">Up</span>
          </Link>
          <nav className="flex items-center gap-2 sm:gap-4 text-sm sm:text-base font-medium">
            {/* 같은 페이지 안의 섹션으로 이동할 때는 a 태그 */}
            <a href="#about" className="hidden sm:inline hover:text-primary">
              서비스 소개
            </a>
            <Link to="/exercises" className="hover:text-primary">
              운동 검색
            </Link>
            <Link to="/dashboard" className="px-4 py-2 rounded-xl bg-ink text-white font-semibold hover:bg-black">
              시작하기
            </Link>
          </nav>
        </div>
      </header>

      {/* 메인: 왼쪽 문구 + 오른쪽 사진 */}
      <section className="grid grid-cols-1 md:grid-cols-2 md:min-h-[calc(100vh-4rem)]">
        <div className="flex items-center px-6 py-16 md:py-0">
          <div className="w-full max-w-xl md:ml-auto md:mr-12">
            <p className="text-primary font-medium">나만의 운동 관리</p>
            <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold">오늘의 운동을 기록하세요.</h1>
            <p className="mt-4 text-gray-500 text-lg leading-relaxed">
              운동 검색부터 세트 관리, 목표 달성까지. FitUp에서 한 번에 관리하세요.
            </p>
            <Link
              to="/dashboard"
              className="mt-8 w-full h-14 inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-lg font-bold transition"
            >
              운동 시작하기 <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* public/landing-hero.jpg 사진 */}
        <img
          src="/landing-hero.jpg"
          alt="운동을 준비하는 사람"
          className="w-full h-80 md:h-full object-cover"
        />
      </section>

      {/* 서비스 소개 */}
      <section id="about" className="bg-surface border-t border-line">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-extrabold">서비스 소개</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((feature) => (
              <Link
                key={feature.title}
                to={feature.to}
                className="block bg-white border border-line rounded-xl p-6 hover:border-ink transition"
              >
                <h3 className="font-bold text-lg">{feature.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{feature.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between text-xs text-gray-400">
          <span>FitUp · Team Helper</span>
          <span>Photo: Unsplash · Exercise data: ExerciseDB</span>
        </div>
      </footer>
    </div>
  );
};

export default Home;
