import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const API_BASE_URL = "https://oss.exercisedb.dev/api/v1";

const BODY_PART_FILTERS = [
  { value: "all", label: "전체" },
  { value: "chest", label: "가슴" },
  { value: "back", label: "등" },
  { value: "legs", label: "하체" },
  { value: "shoulders", label: "어깨" },
  { value: "upper arms", label: "팔" },
  { value: "waist", label: "복부/코어" },
];

const MAJOR_EXERCISE_KEYWORDS = [
  "push up",
  "squat",
  "bench press",
  "pull up",
  "chin up",
  "plank",
  "deadlift",
  "lunge",
  "row",
  "shoulder press",
  "lat pulldown",
  "bicep curl",
  "tricep",
  "crunch",
  "dip",
];

// 로딩 중에 보여줄 회색 카드 (animate-pulse로 깜빡임)
const SkeletonCard = () => (
  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3 animate-pulse">
    <div className="w-full h-44 bg-gray-200 rounded-lg" />
    <div className="h-4 w-3/4 bg-gray-200 rounded" />
    <div className="flex gap-1.5">
      <div className="h-6 w-20 bg-gray-200 rounded-full" />
      <div className="h-6 w-16 bg-gray-200 rounded-full" />
    </div>
    <div className="h-3 w-full bg-gray-200 rounded" />
    <div className="h-10 w-full bg-gray-200 rounded-lg" />
  </div>
);

// 스켈레톤 카드 6개를 실제 카드와 같은 그리드로 배치
const SkeletonGrid = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {[1, 2, 3, 4, 5, 6].map((n) => (
      <SkeletonCard key={n} />
    ))}
  </div>
);

// 운동의 부위 목록을 소문자 배열로 반환
const getBodyParts = (item) =>
  (item.bodyParts || []).map((part) => part.toLowerCase());

const ExerciseSearch = () => {
  // 기본 목록 상태
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 검색·필터 상태
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedBodyPart, setSelectedBodyPart] = useState("all");
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState(""); // 검색 실패해도 검색창은 유지

  // 처음 화면에 들어왔을 때 기본 운동 목록(25개) 한 번 불러오기
  useEffect(() => {
    const controller = new AbortController();

    const loadInitialExercises = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/exercises?limit=25&offset=0`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`API 요청 실패 (상태 코드: ${response.status})`);
        }
        const data = await response.json();
        setExercises(Array.isArray(data?.data) ? data.data : []);
      } catch (err) {
        if (err.name === "AbortError") return; // 취소된 요청은 에러 아님
        setError(err.message || "운동 목록을 불러오는 중 문제가 발생했습니다.");
      } finally {
        setLoading(false); // 성공·실패 상관없이 로딩 종료
      }
    };

    loadInitialExercises();
    return () => controller.abort(); // 페이지를 떠나면 요청 취소
  }, []);

  // 검색어가 바뀌면 350ms 기다렸다가 서버 검색 (디바운스)
  useEffect(() => {
    const trimmed = searchKeyword.trim();
    if (!trimmed) {
      setSearchResults([]);
      setSearching(false);
      setSearchError("");
      return;
    }

    // 입력하자마자 검색 중 상태로 바꿔서, 350ms 기다리는 동안에도 스켈레톤 표시
    setSearching(true);
    setSearchError("");

    const controller = new AbortController();
    const timerId = setTimeout(async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/exercises/search?search=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error(`검색 요청 실패 (상태 코드: ${response.status})`);
        }
        const data = await response.json();
        setSearchResults(Array.isArray(data?.data) ? data.data : []);
      } catch (err) {
        if (err.name === "AbortError") return;
        setSearchError(err.message || "운동 검색 중 문제가 발생했습니다.");
      } finally {
        // 취소된 요청이 다음 검색의 로딩 상태를 끄지 않도록 확인
        if (!controller.signal.aborted) setSearching(false);
      }
    }, 350);

    // 다음 입력이 오면: 대기 중인 타이머 취소 + 진행 중인 요청 취소
    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [searchKeyword]);

  // 아래 값들은 state가 아니라 렌더링마다 계산
  const hasSearchKeyword = searchKeyword.trim().length > 0;
  const sourceList = hasSearchKeyword ? searchResults : exercises;

  // 부위 필터: "upper legs".includes("legs") 처럼 부분 일치
  const filteredExercises = sourceList.filter(
    (item) =>
      selectedBodyPart === "all" ||
      getBodyParts(item).some((part) => part.includes(selectedBodyPart))
  );

  // 주요 운동을 앞쪽으로 정렬 (sort는 원본을 바꾸므로 복사본 사용)
  const isMajor = (item) =>
    MAJOR_EXERCISE_KEYWORDS.some((kw) => item.name.toLowerCase().includes(kw));
  const prioritizedExercises = [...filteredExercises].sort(
    (a, b) => (isMajor(a) ? 0 : 1) - (isMajor(b) ? 0 : 1)
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">운동 검색</h2>

      {loading && (
        <div className="space-y-4">
          <p className="text-sm text-gray-500">운동 데이터를 불러오는 중...</p>
          <SkeletonGrid />
        </div>
      )}

      {!loading && error && (
        <p className="text-red-600 font-medium">오류: {error}</p>
      )}

      {!loading && !error && (
        <div className="space-y-4">
          <input
            type="text"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            placeholder="운동 이름 검색 (예: push up, squat, curl)..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
          />

          <div className="flex flex-wrap gap-2">
            {BODY_PART_FILTERS.map((part) => (
              <button
                key={part.value}
                type="button"
                onClick={() => setSelectedBodyPart(part.value)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition ${
                  selectedBodyPart === part.value
                    ? "bg-ink text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {part.label}
              </button>
            ))}
          </div>

          {searchError && <p className="text-sm text-red-600">{searchError}</p>}

          <p className="text-sm text-gray-600">
            {searching
              ? "전체 운동 데이터에서 검색 중..."
              : `${hasSearchKeyword ? "검색 결과" : "표시 중"}: ${prioritizedExercises.length}개`}
          </p>

          {searching ? (
            <SkeletonGrid />
          ) : prioritizedExercises.length === 0 ? (
            <p className="text-gray-500 py-4">조건에 맞는 운동이 없습니다.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {prioritizedExercises.map((item) => {
                const bodyPartText = (item.bodyParts || []).join(", ") || "기타";
                const equipmentText = (item.equipments || []).join(", ");

                return (
                  <article
                    key={item.exerciseId}
                    className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col justify-between gap-3 shadow-sm hover:shadow-md transition"
                  >
                    <div className="space-y-2.5">
                      {item.gifUrl && (
                        <div className="w-full h-44 bg-white rounded-lg overflow-hidden border border-gray-200 flex items-center justify-center">
                          <img
                            src={item.gifUrl}
                            alt={item.name}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}

                      <h3 className="font-bold text-gray-900 text-base leading-snug capitalize">
                        {item.name}
                      </h3>

                      <div className="flex flex-wrap gap-1.5 text-xs">
                        <span className="px-2.5 py-1 rounded-full bg-primary-soft text-primary font-semibold">
                          부위: {bodyPartText}
                        </span>
                        {equipmentText && (
                          <span className="px-2.5 py-1 rounded-full bg-gray-200 text-gray-700 font-medium">
                            장비: {equipmentText}
                          </span>
                        )}
                      </div>

                      {item.instructions?.length > 0 && (
                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                          {item.instructions[0]}
                        </p>
                      )}
                    </div>

                    {/* 상세 페이지로 이동: 주소에 id, state로 카드 데이터 전달 */}
                    <Link
                      to={`/exercises/${encodeURIComponent(item.exerciseId)}`}
                      state={{ exercise: item }}
                      className="w-full border border-line bg-white hover:border-primary hover:text-primary text-center py-2.5 rounded-lg text-sm font-bold transition"
                    >
                      운동 상세보기
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      <p className="text-xs text-gray-400 mt-6 text-right">
        Exercise data powered by ExerciseDB (AscendAPI)
      </p>
    </div>
  );
};

export default ExerciseSearch;
