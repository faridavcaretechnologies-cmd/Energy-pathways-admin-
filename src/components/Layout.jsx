import Sidebar from "./Sidebar";
import Header from "./Header";
import { useSidebar } from "../context/sidebarContext";
const Layout = ({ children }) => {
  const { collapsed, closeSidebar } = useSidebar();
  return (
    <div className="min-h-screen bg-[#F4F6FA]">
      <Sidebar />
      {!collapsed && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={closeSidebar} />}
      <div className={`transition-all duration-300 ${collapsed ? "lg:ml-[70px]" : "lg:ml-[250px]"}`}>
        <Header />
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
};
export default Layout;
