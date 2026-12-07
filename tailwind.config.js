/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // FitUp 디자인 토큰 (key color: 오렌지)
      colors: {
        primary: {
          DEFAULT: "#FF5A36", // bg-primary, text-primary
          dark: "#EC4520", // hover:bg-primary-dark
          soft: "#FFF0EB", // bg-primary-soft (태그, 배지 배경)
        },
        ink: "#111318", // 제목, 선택된 메뉴, 어두운 카드
        surface: "#F4F5F7", // 페이지 배경
        line: "#E8EAEE", // 카드 테두리
      },
    },
  },
  plugins: [],
}
