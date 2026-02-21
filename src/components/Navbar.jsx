import { Bell, User, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ onToggle }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <header className="h-16 bg-white border-b shadow-sm">
      <div className="h-full px-6 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-4">
          <button
            onClick={onToggle}
            className="p-2 rounded-md hover:bg-gray-100 transition"
          >
            <Menu size={22} />
          </button>

          <h1 className="text-xl font-semibold text-gray-800">
            KharchaGuru
          </h1>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-5">
          <button className="p-2 rounded-full hover:bg-gray-100 transition">
            <Bell size={20} className="text-gray-600" />
          </button>

          <button
            onClick={() => navigate("/dashboard/profile")}
            className="flex items-center gap-2 font-medium text-gray-700 hover:text-teal-600"
          >
            <User size={20} />
            <span className="hidden sm:inline">Profile</span>
          </button>

          <button
            onClick={handleLogout}
            className="text-red-600 font-semibold hover:underline"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
