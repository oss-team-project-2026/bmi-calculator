import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

// 공통 레이아웃: 모든 페이지 위에 Navbar를 보여주고,
// 아래 <Outlet /> 자리에 현재 주소에 맞는 페이지를 표시
const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
