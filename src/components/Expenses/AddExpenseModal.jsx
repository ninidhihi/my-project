import { useEffect, useState } from "react";

const BASE_URL = "http://localhost:8000";

const DEFAULT_CATEGORIES = [
  "Choose Category",
  "Food",
  "Transport",
  "Shopping",
  "Entertainment",
];

export default function AddExpenseModal({ onClose, onSuccess }) {
  const [rawInput, setRawInput] = useState("");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [customCategory, setCustomCategory] = useState("");
  const [dbCategories, setDbCategories] = useState([]);

  const token = localStorage.getItem("token");

  /* ---------- FETCH CATEGORIES ---------- */
  useEffect(() => {
    fetch(`${BASE_URL}/expenses/categories`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setDbCategories(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setDbCategories([]);
      });
  }, []);

  /* ---------- MERGED CATEGORIES ---------- */
  const mergedCategories = [
    ...DEFAULT_CATEGORIES,
    ...dbCategories
      .map((c) => c.CategoryName)
      .filter((name) => !DEFAULT_CATEGORIES.includes(name)),
  ];

  /* ---------- PREVIEW ---------- */
  const handlePreview = async () => {
    setLoading(true);

    const res = await fetch(`${BASE_URL}/expenses/preview`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ raw_input: rawInput }),
    });

    const data = await res.json();

    setPreview({
      Description: data.Description,
      Amount: data.Amount,
      CategoryName: data.CategoryName || "Food",
      Date: new Date().toISOString().split("T")[0],
    });

    setLoading(false);
  };

  /* ---------- CONFIRM ---------- */
  const handleConfirm = async () => {
    const finalCategory =
      preview.CategoryName === "Other"
        ? customCategory.trim()
        : preview.CategoryName;

    if (!finalCategory) {
      alert("Please enter a category name");
      return;
    }

    await fetch(`${BASE_URL}/expenses/confirm`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        Description: preview.Description,
        Amount: Number(preview.Amount),
        CategoryName: finalCategory,
        Date: preview.Date,
      }),
    });

    setRawInput("");
    setPreview(null);
    setCustomCategory("");
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">

        <h2 className="text-xl font-bold mb-4">Add Expense</h2>

        {/* STEP 1: RAW INPUT */}
        {!preview && (
          <>
            <textarea
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder="e.g. 50 pani puri"
              className="w-full border rounded-lg p-3 mb-4"
            />

            <button
              onClick={handlePreview}
              className="w-full bg-teal-700 text-white py-2 rounded-lg"
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Preview"}
            </button>
          </>
        )}

        {/* STEP 2: EDITABLE FORM */}
        {preview && (
          <div className="space-y-4">

            {/* DESCRIPTION */}
            <div>
              <label className="text-sm text-gray-600">Description</label>
              <input
                value={preview.Description}
                onChange={(e) =>
                  setPreview({ ...preview, Description: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            {/* AMOUNT */}
            <div>
              <label className="text-sm text-gray-600">Amount (₹)</label>
              <input
                type="number"
                value={preview.Amount}
                onChange={(e) =>
                  setPreview({ ...preview, Amount: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            {/* CATEGORY */}
            <div>
              <label className="text-sm text-gray-600">Category</label>
              <select
                value={preview.CategoryName}
                onChange={(e) =>
                  setPreview({ ...preview, CategoryName: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2"
              >
                {mergedCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value="Other">Other</option>
              </select>
            </div>

            {/* CUSTOM CATEGORY */}
            {preview.CategoryName === "Other" && (
              <div>
                <label className="text-sm text-gray-600">
                  New Category Name
                </label>
                <input
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="e.g. Street Food"
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
            )}

            {/* DATE */}
            <div>
              <label className="text-sm text-gray-600">Date</label>
              <input
                type="date"
                value={preview.Date}
                onChange={(e) =>
                  setPreview({ ...preview, Date: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            {/* ACTIONS */}
            <button
              onClick={handleConfirm}
              className="w-full bg-teal-700 text-white py-2 rounded-lg mt-2"
            >
              Confirm Expense
            </button>
          </div>
        )}

        <button
          onClick={onClose}
          className="mt-4 w-full text-gray-500 text-sm"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
