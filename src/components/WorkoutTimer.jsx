
import { useState, useEffect } from "react";

function WorkoutTimer() {
  // 목표 세트 및 완료 세트
  const [totalSets, setTotalSets] = useState(3);
  const [completedSets, setCompletedSets] = useState(0);

  // 휴식 시간 및 남은 시간
  const [duration, setDuration] = useState(60);
  const [seconds, setSeconds] = useState(0);
  const [paused, setPaused] = useState(false);

  // 현재 운동 상태
  const resting = seconds > 0;
  const running = resting && !paused;
  const finished = completedSets === totalSets;

  // 휴식 타이머 실행
  useEffect(() => {
    if (!running) {
      return;
    }

    const timer = setInterval(() => {
      setSeconds(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  // 세트 완료
  const completeSet = () => {
    const next = completedSets + 1;

    setCompletedSets(next);
    setPaused(false);

    // 마지막 세트가 아니면 자동 휴식
    if (next < totalSets) {
      setSeconds(duration);
    } else {
      setSeconds(0);
    }
  };

  // 휴식 건너뛰기
  const skipRest = () => {
    setSeconds(0);
    setPaused(false);
  };

  // 전체 운동 초기화
  const resetTimer = () => {
    setCompletedSets(0);
    setSeconds(0);
    setPaused(false);
  };

  // 타이머에 표시할 시간
  const displaySeconds = finished
    ? 0
    : resting
      ? seconds
      : duration;

  // 분과 초 계산
  const minutes = Math.floor(displaySeconds / 60);
  const remainingSeconds = displaySeconds % 60;

  // 휴식 시간 진행률
  const progress = (displaySeconds / duration) * 100;

  return (
    <div className="bg-white border border-line rounded-[14px] p-5 text-ink lg:flex lg:flex-col">

      <h2 className="text-lg font-bold">
        운동 세트 타이머
      </h2>

      <p className="text-sm text-gray-500 mt-1 mb-5">
        세트별 운동 및 휴식 관리
      </p>

      {/* 운동 설정 */}
      <div className="grid grid-cols-2 gap-3 mb-5">

        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-2">
            목표 세트 수
          </label>

          <select
            value={totalSets}
            disabled={completedSets > 0}
            onChange={e => setTotalSets(Number(e.target.value))}
            className="w-full h-10 border border-line rounded-[10px] px-3 bg-surface disabled:opacity-60"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(set => (
              <option key={set} value={set}>
                {set}세트
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-2">
            세트 간 휴식
          </label>

          <select
            value={duration}
            disabled={resting}
            onChange={e => setDuration(Number(e.target.value))}
            className="w-full h-10 border border-line rounded-[10px] px-3 bg-surface disabled:opacity-60"
          >
            {[30, 60, 90, 120].map(time => (
              <option key={time} value={time}>
                {time}초
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* 세트 진행 현황 */}
      <div className="flex justify-between items-center mb-2">
        <p className="text-sm font-bold">
          세트 진행 현황
        </p>

        <p className="text-primary font-extrabold">
          {completedSets} / {totalSets}
        </p>
      </div>

      {/* 세트 진행률 표시 */}
      <div className="flex gap-1 mb-6">
        {Array.from({ length: totalSets }).map((_, index) => (
          <div
            key={index}
            className={`flex-1 h-2 rounded-full ${
              index < completedSets
                ? "bg-primary"
                : "bg-line"
            }`}
          />
        ))}
      </div>

      {/* 원형 타이머 */}
      <div
        className="w-40 h-40 sm:w-52 sm:h-52 mx-auto rounded-full flex items-center justify-center mb-6"
        style={{
          background: `conic-gradient(
            #FF5A36 ${progress}%,
            #F4F5F7 0
          )`
        }}
      >

        <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-white flex flex-col items-center justify-center">

          <p className="text-xs font-bold text-gray-500">
            {finished
              ? "WORKOUT COMPLETE"
              : resting
                ? "REST TIME"
                : `SET ${completedSets + 1} / ${totalSets}`}
          </p>

          <p className="text-4xl font-extrabold tabular-nums mt-2">
            {finished
              ? "✓"
              : `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`}
          </p>

          <p className="text-xs text-gray-500 mt-2">
            {finished
              ? "운동 완료"
              : resting
                ? paused
                  ? "일시정지"
                  : "휴식 중"
                : "운동 진행 중"}
          </p>

        </div>
      </div>

      {/* PC 화면에서 버튼 하단 정렬 */}
      <div className="lg:mt-auto">

        {/* 세트 완료 버튼 */}
        {!resting && !finished && (
          <button
            type="button"
            onClick={completeSet}
            className="w-full h-11 bg-primary hover:bg-primary-dark text-ink rounded-[10px] text-sm font-bold"
          >
            {completedSets + 1}세트 완료
          </button>
        )}

        {/* 휴식 중 버튼 */}
        {resting && (
          <div className="grid grid-cols-2 gap-2">

            <button
              type="button"
              onClick={() => setPaused(!paused)}
              className="bg-ink text-white h-11 rounded-[10px] text-sm font-bold"
            >
              {paused ? "휴식 재개" : "일시정지"}
            </button>

            <button
              type="button"
              onClick={skipRest}
              className="border border-line h-11 rounded-[10px] text-sm font-bold"
            >
              휴식 건너뛰기
            </button>

          </div>
        )}

        {/* 전체 운동 완료 */}
        {finished && (
          <div className="bg-primary-soft p-4 rounded-[10px] text-center">
            <p className="text-3xl">🏆</p>

            <p className="font-bold mt-2">
              모든 세트를 완료했습니다!
            </p>

            <p className="text-sm text-gray-500 mt-1">
              총 {completedSets}세트 운동 완료
            </p>
          </div>
        )}

        {/* 초기화 */}
        <button
          type="button"
          onClick={resetTimer}
          className="w-full h-10 mt-2 border border-line rounded-[10px] text-sm font-semibold hover:bg-surface"
        >
          운동 초기화
        </button>

      </div>

    </div>
  );
}

export default WorkoutTimer;
