import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Profile from "./pages/Profile";
import Savings from "./pages/Savings";
import Budget from "./pages/Budgets";
import TaxEstimator from "./pages/TaxEstimator";
import InvestmentRecommendation from "./pages/Investment";

export default function App() {
  return (
    <Routes>
      {/* Auth */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Dashboard Layout */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="expenses" element={<Expenses />} />
        <Route path="profile" element={<Profile />} />
        <Route path="savings" element={<Savings />} />
        <Route path="budgets" element={<Budget />} />
        <Route path="tax" element={<TaxEstimator />} />
        <Route path="investments" element={<InvestmentRecommendation />} />
      </Route>
    </Routes>
  );
}