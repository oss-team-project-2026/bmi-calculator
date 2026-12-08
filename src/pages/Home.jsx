import { Link } from "react-router-dom";
import {
  Zap,
  ArrowRight,
  ChevronDown,
  Award,
  Check,
  Calculator,
  Search,
  NotebookPen,
  Trophy,
  Image,
} from "lucide-react";

// ---------------- 화면에 쓰는 데이터 ----------------
const stats = [
  { value: "1,300", unit: "+", label: "검색 가능한 운동" },
  { value: "10", unit: "개", label: "신체 부위 분류" },
  { value: "3", unit: "링", label: "기록 · 세트 · 반복" },
  { value: "3", unit: "종", label: "획득 가능한 배지" },
];

const sampleExercises = [
  { name: "Barbell Squat", part: "하체", equip: "바벨" },
  { name: "Push Up", part: "가슴", equip: "맨몸" },
  { name: "Pull Up", part: "등", equip: "맨몸" },
  { name: "Front Plank", part: "코어", equip: "맨몸" },
];

const steps = [
  { icon: Calculator, title: "BMI 측정", desc: "현재 상태 확인" },
  { icon: Search, title: "운동 찾기", desc: "부위별 검색" },
  { icon: NotebookPen, title: "기록하기", desc: "세트 · 반복 입력" },
  { icon: Trophy, title: "목표 달성", desc: "활동 링과 배지" },
];

// 활동 링 하나 (SVG 원)
const Ring = ({ r, color, percent }) => {
  const length = 2 * Math.PI * r;
  return (
    <>
      <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="12" />
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={length}
        strokeDashoffset={length * (1 - percent / 100)}
      />
    </>
  );
};

// ---------------- 랜딩 페이지 ----------------
const Home = () => {
  return (
    <div className="bg-surface text-ink">
      {/* 랜딩 전용 헤더 (앱 Navbar 대신) */}
      <header className="absolute top-0 inset-x-0 z-30">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between text-white">
          <Link to="/" className="flex items-center gap-2 text-lg font-extrabold">
            <span className="w-7 h-7 rounded-lg bg-primary grid place-items-center">
              <Zap className="w-4 h-4" fill="currentColor" />
            </span>
            FitUp
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-white/70">
            <a href="#features" className="hover:text-white">기능</a>
            <a href="#how" className="hover:text-white">사용 방법</a>
            <Link to="/exercises" className="hover:text-white">운동 둘러보기</Link>
            <Link
              to="/dashboard"
              className="h-9 px-4 inline-flex items-center rounded-lg bg-primary text-white hover:bg-primary-dark transition"
            >
              시작하기
            </Link>
          </nav>
        </div>
      </header>

      {/* 1. Hero: 화면 꽉 차게 */}
      <section className="relative min-h-screen bg-ink text-white overflow-hidden flex items-center">
        <div className="absolute -top-56 -right-40 w-[760px] h-[760px] rounded-full bg-primary/30 blur-[160px]" />
        <div className="absolute -bottom-72 -left-40 w-[600px] h-[600px] rounded-full bg-blue-500/15 blur-[160px]" />

        <div className="relative w-full max-w-6xl mx-auto px-6 pt-24 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-white/10 border border-white/10 text-xs font-semibold text-white/80">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              1,300개 운동 데이터 · 무료
            </span>
            <h1 className="mt-6 text-5xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
              운동은
              <br />
              기록할수록
              <br />
              <span className="text-primary">레벨업</span>된다.
            </h1>
            <p className="mt-6 text-white/60 text-lg leading-relaxed max-w-md">
              BMI로 내 몸을 확인하고, 맞는 운동을 찾고, 매일 기록하세요. 목표를 채울 때마다 링이 닫히고 배지가
              쌓입니다.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/bmi"
                className="h-12 px-6 inline-flex items-center gap-2 rounded-xl bg-primary hover:bg-primary-dark font-bold transition"
              >
                내 BMI부터 확인하기 <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/exercises"
                className="h-12 px-6 inline-flex items-center rounded-xl bg-white/10 border border-white/15 hover:bg-white/20 font-bold transition"
              >
                운동 둘러보기
              </Link>
            </div>
          </div>

          {/* 제품 화면 미리보기 카드들 */}
          <div className="relative h-[480px] hidden lg:block">
            <div className="absolute top-4 right-0 w-[420px] rounded-2xl bg-white text-ink p-5 shadow-2xl rotate-2">
              <div className="flex justify-between items-center">
                <p className="font-bold">BMI 추이</p>
                <span className="text-xs text-gray-400">최근 6회</span>
              </div>
              <svg viewBox="0 0 400 140" className="mt-3 w-full">
                <rect x="0" y="34" width="400" height="106" fill="#22C55E" opacity=".07" />
                <polyline
                  points="10,20 86,36 162,58 238,68 314,88 390,96"
                  fill="none"
                  stroke="#FF5A36"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="390" cy="96" r="6" fill="#FF5A36" stroke="#fff" strokeWidth="2.5" />
              </svg>
              <div className="mt-2 flex items-end justify-between">
                <p className="text-4xl font-extrabold leading-none">22.4</p>
                <span className="text-xs font-bold text-green-600">정상 · −2.9</span>
              </div>
            </div>

            <div className="absolute bottom-10 left-0 w-[290px] rounded-2xl bg-[#1B1E26] border border-white/10 p-5 shadow-2xl -rotate-3">
              <p className="text-xs text-white/50">오늘의 활동</p>
              <div className="mt-3 flex items-center gap-4">
                <svg viewBox="0 0 120 120" className="w-24 h-24 -rotate-90 shrink-0">
                  <Ring r={50} color="#FF5A36" percent={78} />
                  <Ring r={35} color="#22C55E" percent={82} />
                  <Ring r={20} color="#3B82F6" percent={90} />
                </svg>
                <div className="space-y-1.5 text-xs">
                  <p><b className="text-[#FF5A36]">2/3</b> <span className="text-white/50">기록</span></p>
                  <p><b className="text-[#22C55E]">9/12</b> <span className="text-white/50">세트</span></p>
                  <p><b className="text-[#3B82F6]">110/130</b> <span className="text-white/50">반복</span></p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 right-6 rounded-2xl bg-primary text-white px-5 py-4 shadow-2xl flex items-center gap-3 rotate-1">
              <span className="w-10 h-10 rounded-xl bg-white/20 grid place-items-center">
                <Award className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs text-white/80">배지 획득</p>
                <p className="font-extrabold">오늘의 목표 달성</p>
              </div>
            </div>
          </div>
        </div>

        <a
          href="#features"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs text-white/40 hover:text-white/70"
        >
          스크롤
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </section>

      {/* 2. 숫자 띠 */}
      <section className="bg-white border-b border-line">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-y-6 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl font-extrabold tracking-tight">
                {stat.value}
                <span className="text-primary">{stat.unit}</span>
              </p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 기능 소개 */}
      <section id="features">
        {/* 3-1 BMI */}
        <div className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-bold text-primary">01 · BMI</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight">
              지금 내 몸 상태,
              <br />
              10초면 알 수 있어요
            </h2>
            <p className="mt-4 text-gray-500 leading-relaxed">
              키와 몸무게만 입력하면 BMI와 체중 구간을 바로 보여줘요. 측정할 때마다 기록이 쌓여요.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-semibold">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" /> 저체중부터 비만까지 4단계 게이지
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" /> 측정 기록 저장과 삭제
              </li>
            </ul>
          </div>
          <div className="rounded-3xl bg-ink text-white p-8 shadow-xl">
            <p className="text-xs text-white/50">요한님의 BMI</p>
            <p className="mt-1 text-7xl font-extrabold leading-none tracking-tight">22.2</p>
            <div className="mt-8 relative">
              <div className="flex h-2.5 rounded-full overflow-hidden gap-0.5">
                <div className="w-[22%] bg-blue-500" />
                <div className="w-[30%] bg-green-500" />
                <div className="w-[22%] bg-amber-500" />
                <div className="w-[26%] bg-red-500" />
              </div>
              <div className="absolute -top-1.5 left-[39%] -translate-x-1/2 w-4 h-6 rounded-md bg-white border-[3px] border-ink" />
            </div>
            <div className="mt-3 grid grid-cols-4 text-xs text-white/50">
              <span>저체중</span>
              <span className="text-green-400 font-bold">정상</span>
              <span>과체중</span>
              <span>비만</span>
            </div>
          </div>
        </div>

        {/* 3-2 운동 검색 */}
        <div className="bg-white">
          <div className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-3 order-2 lg:order-1">
              {sampleExercises.map((ex, index) => (
                <div
                  key={ex.name}
                  className={`bg-white border border-line rounded-2xl overflow-hidden ${index % 2 === 1 ? "translate-y-6" : ""}`}
                >
                  <div className="aspect-[4/3] bg-surface grid place-items-center text-gray-300">
                    <Image className="w-7 h-7" />
                  </div>
                  <div className="p-3">
                    <p className="font-bold">{ex.name}</p>
                    <p className="text-xs text-gray-500">
                      <span className="text-primary font-semibold">{ex.part}</span> · {ex.equip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-sm font-bold text-primary">02 · 운동 검색</p>
              <h2 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight">
                1,300개 운동을
                <br />
                동작 GIF로 익혀요
              </h2>
              <p className="mt-4 text-gray-500 leading-relaxed">
                이름으로 검색하거나 가슴, 등, 하체처럼 부위별로 찾아보세요.
              </p>
              <Link
                to="/exercises"
                className="mt-7 h-11 px-5 inline-flex items-center gap-2 rounded-xl bg-ink text-white font-bold hover:bg-black transition"
              >
                운동 둘러보기 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3-3 기록과 목표 */}
        <div className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-bold text-primary">03 · 기록과 목표</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight">
              목표는 내가 정하고,
              <br />
              보상은 배지로
            </h2>
            <p className="mt-4 text-gray-500 leading-relaxed">
              하루 목표(기록 수, 세트, 반복)를 직접 세우고 운동을 기록하세요. 링을 모두 닫으면 배지를 받아요.
            </p>
            <div className="mt-7 flex flex-wrap gap-2 text-xs font-bold">
              <span className="h-8 px-3 inline-flex items-center rounded-full bg-white border border-line">🏃 첫 운동</span>
              <span className="h-8 px-3 inline-flex items-center rounded-full bg-white border border-line">🎯 목표 달성</span>
              <span className="h-8 px-3 inline-flex items-center rounded-full bg-white border border-line">🏆 퍼펙트 데이</span>
            </div>
          </div>
          <div className="bg-white border border-line rounded-2xl p-7">
            <p className="font-bold">이번 주 운동량</p>
            <div className="mt-6 grid grid-cols-7 gap-1.5 text-center text-xs text-gray-500">
              {[80, 6, 100, 60, 6, 33, 73].map((height, index) => (
                <div key={index}>
                  <div className="h-24 rounded-lg bg-surface flex items-end">
                    <div
                      className={`w-full rounded-lg ${index === 6 ? "bg-primary" : height < 10 ? "bg-line" : "bg-ink"}`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <p className={`mt-1 ${index === 6 ? "font-bold text-primary" : ""}`}>
                    {["월", "화", "수", "목", "금", "토", "오늘"][index]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 사용 방법 */}
      <section id="how" className="bg-white border-t border-line">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center">
            <p className="text-sm font-bold text-primary">HOW IT WORKS</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight">4단계면 충분해요</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="text-center">
                  <span
                    className={`mx-auto w-12 h-12 rounded-full grid place-items-center text-white ${
                      index === steps.length - 1 ? "bg-primary" : "bg-ink"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <p className="mt-4 font-bold">{step.title}</p>
                  <p className="mt-1 text-sm text-gray-500">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 마지막 CTA */}
      <section className="relative bg-primary text-white overflow-hidden">
        <div className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full bg-white/10" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row gap-8 md:items-center justify-between">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
              오늘이 시작하기
              <br />
              좋은 날이에요.
            </h2>
            <p className="mt-3 text-white/80">회원가입 없이 바로 시작할 수 있어요.</p>
          </div>
          <Link
            to="/bmi"
            className="h-14 px-8 inline-flex items-center gap-2 rounded-xl bg-ink hover:bg-black text-lg font-bold transition"
          >
            무료로 시작하기 <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <footer className="bg-white border-t border-line">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between text-xs text-gray-400">
          <span>FitUp · 오픈소스 스튜디오 Team Helper</span>
          <span>Based on mifthrizky/bmi-calculator · ExerciseDB API</span>
        </div>
      </footer>
    </div>
  );
};

export default Home;
