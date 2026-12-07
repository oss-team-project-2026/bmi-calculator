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
      setSeconds(prev => Math.max(0, prev - 1));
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

  return (
    <div>
      <h2>운동 휴식 타이머</h2>

      <p>{seconds}초</p>

      <button onClick={() => selectTime(30)}>30초</button>
      <button onClick={() => selectTime(60)}>60초</button>
      <button onClick={() => selectTime(90)}>90초</button>

      <button
        onClick={() => setRunning(true)}
        disabled={running || seconds === 0}
      >
        시작
      </button>

      <button onClick={() => setRunning(false)}>
        정지
      </button>

      <button onClick={resetTimer}>
        초기화
      </button>

      {seconds === 0 && (
        <p>휴식 완료! 다음 세트를 시작하세요.</p>
      )}
    </div>
  );
}

export default WorkoutTimer;
