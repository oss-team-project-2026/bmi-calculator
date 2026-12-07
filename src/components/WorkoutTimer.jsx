import { useState, useEffect } from "react";

function WorkoutTimer() {
  // 휴식 시간 상태
  const [duration, setDuration] = useState(60);
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);

  // 타이머 실행 및 정지
  useEffect(() => {
    if (!running || seconds <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [running, seconds]);

  // 타이머 종료 처리
  useEffect(() => {
    if (seconds === 0) {
      setRunning(false);
    }
  }, [seconds]);

  // 휴식 시간 선택
  const selectTime = (time) => {
    setRunning(false);
    setDuration(time);
    setSeconds(time);
  };

  // 타이머 초기화
  const resetTimer = () => {
    setRunning(false);
    setSeconds(duration);
  };

  // 남은 시간 비율 계산
  const progress = (seconds / duration) * 100;

  // 분과 초 계산
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return (
    <div className="bg-white border border-[#E8EAEE] rounded-[14px] p-5 text-[#111318]">
      {/* 제목 */}
      <h2 className="text-base font-bold">운동 휴식 타이머</h2>

      <p className="text-[13px] text-[#8A8F9A] mt-1 mb-5">
        다음 세트를 준비하세요.
      </p>

      {/* 원형 타이머 */}
      <div
        className="w-40 h-40 sm:w-52 sm:h-52 rounded-full mx-auto flex items-center justify-center mb-6"
        style={{
          background: `conic-gradient(
            #FF5A36 ${progress}%,
            #F4F5F7 0
          )`,
        }}
      >
        <div className="w-36 h-36 sm:w-48 sm:h-48 bg-white rounded-full flex flex-col items-center justify-center">
          <p className="text-4xl font-extrabold tabular-nums tracking-tight text-[#111318]">
            {String(minutes).padStart(2, "0")}:
            {String(remainingSeconds).padStart(2, "0")}
          </p>

          <p className="text-xs font-semibold text-[#8A8F9A] mt-2">
            {seconds === 0 ? "휴식 완료" : running ? "휴식 중" : "대기 중"}
          </p>
        </div>
      </div>

      {/* 휴식 시간 선택 */}
      <p className="text-[11px] font-semibold tracking-wide text-[#8A8F9A] mb-2">
        REST TIME
      </p>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {[30, 60, 90].map((time) => (
          <button
            key={time}
            type="button"
            onClick={() => selectTime(time)}
            className={`h-9 rounded-full text-sm font-semibold border ${
              duration === time
                ? "bg-[#111318] text-white border-[#111318]"
                : "bg-white text-gray-600 border-[#E8EAEE]"
            }`}
          >
            {time}초
          </button>
        ))}
      </div>

      {/* 시작 버튼 */}
      <button
        type="button"
        onClick={() => setRunning(true)}
        disabled={running || seconds === 0}
        className="w-full h-11 bg-[#FF5A36] hover:bg-[#EC4520] text-white rounded-[10px] text-sm font-bold disabled:opacity-50 transition"
      >
        타이머 시작
      </button>

      {/* 정지 및 초기화 버튼 */}
      <div className="grid grid-cols-2 gap-2 mt-2">
        <button
          type="button"
          onClick={() => setRunning(false)}
          className="h-10 border border-[#E8EAEE] bg-white text-[#111318] rounded-[10px] text-sm font-bold hover:bg-[#F4F5F7]"
        >
          일시정지
        </button>

        <button
          type="button"
          onClick={resetTimer}
          className="h-10 border border-[#E8EAEE] bg-white text-[#111318] rounded-[10px] text-sm font-bold hover:bg-[#F4F5F7]"
        >
          초기화
        </button>
      </div>

      {/* 휴식 완료 메시지 */}
      {seconds === 0 && (
        <p className="mt-4 p-3 rounded-[10px] bg-[#FFF0EB] text-[#111318] text-center text-sm font-bold">
          휴식 완료! 다음 세트를 시작하세요.
        </p>
      )}
    </div>
  );
}

export default WorkoutTimer;
