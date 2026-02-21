import { useEffect, useState } from "react";
import { User, PiggyBank, Wallet } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { fetchDashboard } from "../services/dashboardApi";

export default function Dashboard() {
  const [profileScore, setProfileScore] = useState(0);
  const [profileMsg, setProfileMsg] = useState("");

  const [budgets, setBudgets] = useState([]);
  const [goals, setGoals] = useState([]);
  const [summary, setSummary] = useState({
    total_budget: 0,
    total_expense: 0,
    total_savings: 0,
  });

  const token = localStorage.getItem("token");

  // -------- PROFILE STATUS --------
  useEffect(() => {
    fetch("http://localhost:8000/profile/status", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setProfileScore(data.score || 0);
        setProfileMsg(data.message || "");
      })
      .catch(() => {});
  }, [token]);

  // -------- DASHBOARD DATA --------
  useEffect(() => {
    if (!token) return;

    fetchDashboard(token)
      .then((data) => {
        setBudgets(data.budgets || []);
        setGoals(data.goals || []);
        setSummary({
          total_budget: data.total_budget,
          total_expense: data.total_expense,
          total_savings: data.total_savings,
        });
      })
      .catch((err) => {
        console.error("Dashboard fetch failed", err);
      });
  }, [token]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-white/30 backdrop-blur-xl p-6 rounded-2xl shadow">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="text-gray-600 font-semibold">
          Lets be financially healthy
        </p>
      </div>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Profile Completion"
          value={`${Math.round(profileScore)}%`}
          icon={<User />}
        />

        <StatCard
          title="Total Expense"
          value={`₹${summary.total_expense}`}
          icon={<Wallet />}
        />

        <StatCard
          title="Total Savings"
          value={`₹${summary.total_savings}`}
          icon={<PiggyBank />}
        />
      </div>

      {/* Profile Message */}
      <div className="bg-white/30 p-6 rounded-xl">
        <p className="text-gray-700">{profileMsg}</p>
      </div>

      {/* BUDGET VS SPENT */}
      {budgets.length > 0 && (
        <div className="bg-white/30 p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Budget vs Spent</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={budgets}>
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="limit" name="Budget" fill="#0D9488" />
              <Bar dataKey="spent" name="Spent" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* GOALS */}
      {goals.length > 0 && (
        <div className="bg-white/30 p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Goals Progress (%)</h2>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart layout="vertical" data={goals}>
              <XAxis type="number" domain={[0, 100]} />
              <YAxis type="category" dataKey="name" />
              <Tooltip />
              <Bar dataKey="progress" fill="#2563EB" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white/30 p-6 rounded-xl shadow">
      <div className="flex justify-between items-center">
        <span className="font-semibold">{title}</span>
        <span className="text-teal-600">{icon}</span>
      </div>
      <p className="text-2xl font-bold mt-3">{value}</p>
    </div>
  );
}
