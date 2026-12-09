
# Helper - 운동 및 건강 관리 서비스

## 1. Project Information

### 프로젝트 소개

Helper는 기존 BMI 계산기 오픈소스 프로젝트를 확장하여
사용자가 자신의 건강 상태와 운동 기록을 관리할 수 있도록
개발하는 웹서비스이다.

기존 프로젝트의 BMI 계산 기능을 유지하면서 운동 검색,
운동 기록 관리, 개인 운동 목표 설정 및 활동 링 보상 기능을
추가하여 사용자의 운동 관리와 동기부여를 돕고자 하였다.

### 팀원 및 담당 역할

| 이름 | 학번 | 담당 역할 |
| --- | --- | --- |
| 정요한 | 22300682 | 운동 검색, Open API 연동, 기존 UI 개선 |
| 손동현 | 22300385 | 운동 기록 CRUD, 개인 운동 목표 및 활동 링 보상 시스템 |

### 프로젝트 링크

- GitHub: https://github.com/oss-team-project-2026/bmi-calculator
- Vercel: https://bmi-calculator-4p8k3jbq0-gmtyh7-9032.vercel.app/

---

## 2. Original Open Source

본 프로젝트는 기존 BMI Calculator 오픈소스를 기반으로 개발하였다.

- Original Project: bmi-calculator
- Original Author: mifthrizky
- Repository: https://github.com/mifthrizky/bmi-calculator
- License: MIT License

기존 프로젝트의 BMI 계산 기능과 컴포넌트 구조를 활용하였으며,
운동 및 건강 관리에 필요한 기능을 추가하였다.

원본 프로젝트의 MIT License는 LICENSE 파일에 유지하였다.

---

## 3. Technology Stack

- React
- JavaScript
- Vite
- Tailwind CSS
- CSS
- localStorage
- ExerciseDB V1 API
- Git & GitHub
- Vercel

---

## 4. Installation & Run

### 1) 프로젝트 다운로드

```bash
git clone https://github.com/oss-team-project-2026/bmi-calculator.git
```

### 2) 프로젝트 폴더 이동

```bash
cd bmi-calculator
```

### 3) develop 브랜치 이동

```bash
git switch develop
```

### 4) 필요한 패키지 설치

```bash
npm install
```

### 5) 프로젝트 실행

```bash
npm run dev
```

터미널에 표시되는 Local URL로 접속하여 실행 결과를 확인한다.

### 6) 빌드

```bash
npm run build
```

---

## 5. Main Features

### F1. BMI 계산 및 기록

- 성별, 이름, 키, 몸무게, 나이 입력
- BMI 수치 계산
- BMI 결과 및 건강 상태 표시
- BMI 계산 기록 관리
- 기존 UI 및 접근성 개선

### F2. 운동 검색

- 운동 검색 화면 구성
- ExerciseDB V1 API 선정 및 호출 테스트
- 운동 이름 및 신체 부위별 검색 기능 연동 추진
- 운동 방법 및 GIF 활용 예정

### F3. 운동 기록 CRUD

- 운동 날짜, 운동 이름, 세트 수, 반복 횟수 입력
- 운동 기록 등록(Create)
- 운동 기록 조회(Read)
- 운동 기록 수정(Update)
- 운동 기록 삭제(Delete)
- 날짜별 운동 기록 조회
- localStorage를 활용한 운동 기록 저장

### F4. 개인 운동 목표 및 활동 링

- 사용자가 일일 운동 목표를 직접 설정
- 오늘의 운동 기록 수, 세트 수, 총 반복 횟수 계산
- 기존 운동 기록 CRUD 데이터와 연동
- 운동 목표에 따른 달성률 계산
- 달성률에 따른 원형 활동 링 표시
- 운동 목표 달성 조건에 따른 배지 표시

#### 활동 링 구성

| 색상 | 목표 |
| --- | --- |
| 분홍색 | 운동 기록 수 |
| 초록색 | 운동 세트 수 |
| 파란색 | 총 반복 횟수 |

#### 배지 구성

| 배지 | 획득 조건 |
| --- | --- |
| 첫 운동 | 오늘 운동 기록 1건 이상 |
| 목표 달성 | 운동 목표 중 하나 이상 달성 |
| 퍼펙트 데이 | 운동 목표 3개 모두 달성 |

---

## 6. Main Components

| 파일명 | 주요 역할 |
| --- | --- |
| App.jsx | 전체 화면 구성 및 컴포넌트 연결 |
| BMIResult.jsx | BMI 계산 결과 표시 |
| History.jsx | BMI 기록 관리 |
| GenderSelector.jsx | 성별 선택 |
| Counter.jsx | 몸무게 및 나이 입력 |
| ExerciseSearch.jsx | 운동 검색 화면 |
| WorkoutLog.jsx | 운동 기록 CRUD 및 날짜별 조회 |
| WorkoutLog.css | 운동 기록 화면 디자인 |
| ActivityGoal.jsx | 운동 목표, 활동 링 및 배지 관리 |
| ActivityGoal.css | 활동 링 및 목표 설정 화면 디자인 |

---

## 7. Open API

### ExerciseDB V1

- Provider: AscendAPI
- Documentation: https://docs.ascendapi.com/products/edb-v1/overview

운동 검색 기능을 구현하기 위해 ExerciseDB V1 API를 선정하였다.

운동 이름, 운동 부위, 사용 장비, 운동 방법 및 GIF 정보를
제공하기 때문에 프로젝트의 운동 검색 기능에 적합하다고 판단하였다.

### 주요 응답 데이터

| 데이터 | 설명 |
| --- | --- |
| exerciseId | 운동 고유 ID |
| name | 운동 이름 |
| gifUrl | 운동 동작 GIF |
| bodyParts | 운동 부위 |
| targetMuscles | 주요 사용 근육 |
| equipments | 사용 장비 |
| instructions | 운동 방법 |

---

## 8. Changes from Original Project

| 항목 | 기존 프로젝트 | 변경 프로젝트 |
| --- | --- | --- |
| BMI 계산 | 지원 | 유지 및 개선 |
| UI | 기존 UI | 한국어 UI 및 화면 개선 |
| 운동 검색 | 없음 | 운동 검색 화면 추가 |
| 운동 API | 없음 | ExerciseDB V1 선정 |
| 운동 기록 | 없음 | CRUD 기능 추가 |
| 날짜별 조회 | 없음 | 운동 기록 날짜별 조회 |
| 데이터 저장 | BMI 기록 중심 | 운동 기록 저장 추가 |
| 운동 목표 | 없음 | 개인 운동 목표 설정 |
| 활동 링 | 없음 | 목표 달성률 시각화 |
| 보상 시스템 | 없음 | 운동 목표 달성 배지 |

---

## 9. Git Collaboration

팀원별로 담당 기능을 나누고 GitHub를 활용하여 협업하였다.

### Branch Strategy

- main: 최종 배포용 브랜치
- develop: 팀원별 개발 기능 통합 브랜치
- feature: 기능별 개발 브랜치

### Collaboration Process

1. 구현할 기능에 대한 Issue 생성
2. 기능별 Branch 생성
3. 담당 기능 개발
4. 기능 단위 Commit
5. GitHub Repository에 Push
6. Pull Request 생성
7. 팀원 코드 검토 및 Merge

---

## 10. Deployment

Vercel을 활용하여 프로젝트를 배포하였다.

- Deployment URL:
  https://bmi-calculator-4p8k3jbq0-gmtyh7-9032.vercel.app/

GitHub Repository와 Vercel을 연결하여 프로젝트의 변경 사항을
배포할 수 있도록 구성하였다.

---

## 11. Future Development

- 운동 검색 API 연동 및 검색 기능 개선
- 운동 검색 결과와 운동 기록 기능 연동
- 운동 세트 타이머 기능 추가
- 개인 운동 목표 localStorage 저장
- 획득한 배지 저장 및 관리
- 경험치 및 레벨업 시스템 구현
- 모바일 화면 UI 개선

---

## 12. AI Usage

개발 과정에서 오류의 원인을 분석하고 해결 방법을 찾기 위해
AI를 활용하였다.

또한 기존 코드의 구조 분석, 기능 구현 방법 및 CSS 디자인 개선에
참고하였다. 제안받은 코드는 프로젝트 구조에 맞게 적용하고
직접 실행하여 동작 여부를 확인하는 과정을 거쳤다.

---

## 13. License

This project is based on an open-source project licensed
under the MIT License.

See the LICENSE file for more information.
