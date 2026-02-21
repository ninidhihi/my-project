import { useEffect, useState } from "react";

const BASE_URL = "http://localhost:8000";

const DEFAULT_CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Entertainment",
  "Other",
];

export default function EditExpenseModal({
  expense,
  onClose,
  onSuccess,
}) {
  const [form, setForm] = useState({
    Description: expense.title,
    Amount: expense.amount,
    CategoryName: expense.category || "Food",
    Date: expense.date.split("T")[0],
  });

  const [customCategory, setCustomCategory] = useState("");
  const [dbCategories, setDbCategories] = useState([]);

  const token = localStorage.getItem("token");

  /* ---------- FETCH DB CATEGORIES ---------- */
  useEffect(() => {
    fetch(`${BASE_URL}/categories?type=Expense`, {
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

  /* ---------- MERGE DEFAULT + DB ---------- */
  const mergedCategories = [
    ...DEFAULT_CATEGORIES,
    ...dbCategories
      .map((c) => c.CategoryName)
      .filter((name) => !DEFAULT_CATEGORIES.includes(name)),
  ];

  const handleSave = async () => {
    const finalCategory =
      form.CategoryName === "Other"
        ? customCategory.trim()
        : form.CategoryName;

    if (!finalCategory) {
      alert("Please enter a category");
      return;
    }

    await fetch(`${BASE_URL}/expenses/${expense.ExpenseID}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        Description: form.Description,
        Amount: Number(form.Amount),
        CategoryName: finalCategory,
        Date: form.Date,
      }),
    });

    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">

        <h2 className="text-xl font-bold mb-4">Edit Expense</h2>

        <div className="space-y-4">

          {/* DESCRIPTION */}
          <div>
            <label className="text-sm text-gray-600">Description</label>
            <input
              value={form.Description}
              onChange={(e) =>
                setForm({ ...form, Description: e.target.value })
              }
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          {/* AMOUNT */}
          <div>
            <label className="text-sm text-gray-600">Amount (₹)</label>
            <input
              type="number"
              value={form.Amount}
              onChange={(e) =>
                setForm({ ...form, Amount: e.target.value })
              }
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="text-sm text-gray-600">Category</label>
            <select
              value={form.CategoryName}
              onChange={(e) =>
                setForm({ ...form, CategoryName: e.target.value })
              }
              className="w-full border rounded-lg px-3 py-2"
            >
              {mergedCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
              <option value="Other">+ Add new</option>
            </select>
          </div>

          {/* CUSTOM CATEGORY */}
          {form.CategoryName === "Other" && (
            <div>
              <label className="text-sm text-gray-600">
                New Category
              </label>
              <input
                value={customCategory}
                onChange={(e) =>
                  setCustomCategory(e.target.value)
                }
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
          )}

          {/* DATE */}
          <div>
            <label className="text-sm text-gray-600">Date</label>
            <input
              type="date"
              value={form.Date}
              onChange={(e) =>
                setForm({ ...form, Date: e.target.value })
              }
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          {/* ACTIONS */}
          <button
            onClick={handleSave}
            className="w-full bg-teal-700 text-white py-2 rounded-lg"
          >
            Save Changes
          </button>
        </div>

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
