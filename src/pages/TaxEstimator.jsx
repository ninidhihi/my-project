import { useState } from "react";

export default function TaxEstimator() {
  const [income, setIncome] = useState("");
  const [regime, setRegime] = useState("old");
  const [eightyC, setEightyC] = useState("");
  const [eightyD, setEightyD] = useState("");
  const [hra, setHra] = useState("");
  const [result, setResult] = useState(null);

  const calculateTax = () => {
    const grossIncome = Number(income) || 0;
    const ded80c = Math.min(Number(eightyC) || 0, 150000);
    const ded80d = Number(eightyD) || 0;
    const dedHra = Number(hra) || 0;

    const totalDeductions =
      regime === "old" ? ded80c + ded80d + dedHra : 0;

    const taxableIncome = Math.max(0, grossIncome - totalDeductions);

    let tax = 0;
    if (regime === "new") {
      if (taxableIncome > 700000) {
        tax = (taxableIncome - 700000) * 0.1;
      }
    } else {
      if (taxableIncome > 500000 && taxableIncome <= 1000000) {
        tax = (taxableIncome - 500000) * 0.2;
      } else if (taxableIncome > 1000000) {
        tax = 100000 + (taxableIncome - 1000000) * 0.3;
      }
    }

    setResult({
      grossIncome,
      taxableIncome,
      totalDeductions,
      tax,
    });
  };

  return (
    <div className="flex gap-6 p-5">
      {/* LEFT CARD */}
      <div className="bg-white p-6 rounded-[18px] shadow-md flex-1 max-w-[480px]">
        <h2 className="text-[22px] font-bold mb-5">
          Step-by-Step Tax Details
        </h2>

        <label className="block text-sm font-semibold mt-4 mb-1">
          Annual Income (₹)
        </label>
        <input
          type="number"
          className="w-full p-3 rounded-[10px] border border-gray-300 outline-none"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          placeholder="Enter your total income"
        />

        {/* Regime */}
        <div className="flex gap-3 my-4">
          <button
            onClick={() => setRegime("old")}
            className={`flex-1 py-2 rounded-[10px] font-semibold ${
              regime === "old"
                ? "bg-gradient-to-r from-teal-600 to-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            Old Regime
          </button>

          <button
            onClick={() => setRegime("new")}
            className={`flex-1 py-2 rounded-[10px] font-semibold ${
              regime === "new"
                ? "bg-gradient-to-r from-teal-600 to-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            New Regime
          </button>
        </div>

        {regime === "old" && (
          <>
            <p className="text-xs text-gray-600 mb-2">
              Old regime allows deductions like 80C, 80D and HRA.
            </p>

            <label className="block text-sm font-semibold mt-3 mb-1">
              Section 80C (Max ₹1,50,000)
            </label>
            <input
              type="number"
              className="w-full p-3 rounded-[10px] border border-gray-300"
              value={eightyC}
              onChange={(e) => setEightyC(e.target.value)}
            />

            <label className="block text-sm font-semibold mt-3 mb-1">
              Section 80D (Health Insurance)
            </label>
            <input
              type="number"
              className="w-full p-3 rounded-[10px] border border-gray-300"
              value={eightyD}
              onChange={(e) => setEightyD(e.target.value)}
            />

            <label className="block text-sm font-semibold mt-3 mb-1">
              HRA Exemption
            </label>
            <input
              type="number"
              className="w-full p-3 rounded-[10px] border border-gray-300"
              value={hra}
              onChange={(e) => setHra(e.target.value)}
            />
          </>
        )}

        <button
          onClick={calculateTax}
          className="mt-5 w-full py-3 rounded-[12px] font-semibold text-white bg-gradient-to-r from-teal-600 to-blue-600"
        >
          Calculate Tax
        </button>
      </div>

      {/* RIGHT CARD */}
      <div className="bg-white p-6 rounded-[18px] shadow-md flex-1">
        <h2 className="text-[22px] font-bold mb-5">
          Live Tax Summary
        </h2>

        {!result && (
          <p className="text-gray-500 mt-4">
            Enter details to see summary.
          </p>
        )}

        {result && (
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Annual Income</span>
              <strong>
                ₹{result.grossIncome.toLocaleString("en-IN")}
              </strong>
            </div>

            <div className="flex justify-between">
              <span>Total Deductions</span>
              <strong>
                ₹{result.totalDeductions.toLocaleString("en-IN")}
              </strong>
            </div>

            <div className="flex justify-between mt-4">
              <span>Total Tax Payable</span>
              <h2 className="text-[26px] font-bold">
                ₹{result.tax.toLocaleString("en-IN")}
              </h2>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
