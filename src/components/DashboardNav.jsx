import {
  Target,
  Timer,
  ClipboardList,
  Trophy,
} from "lucide-react";

// 모바일 대시보드 메뉴 목록
const menus = [
  { id: "goal", label: "운동 목표", Icon: Target },
  { id: "timer", label: "타이머", Icon: Timer },
  { id: "record", label: "운동 기록", Icon: ClipboardList },
  { id: "badge", label: "배지", Icon: Trophy },
];

function DashboardNav({ activeTab, onTabChange }) {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-line pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-4">

        {menus.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onTabChange(id)}
            aria-pressed={activeTab === id}
            className={`flex flex-col items-center justify-center gap-1 py-3 m-1 rounded-xl ${
              activeTab === id
                ? "bg-primary-soft text-primary font-bold"
                : "text-gray-500"
            }`}
          >
            <Icon size={23} />
            <span className="text-xs">{label}</span>
          </button>
        ))}

      </div>
    </nav>
  );
}

export default DashboardNav;
