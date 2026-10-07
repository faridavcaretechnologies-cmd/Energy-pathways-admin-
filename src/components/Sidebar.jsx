import { FiHome } from "react-icons/fi";
import { useSidebar } from "../context/sidebarContext";
const Sidebar = () => {
  const { collapsed } = useSidebar();
  return (
    <aside className={`fixed top-0 left-0 z-50 h-screen overflow-hidden bg-[#111827] text-[#D1D5DB] transition-all duration-300 ${collapsed ? "w-0 lg:w-[70px]" : "w-[250px]"}`}>
      <div className="flex items-center gap-[10px] h-[64px] px-[15px] border-b-[1px] border-[#1F2937] text-white font-bold text-[18px] whitespace-nowrap">
        <span className="flex items-center justify-center w-[36px] h-[36px] shrink-0 rounded-lg bg-[#E1251B]">V</span>
        {!collapsed && <span>VCare Admin</span>}
      </div>
      <nav className="p-3">
        <button className="flex items-center gap-3 w-full px-3 py-[10px] rounded-lg bg-[#E1251B] text-white lg:text-[14px] text-[12px] whitespace-nowrap">
          <FiHome className="text-[18px] shrink-0" />
          {!collapsed && <span>Dashboard</span>}
        </button>
      </nav>
    </aside>
  );
};
export default Sidebar;
