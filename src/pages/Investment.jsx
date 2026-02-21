import React, { useState } from "react";

export default function InvestmentRecommendation() {
  const [formData, setFormData] = useState({
    monthlyIncome: "",
    currentSavings: "",
    investmentAmount: "",
    investmentDuration: "",
    riskTolerance: "",
    investmentGoal: "",
  });

  const [showRecommendations, setShowRecommendations] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [portfolioSummary, setPortfolioSummary] = useState({
    expectedReturns: "",
    riskLevel: "",
    diversificationScore: "",
  });
  const [aiInsights, setAiInsights] = useState([]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((p) => ({ ...p, [id]: value }));
  };

  const handleRiskChange = (value) => {
    setFormData((p) => ({ ...p, riskTolerance: value }));
  };

  const generateRecommendations = () => {
    if (formData.riskTolerance === "moderate") {
      setRecommendations([
        { name: "Balanced Mutual Funds", allocation: 35, returns: "10–12%", risk: "Moderate" },
        { name: "Index Funds", allocation: 25, returns: "11–13%", risk: "Moderate" },
        { name: "Corporate Bonds", allocation: 20, returns: "8–10%", risk: "Low-Moderate" },
        { name: "Blue Chip Stocks", allocation: 15, returns: "12–15%", risk: "Moderate" },
        { name: "Gold/Silver", allocation: 5, returns: "8–10%", risk: "Low" },
      ]);

      setPortfolioSummary({
        expectedReturns: "10–12% p.a.",
        riskLevel: "Moderate",
        diversificationScore: "90/100",
      });

      setAiInsights([
        "balanced approach with 60% equity and 40% debt allocation.",
        "index funds provide low-cost diversification across market leaders.",
        "blue chip stocks offer stability with growth potential.",
        "regular portfolio rebalancing recommended every 6 months.",
      ]);
    }

    setShowRecommendations(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    generateRecommendations();
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-50 min-h-screen">

      {/* ===== TOP HEADER ===== */}
      <div className="mb-10">
        <div className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-2xl p-8 shadow">
          <h1 className="text-3xl font-bold text-white">
            Investment Recommendations
          </h1>
          <p className="text-teal-100 mt-2 max-w-2xl">
            Get personalized investment recommendations based on your risk profile and financial goals
          </p>
        </div>
      </div>

      {/* ===== FORM CARD ===== */}
      <div className="bg-white rounded-2xl shadow p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Investment Profile
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              ["monthlyIncome", "Monthly Income (₹)"],
              ["currentSavings", "Current Savings (₹)"],
              ["investmentAmount", "Investment Amount (₹)"],
            ].map(([id, label]) => (
              <div key={id}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {label}
                </label>
                <input
                  type="number"
                  id={id}
                  value={formData[id]}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg
                             focus:ring-2 focus:ring-teal-600 focus:outline-none"
                  required
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Investment Duration
              </label>
              <select
                id="investmentDuration"
                value={formData.investmentDuration}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white
                           focus:ring-2 focus:ring-teal-600 focus:outline-none"
                required
              >
                <option value="">Select Duration</option>
                <option value="1">1 Year</option>
                <option value="3">3 Years</option>
                <option value="5">5 Years</option>
                <option value="10">10+ Years</option>
              </select>
            </div>
          </div>

          {/* RISK */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Risk Tolerance
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                ["low", "Low Risk", "Stable returns"],
                ["moderate", "Moderate Risk", "Balanced growth & safety"],
                ["high", "High Risk", "Maximum growth potential"],
              ].map(([val, title, desc]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleRiskChange(val)}
                  className={`border rounded-xl p-4 text-left transition
                    ${
                      formData.riskTolerance === val
                        ? "border-teal-600 bg-teal-50"
                        : "border-gray-300 hover:border-teal-500"
                    }`}
                >
                  <p className="font-semibold text-gray-800">{title}</p>
                  <p className="text-sm text-gray-600">{desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* GOAL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Investment Goal
            </label>
            <select
              id="investmentGoal"
              value={formData.investmentGoal}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white
                         focus:ring-2 focus:ring-teal-600 focus:outline-none"
              required
            >
              <option value="">Select Goal</option>
              <option value="retirement">Retirement Planning</option>
              <option value="wealth">Wealth Creation</option>
              <option value="education">Education Fund</option>
              <option value="home">Home Purchase</option>
              <option value="emergency">Emergency Fund</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-teal-700 text-white py-3 rounded-lg
                       font-semibold hover:bg-teal-800 transition"
          >
            Get Recommendations
          </button>
        </form>
      </div>

      {/* ===== OUTPUT ===== */}
      {showRecommendations && (
        <div className="mt-14 space-y-10">

          <h2 className="text-lg font-semibold text-gray-800">
            Your Personalized Investment Plan
          </h2>

          {/* SUMMARY */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              ["Expected Returns", portfolioSummary.expectedReturns],
              ["Risk Level", portfolioSummary.riskLevel],
              ["Diversification Score", portfolioSummary.diversificationScore],
            ].map(([label, value]) => (
              <div key={label} className="bg-white rounded-xl p-6 shadow">
                <p className="text-sm text-gray-500">{label}</p>
                <p className="text-2xl font-bold text-teal-700 mt-1">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendations.map((rec, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow space-y-4">
                <h3 className="font-semibold text-gray-900">{rec.name}</h3>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Allocation</span>
                    <span className="font-semibold text-teal-700">
                      {rec.allocation}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-teal-600 to-blue-600"
                      style={{ width: `${rec.allocation}%` }}
                    />
                  </div>
                </div>

                <div className="text-sm text-gray-700">
                  <p><span className="font-medium">Expected Returns:</span> {rec.returns}</p>
                  <p><span className="font-medium">Risk Level:</span> {rec.risk}</p>
                </div>
              </div>
            ))}
          </div>

          {/* AI INSIGHTS */}
          <div className="bg-white rounded-xl p-8 shadow space-y-4">
            <h3 className="font-semibold text-gray-900">AI Powered Insights</h3>

            {aiInsights.map((ins, idx) => (
              <div
                key={idx}
                className="flex gap-3 bg-gray-50 rounded-lg p-4
                           border-l-4 border-teal-600"
              >
                <span className="text-teal-600 mt-1">●</span>
                <p className="text-sm text-gray-700">{ins}</p>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}
