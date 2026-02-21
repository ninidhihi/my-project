import { useEffect, useState } from "react";
import { User, Mail, Calendar, Wallet, Target, TrendingUp, Percent, ChevronRight, Award } from "lucide-react";

const BASE_URL = "http://localhost:8000";

export default function Profile() {
  const [loading, setLoading] = useState(true);
  const [completion, setCompletion] = useState(0);

  const [basic, setBasic] = useState({
    FullName: "",
    Username: "",
    Email: "",
    DateOfBirth: "",
    UserType: ""
  });

  const [financial, setFinancial] = useState({
    MonthlyIncome: "",
    Currency: "INR",
    RiskTolerance: "Medium",
    FinancialGoals: "",
    TaxBracket: ""
  });

  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/profile/me`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();

      setBasic({
        FullName: data.FullName || "",
        Username: data.Username || "",
        Email: data.Email || "",
        DateOfBirth: data.DateOfBirth || "",
        UserType: data.UserType || ""
      });

      setFinancial({
        MonthlyIncome: data.MonthlyIncome ?? "",
        Currency: data.Currency ?? "INR",
        RiskTolerance: data.RiskTolerance ?? "Medium",
        FinancialGoals: data.FinancialGoals ?? "",
        TaxBracket: data.TaxBracket ?? ""
      });

      calculateCompletion({
        MonthlyIncome: data.MonthlyIncome,
        RiskTolerance: data.RiskTolerance,
        FinancialGoals: data.FinancialGoals,
        TaxBracket: data.TaxBracket
      });

    } catch (err) {
      console.error("Failed to fetch profile", err);
    } finally {
      setLoading(false);
    }
  };

  const calculateCompletion = (profile) => {
    const fields = [
      profile.MonthlyIncome,
      profile.RiskTolerance,
      profile.FinancialGoals,
      profile.TaxBracket
    ];

    const filled = fields.filter(
      (f) => f !== null && f !== "" && f !== 0
    ).length;

    setCompletion(Math.round((filled / fields.length) * 100));
  };

  const handleUpdate = async () => {
    const token = localStorage.getItem("token");

    await fetch(`${BASE_URL}/profile/update`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(financial)
    });

    setSuccessMsg("Profile updated successfully");
    calculateCompletion(financial);

    // auto-hide after 3 seconds
    setTimeout(() => {
      setSuccessMsg("");
    }, 3000);
  };


  const InfoCard = ({ icon: Icon, label, value, iconColor }) => (
    <div className="group relative overflow-hidden bg-gradient-to-br from-white to-slate-50 rounded-xl p-5 border border-slate-200 hover:border-teal-300 hover:shadow-md transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className={`mt-1 p-2.5 rounded-lg ${iconColor} bg-opacity-10`}>
          <Icon size={20} className={iconColor} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</p>
          <p className="text-slate-900 font-medium text-base truncate">{value || "Not provided"}</p>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-teal-50 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );

  const getCompletionColor = () => {
    if (completion >= 80) return "from-emerald-500 to-green-500";
    if (completion >= 50) return "from-amber-500 to-orange-500";
    return "from-rose-500 to-pink-500";
  };

  const getCompletionBg = () => {
    if (completion >= 80) return "from-emerald-50 to-green-50";
    if (completion >= 50) return "from-amber-50 to-orange-50";
    return "from-rose-50 to-pink-50";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-slate-100">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <div className="absolute inset-0 border-4 border-teal-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-slate-600 font-medium">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto space-y-6">

        {/* PROFILE HEADER */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
          <div className="h-36 bg-gradient-to-r from-teal-500 via-teal-600 to-teal-700 relative overflow-hidden">
            <div className="absolute inset-0 bg-black bg-opacity-10"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white bg-opacity-10 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white bg-opacity-10 rounded-full translate-y-24 -translate-x-24"></div>
          </div>
          
          <div className="px-8 pb-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 -mt-16 mb-6 lg:mb-0">
                <div className="relative">
                  <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 border-4 border-white shadow-2xl flex items-center justify-center">
                    <span className="text-5xl font-bold text-white">
                      {basic.FullName?.charAt(0) || "U"}
                    </span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-lg shadow-lg">
                    <Award size={20} />
                  </div>
                </div>
                
                <div className="pb-2">
                  <h1 className="text-3xl font-bold text-slate-900 mb-1">{basic.FullName || "User"}</h1>
                  <p className="text-slate-600 font-medium mb-1">@{basic.Username || "username"}</p>
                  <p className="text-sm text-slate-500 flex items-center gap-2">
                    <Mail size={14} />
                    {basic.Email}
                  </p>
                </div>
              </div>

              <div className={`bg-gradient-to-br ${getCompletionBg()} rounded-2xl p-6 shadow-lg border border-slate-200 lg:mb-4`}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Profile Status</p>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {completion >= 80 ? "Excellent!" : completion >= 50 ? "Good progress" : "Getting started"}
                    </p>
                  </div>
                  <span className={`text-4xl font-bold bg-gradient-to-r ${getCompletionColor()} bg-clip-text text-transparent`}>
                    {completion}%
                  </span>
                </div>
                <div className="w-56 bg-white h-3 rounded-full overflow-hidden shadow-inner">
                  <div
                    className={`bg-gradient-to-r ${getCompletionColor()} h-3 rounded-full transition-all duration-700 ease-out relative`}
                    style={{ width: `${completion}%` }}
                  >
                    <div className="absolute inset-0 bg-white opacity-30 animate-pulse"></div>
                  </div>
                </div>
                {completion < 100 && (
                  <p className="text-xs text-slate-600 mt-3 flex items-center gap-1">
                    <ChevronRight size={14} />
                    Complete your financial profile
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* BASIC INFORMATION */}
          <div className={`${ basic.UserType === "student"? "lg:col-span-6 flex justify-center": "lg:col-span-1" }`}>
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-md">
                  <User className="text-white" size={22} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Personal Info</h2>
              </div>

              <div
  className={
    basic.UserType === "student"
      ? "grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto"
      : "space-y-3"
  }
>


                <InfoCard icon={User} label="Full Name" value={basic.FullName} iconColor="text-teal-600" />
                <InfoCard icon={User} label="Username" value={basic.Username} iconColor="text-teal-700" />
                <InfoCard icon={Mail} label="Email" value={basic.Email} iconColor="text-cyan-600" />
                <InfoCard 
                  icon={Calendar} 
                  label="Birth Date" 
                  value={basic.DateOfBirth?.split("T")[0]} 
                  iconColor="text-teal-500"
                />
                <InfoCard icon={User} label="User Type" value={basic.UserType?basic.UserType.charAt(0).toUpperCase()+basic.UserType.slice(1):""} iconColor="text-cyan-600"/>
              </div>
            </div>
          </div>

          {/* FINANCIAL PROFILE */}
            {basic.UserType !== "student" && (
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
                  
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
                      <Wallet className="text-white" size={22} />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Financial Profile
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Monthly Income */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                        <Wallet size={16} className="text-slate-400" />
                        Monthly Income
                      </label>
                      <input
                        type="number"
                        value={financial.MonthlyIncome || ""}
                        onChange={(e) =>
                          setFinancial({ ...financial, MonthlyIncome: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl"
                      />
                    </div>

                    {/* Risk Tolerance */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                        <TrendingUp size={16} className="text-slate-400" />
                        Risk Tolerance
                      </label>
                      <select
                        value={financial.RiskTolerance}
                        onChange={(e) =>
                          setFinancial({ ...financial, RiskTolerance: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl"
                      >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                      </select>
                    </div>

                    {/* Financial Goals */}
                    <div className="md:col-span-2">
                      <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                        <Target size={16} className="text-slate-400" />
                        Financial Goals
                      </label>
                      <textarea
                        rows={4}
                        value={financial.FinancialGoals}
                        onChange={(e) =>
                          setFinancial({ ...financial, FinancialGoals: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl resize-none"
                      />
                    </div>

                    {/* Tax Bracket */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                        <Percent size={16} className="text-slate-400" />
                        Tax Bracket (%)
                      </label>
                      <input
                        type="number"
                        value={financial.TaxBracket || ""}
                        onChange={(e) =>
                          setFinancial({ ...financial, TaxBracket: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row justify-end gap-3">
                    <button
                      onClick={fetchProfile}
                      className="px-6 py-3 border-2 border-slate-300 rounded-xl"
                    >
                      Reset Changes
                    </button>
                    <button
                      onClick={handleUpdate}
                      className="px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-700 text-white rounded-xl"
                    >
                      Save Profile
                    </button>
                  </div>

                </div>
              </div>
            )}
           </div> 
      </div>
    </div>
  );
}
