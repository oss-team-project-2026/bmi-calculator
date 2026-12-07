import { useState } from "react";

function WorkoutTimer() {
  return (
  <div>
    <h2>운동 휴식 타이머</h2>

    <p>{seconds}초</p>

    <button onClick={() => selectTime(30)}>30초</button>
    <button onClick={() => selectTime(60)}>60초</button>
    <button onClick={() => selectTime(90)}>90초</button>
  </div>
);
}

// 휴식 시간 상태
const [duration, setDuration] = useState(60);
const [seconds, setSeconds] = useState(60);

// 휴식 시간 선택
const selectTime = (time) => {
  setDuration(time);
  setSeconds(time);
};

export default WorkoutTimer;