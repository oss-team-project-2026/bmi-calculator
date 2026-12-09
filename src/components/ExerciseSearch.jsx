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
// 신체 부위별로 운동이 한쪽에 몰리지 않고 고루 섞이도록 번갈아 배치하는 함수
const distributeByBodyPart = (list) => {
  if (!Array.isArray(list) || list.length === 0) return [];
  const targetParts = BODY_PART_FILTERS.map((p) => p.value).filter((v) => v !== "all");
  const buckets = new Map(targetParts.map((part) => [part, []]));
  const others = [];
  const usedIds = new Set();
  // 각 운동을 대표 신체 부위 버킷에 분류
  for (const item of list) {
    const id = item.exerciseId || item.id || item.name;
    const rawParts = Array.isArray(item.bodyParts)
      ? item.bodyParts
      : item.bodyPart
      ? [item.bodyPart]
      : [];
    const normalized = rawParts.map((p) => String(p).toLowerCase());
    // [수정] 부분 일치: "legs"가 "upper legs", "lower legs"와 모두 매칭되도록
    const matchedPart = targetParts.find((part) =>
      normalized.some((p) => p.includes(part))
    );
    if (matchedPart) {
      buckets.get(matchedPart).push({ item, id });
    } else {
      others.push({ item, id });
    }
  }
  const balanced = [];
  let addedInRound = true;
  // 라운드 로빈 방식으로 각 부위에서 1개씩 번갈아 꺼내며 중복 제거
  while (addedInRound) {
    addedInRound = false;
    for (const part of targetParts) {
      const queue = buckets.get(part);
      while (queue.length > 0) {
        const nextEntry = queue.shift();
        if (!usedIds.has(nextEntry.id)) {
          usedIds.add(nextEntry.id);
          balanced.push(nextEntry.item);
          addedInRound = true;
          break;
        }
      }
    }
  }
  // 그 외 부위/기타 항목도 중복 없이 뒤에 이어 붙임
  for (const entry of others) {
    if (!usedIds.has(entry.id)) {
      usedIds.add(entry.id);
      balanced.push(entry.item);
    }
  }
  return balanced;
};
const ExerciseSearch = () => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedBodyPart, setSelectedBodyPart] = useState("all");
  // 서버 검색 상태
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  // [수정] 검색 전용 에러 (초기 로딩 에러와 분리 → 검색 실패해도 검색창 유지)
  const [searchError, setSearchError] = useState("");
  // 초기 마운트 시 기본 운동 목록(25개) 1회 조회
  useEffect(() => {
    const controller = new AbortController();
    const loadInitialExercises = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`${API_BASE_URL}/exercises?limit=25&offset=0`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`API 요청 실패 (상태 코드: ${response.status})`);
        }
        const data = await response.json();
        const pageItems = Array.isArray(data?.data) ? data.data : [];
        setExercises(distributeByBodyPart(pageItems));
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message || "운동 목록을 불러오는 중 문제가 발생했습니다.");
      } finally {
        setLoading(false);
      }
    };
    loadInitialExercises();
    return () => controller.abort();
  }, []);
  // 검색어 입력 시 서버 검색 엔드포인트 호출 (350ms 디바운스)
  useEffect(() => {
    const trimmed = searchKeyword.trim();
    if (!trimmed) {
      setSearchResults([]);
      setSearching(false);
      setSearchError(""); // [수정] 검색어를 지우면 검색 에러도 초기화
      return;
    }
    const controller = new AbortController();
    const timerId = setTimeout(async () => {
      setSearching(true);
      setSearchError(""); // [수정] error → searchError
      try {
        const response = await fetch(
          `${API_BASE_URL}/exercises/search?search=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error(`검색 요청 실패 (상태 코드: ${response.status})`);
        }
        const data = await response.json();
        const list = Array.isArray(data?.data) ? data.data : [];
        setSearchResults(list);
      } catch (err) {
        if (err.name === "AbortError") return;
        setSearchError(err.message || "운동 검색 중 문제가 발생했습니다."); // [수정] error → searchError
      } finally {
        setSearching(false);
      }
    }, 350);
    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [searchKeyword]);
  const hasSearchKeyword = searchKeyword.trim().length > 0;
  const sourceList = hasSearchKeyword ? searchResults : exercises;
  const filteredExercises = sourceList.filter((item) => {
    const rawParts = Array.isArray(item.bodyParts)
      ? item.bodyParts
      : item.bodyPart
      ? [item.bodyPart]
      : [];
    const normalizedParts = rawParts.map((part) => String(part).toLowerCase());
    // [수정] 부분 일치: "upper legs".includes("legs") → true
    return (
      selectedBodyPart === "all" ||
      normalizedParts.some((part) => part.includes(selectedBodyPart))
    );
  });
  // 필터링된 목록에서 메이저 운동을 앞쪽에 우선 노출하도록 정렬
  const prioritizedExercises = [...filteredExercises].sort((a, b) => {
    const nameA = (a.name || "").toLowerCase();
    const nameB = (b.name || "").toLowerCase();
    const isMajorA = MAJOR_EXERCISE_KEYWORDS.some((kw) => nameA.includes(kw)) ? 0 : 1;
    const isMajorB = MAJOR_EXERCISE_KEYWORDS.some((kw) => nameB.includes(kw)) ? 0 : 1;
    return isMajorA - isMajorB;
  });
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">운동 검색</h2>
      {loading && <p className="text-gray-600">운동 데이터를 불러오는 중...</p>}
      {!loading && error && (
        <p className="text-red-600 font-medium">오류: {error}</p>
      )}
      {!loading && !error && (
        <div className="space-y-4">
          <div>
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="운동 이름 검색 (예: push up, squat, curl)..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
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
          {searching && (
            <p className="text-sm text-gray-500">전체 운동 데이터에서 검색 중...</p>
          )}
          {/* [수정] 검색 에러는 검색창 아래에 표시 */}
          {searchError && <p className="text-sm text-red-600">{searchError}</p>}
          <p className="text-sm text-gray-600">
            {hasSearchKeyword
              ? `검색 결과: ${prioritizedExercises.length}개`
              : `표시 중: ${prioritizedExercises.length}개`}
          </p>
          {prioritizedExercises.length === 0 ? (
            <p className="text-gray-500 py-4">조건에 맞는 운동이 없습니다.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {prioritizedExercises.map((item, idx) => {
                const gifSrc = item.gifUrl || item.imageUrl || "";
                const bodyPartText = Array.isArray(item.bodyParts)
                  ? item.bodyParts.join(", ")
                  : item.bodyPart || "기타";
                const equipmentText = Array.isArray(item.equipments)
                  ? item.equipments.join(", ")
                  : item.equipment || "";
                return (
                  <article
                    key={item.exerciseId || item.id || idx}
                    className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col justify-between gap-3 shadow-sm hover:shadow-md transition"
                  >
                    <div className="space-y-2.5">
                      {gifSrc && (
                        <div className="w-full h-44 bg-white rounded-lg overflow-hidden border border-gray-200 flex items-center justify-center">
                          <img
                            src={gifSrc}
                            alt={item.name || "운동 동작"}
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
                      {Array.isArray(item.instructions) && item.instructions.length > 0 && (
                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                          {item.instructions[0]}
                        </p>
                      )}
                    </div>
                    {/* 운동 상세 페이지 연결 */}
                    {(item.exerciseId || item.id) && (
                      <Link
                        to={`/exercises/${encodeURIComponent(item.exerciseId || item.id)}`}
                        state={{ exercise: item }}
                        className="w-full border border-line bg-white hover:border-primary hover:text-primary text-center py-2.5 rounded-lg text-sm font-bold transition"
                      >
                        운동 상세보기 
                      </Link>
                    )}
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