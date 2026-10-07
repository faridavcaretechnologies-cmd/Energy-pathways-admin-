import { FiMenu, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useSidebar } from "../context/sidebarContext";
const Header = () => {
  const navigate = useNavigate();
  const { toggleSidebar } = useSidebar();
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-[64px] px-4 lg:px-6 bg-white border-b-[1px] border-[#E5E7EB]">
      <button onClick={toggleSidebar} aria-label="Toggle sidebar" className="flex items-center justify-center w-[38px] h-[38px] rounded-lg border-[1px] border-[#E5E7EB] text-[18px] text-[#222222] hover:bg-[#F4F6FA]">
        <FiMenu />
      </button>
      <button onClick={handleLogout} className="flex items-center gap-[6px] h-[38px] px-3 rounded-lg border-[1px] border-[#E5E7EB] lg:text-[14px] text-[12px] text-[#222222] hover:bg-[#F4F6FA]">
        <FiLogOut />
        Logout
      </button>
    </header>
  );
};
export default Header;
