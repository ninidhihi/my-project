import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Wallet,
  User,
  LogOut,
  PiggyBank,
  Target,
  TrendingUp,
  LineChart
} from "lucide-react";

export default function Sidebar({ collapsed }) {
  const UserType = localStorage.getItem("UserType");
  const linkClass = ({ isActive }) =>
    `
    flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
    ${
      isActive
        ? "bg-teal-100 text-teal-800 font-semibold shadow-sm border-l-4 border-teal-600"
        : "text-gray-700 dark:text-gray-500 hover:bg-teal-50 hover:text-teal-700"
    }
    `;

  return (
    <aside
      className={`min-h-screen bg-white border-r transition-all duration-300
        ${collapsed ? "w-30 px-4" : "w-72 px-4"}
      `}
    >
      {/* Logo */}
      {!collapsed && (  
        <div className="flex center mb-4 mt-5">
          <h1 className="text-2xl font-bold text-teal-700 mb-8 text-center">
            KharchaGuru
          </h1>
        </div>
      )}

      {/* Navigation */}
      <nav className="space-y-2">
        <NavLink to="/dashboard" end className={linkClass}>
          <LayoutDashboard size={20} />
          {!collapsed && <span>Dashboard</span>}
        </NavLink>

        <NavLink to="/dashboard/expenses" className={linkClass}>
          <Wallet size={20} />
          {!collapsed && <span>Expenses</span>}
        </NavLink>

        <NavLink to="/dashboard/budgets" className={linkClass}>
          <Target size={20} />
          {!collapsed && <span>Budget</span>}
        </NavLink>

        <NavLink to="/dashboard/savings" className={linkClass}>
          <PiggyBank size={20} />
          {!collapsed && <span>Saving Goals</span>}
        </NavLink>

          {UserType === "Working Professional" && (
          <>
            <NavLink to="/dashboard/tax" className={linkClass}>
              <TrendingUp size={20} />
              {!collapsed && <span>Tax Estimation</span>}
            </NavLink>

            <NavLink to="/dashboard/investments" className={linkClass}>
              <LineChart size={20} />
              {!collapsed && <span>Investment Recommendation</span>}
            </NavLink>
          </>
        )}


        <NavLink to="/dashboard/profile" className={linkClass}>
          <User size={20} />
          {!collapsed && <span>Profile</span>}
        </NavLink>
      </nav>

      {/* Logout */}
      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
        className="mt-10 flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg w-full"
      >
        <LogOut size={20} />
        {!collapsed && <span>Logout</span>}
      </button>
    </aside>
  );
}
