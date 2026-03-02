import { Link } from "react-router-dom";
import { useState } from "react";
import { FiCalendar, FiClock, FiList, FiSettings, FiLogOut, FiMenu, FiX } from "react-icons/fi";

export default function PatientSidebar() {
  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <>
      {/* Top Bar */}
      <div className="md:hidden flex items-center bg-blue-700 text-white px-4 py-3">
        <button onClick={() => setOpen(true)} className="text-2xl">
          <FiMenu />
        </button>
        <h1 className="ml-4 text-lg font-bold">Patient Portal</h1>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:static top-0 left-0 z-50 h-screen w-64 bg-blue-700 text-white flex flex-col py-6 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex items-center justify-between px-6 mb-8">
          <h1 className="text-2xl font-bold">Patient Portal</h1>
          <button onClick={() => setOpen(false)} className="md:hidden text-2xl">
            <FiX />
          </button>
        </div>

        <nav className="flex flex-col gap-2 px-4">
          <Item to="/patient/book" text="Book Appointment" icon={<FiCalendar />} onClick={() => setOpen(false)} />
          <Item to="/patient/schedule" text="My Schedule" icon={<FiClock />} onClick={() => setOpen(false)} />
          <Item to="/patient/history" text="History" icon={<FiList />} onClick={() => setOpen(false)} />
          <Item to="/patient/settings" text="Settings" icon={<FiSettings />} onClick={() => setOpen(false)} />

          <button
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-red-600 mt-6"
          >
            <FiLogOut /> Logout
          </button>
        </nav>
      </div>
    </>
  );
}

function Item({ to, text, icon, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600"
    >
      {icon}
      {text}
    </Link>
  );
}