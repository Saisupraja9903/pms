import { Link } from "react-router-dom";
import { FiHome, FiUsers, FiCalendar, FiUser, FiCreditCard, FiBarChart2 } from "react-icons/fi";

export default function Sidebar() {
  return (
    <div className="w-64 bg-[#1e293b] text-white flex flex-col py-6 space-y-6 h-screen">

      {/* LOGO */}
      <div className="flex items-center space-x-3 px-6">
        <div className="p-4 rounded-2xl">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
            <path d="M3 12h3l2 5 4-14 3 9h4" />
            <circle cx="19" cy="12" r="2" />
          </svg>
        </div>
        <span className="text-2xl font-bold tracking-wide">PMS</span>
      </div>

      {/* NAVIGATION */}
      <nav className="flex flex-col space-y-1 px-3">

        <SidebarItem icon={<FiHome />} text="Dashboard" to="/" />
        <SidebarItem icon={<FiUsers />} text="Patients" to="/patients" />
        <SidebarItem icon={<FiCalendar />} text="Appointments" to="/appointments" />
        <SidebarItem icon={<FiUser />} text="Doctor" to="/doctor" />
        <SidebarItem icon={<FiCreditCard />} text="Billing" to="/billing" />
        <SidebarItem icon={<FiBarChart2 />} text="Reports" to="/reports" />

        {/* LOGOUT BUTTON */}
        <SidebarItem 
          icon={<FiUser />} 
          text="Logout" 
          logout={true}
        />
      </nav>
    </div>
  );
}

function SidebarItem({ icon, text, to, logout }) {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div>
      {logout ? (
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 px-5 py-3 rounded-lg 
                     bg-red-600 text-white hover:bg-red-700 transition w-full"
        >
          <span className="text-lg">{icon}</span>
          <span>{text}</span>
        </button>
      ) : (
        <Link
          to={to}
          className="flex items-center space-x-3 px-5 py-3 rounded-lg 
                     text-gray-300 hover:bg-[#334155] hover:text-white transition"
        >
          <span className="text-lg">{icon}</span>
          <span>{text}</span>
        </Link>
      )}
    </div>
  );
}
