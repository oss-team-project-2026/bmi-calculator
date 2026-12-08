import { Link, NavLink } from "react-router-dom";

// 메뉴 목록 (주소, 이름)
const menus = [
  { to: "/dashboard", label: "대시보드" },
  { to: "/bmi", label: "BMI 계산" },
  { to: "/exercises", label: "운동 검색" },
];

const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-line">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* 로고: 클릭하면 랜딩(/)으로 이동 */}
        <Link to="/" className="text-xl font-extrabold text-ink">
          Fit<span className="text-primary">Up</span>
        </Link>

        <nav className="flex gap-1">
          {menus.map((menu) => (
            // NavLink: 현재 주소와 to가 같으면 isActive가 true
            <NavLink
              key={menu.to}
              to={menu.to}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-full text-sm font-semibold transition ${
                  isActive ? "bg-ink text-white" : "text-gray-500 hover:text-ink"
                }`
              }
            >
              {menu.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
