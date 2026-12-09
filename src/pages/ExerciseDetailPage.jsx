
import { useState, useEffect } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

const API_BASE_URL = "https://oss.exercisedb.dev/api/v1";

// 운동 상세 페이지
const ExerciseDetailPage = () => {
  const { exerciseId } = useParams();
  const location = useLocation();

  // 검색 페이지에서 전달받은 운동 데이터
  const selectedExercise = location.state?.exercise;

  const [exercise, setExercise] = useState(selectedExercise || null);
  const [error, setError] = useState("");

  // 운동 데이터가 없으면 API에서 다시 조회
  useEffect(() => {
    if (selectedExercise) {
      setExercise(selectedExercise);
      setError("");
      return;
    }

    const controller = new AbortController();

    const loadExercise = async () => {
      setExercise(null);
      setError("");

      try {
        const response = await fetch(
          `${API_BASE_URL}/exercises/${encodeURIComponent(exerciseId)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("운동 정보를 불러올 수 없습니다.");
        }

        const data = await response.json();

        if (!data.data || !data.data.name) {
          throw new Error("운동 정보가 없습니다.");
        }

        setExercise(data.data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      }
    };

    loadExercise();

    return () => controller.abort();
  }, [exerciseId, selectedExercise]);

  // 배열 형태의 운동 정보를 문자열로 변환
  const formatList = (items) => {
    if (Array.isArray(items)) {
      return items.length > 0 ? items.join(", ") : "정보 없음";
    }

    return items || "정보 없음";
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6">

      {/* 운동 검색으로 돌아가기 */}
      <Link
        to="/exercises"
        className="inline-block text-sm text-gray-500 hover:text-primary mb-5"
      >
        ← 운동 목록으로 돌아가기
      </Link>

      {/* 로딩 및 오류 처리 */}
      {error && (
        <p className="bg-white border border-line rounded-xl p-5 text-red-600">
          {error}
        </p>
      )}

      {!exercise && !error && (
        <p className="text-gray-500">
          운동 정보를 불러오는 중...
        </p>
      )}

      {exercise && (
        <div className="bg-white border border-line rounded-xl p-5 sm:p-8">

          {/* 운동 이름 */}
          <h1 className="text-2xl sm:text-3xl font-bold capitalize">
            {exercise.name}
          </h1>

          <div className="flex flex-wrap gap-2 mt-3">
            <span className="bg-primary-soft text-primary px-3 py-1 rounded-lg text-sm">
              {formatList(exercise.bodyParts || exercise.bodyPart)}
            </span>

            <span className="bg-surface text-gray-600 px-3 py-1 rounded-lg text-sm">
              {formatList(exercise.equipments || exercise.equipment)}
            </span>
          </div>

          {/* 운동 GIF 및 근육 정보 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

            <div className="bg-surface border border-line rounded-xl p-4 flex items-center justify-center">

              {exercise.gifUrl || exercise.imageUrl ? (
                <img
                  src={exercise.gifUrl || exercise.imageUrl}
                  alt={exercise.name}
                  className="w-full max-w-[360px] h-72 object-contain"
                />
              ) : (
                <p className="text-gray-500">
                  운동 이미지가 없습니다.
                </p>
              )}

            </div>

            <div className="space-y-5">

              <div>
                <h2 className="font-bold mb-2">
                  주요 자극 근육
                </h2>
                <p className="text-gray-600 capitalize">
                  {formatList(exercise.targetMuscles || exercise.target)}
                </p>
              </div>

              <div className="border-t border-line pt-5">
                <h2 className="font-bold mb-2">
                  보조 자극 근육
                </h2>
                <p className="text-gray-600 capitalize">
                  {formatList(exercise.secondaryMuscles)}
                </p>
              </div>

              <div className="border-t border-line pt-5">
                <h2 className="font-bold mb-2">
                  사용 장비
                </h2>
                <p className="text-gray-600 capitalize">
                  {formatList(exercise.equipments || exercise.equipment)}
                </p>
              </div>

            </div>
          </div>

          {/* 단계별 운동 방법 */}
          <div className="mt-8 border-t border-line pt-6">

            <h2 className="text-xl font-bold mb-4">
              운동 방법
            </h2>

            {Array.isArray(exercise.instructions) &&
            exercise.instructions.length > 0 ? (
              <div className="space-y-3">

                {exercise.instructions.map((instruction, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 bg-surface rounded-lg p-4"
                  >
                    <span className="shrink-0 w-7 h-7 bg-primary-soft text-primary rounded-lg flex items-center justify-center font-bold">
                      {index + 1}
                    </span>

                    <p className="text-sm text-gray-700 leading-relaxed">
                      {instruction}
                    </p>
                  </div>
                ))}

              </div>
            ) : (
              <p className="text-gray-500">
                운동 방법 정보가 없습니다.
              </p>
            )}

          </div>

          {/* 운동 기록 기능 연결 */}
          <Link
            to="/dashboard#workout-log"
            state={{ exerciseName: exercise.name }}
            className="mt-8 w-full flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-bold rounded-xl py-3 transition"
          >
            운동 기록하기 
          </Link>

          <p className="text-xs text-gray-400 mt-4 text-right">
            Exercise data powered by ExerciseDB (AscendAPI)
          </p>

        </div>
      )}

    </div>
  );
};

export default ExerciseDetailPage;
