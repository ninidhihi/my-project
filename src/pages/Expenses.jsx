import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import AddExpenseModal from "../components/Expenses/AddExpenseModal";
import EditExpenseModal from "../components/Expenses/EditExpenseModal";

const BASE_URL = "http://localhost:8000";

const ICONS = {
  Food: "🍔",
  Transport: "🚕",
  Shopping: "🛍️",
  Entertainment: "🎬",
  Uncategorized: "❓",
};

export default function Expenses() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [openCategory, setOpenCategory] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editExpense, setEditExpense] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const token = localStorage.getItem("token");

  /* ---------------- FETCH ---------------- */
  const fetchExpenses = async () => {
    const res = await fetch(`${BASE_URL}/expenses/category-wise`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    setCategories(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const totalAmount = categories.reduce((s, c) => s + c.total, 0);
  const totalCount = categories.reduce((s, c) => s + c.count, 0);

  /* ---------------- DELETE ---------------- */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this expense?")) return;

    await fetch(`${BASE_URL}/expenses/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchExpenses();
  };

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Expenses</h1>
          <p className="text-gray-600">View expenses category-wise</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-teal-700 text-white px-5 py-2 rounded-lg"
        >
          + Add Expense
        </button>
      </div>

      {/* TOTAL */}
      <div className="bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-xl p-6">
        <p>Total Expenses</p>
        <p className="text-4xl font-bold">₹{totalAmount}</p>
        <p>{totalCount} transactions</p>
      </div>

      {/* SEARCH */}
      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={18} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search expenses..."
          className="w-full pl-10 pr-4 py-2 border rounded-lg"
        />
      </div>

      {/* CATEGORY LIST */}
      {categories.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No expenses yet. Click <b>+ Add Expense</b>.
        </p>
      )}

      {categories.map((cat) => {
        const isOpen = openCategory === cat.category;

        return (
          <div
            key={cat.category}
            className="bg-white rounded-xl shadow overflow-hidden"
          >
            {/* CATEGORY HEADER */}
            <button
              onClick={() =>
                setOpenCategory(isOpen ? null : cat.category)
              }
              className="w-full flex justify-between items-center p-5 hover:bg-gray-50"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">
                  {ICONS[cat.category] || "🪙"}
                </span>
                <div className="text-left">
                  <p className="font-semibold">{cat.category}</p>
                  <p className="text-sm text-gray-500">
                    {cat.count} transactions
                  </p>
                </div>
              </div>

              <span className="text-red-600 font-bold">
                ₹{cat.total}
              </span>
            </button>

            {/* EXPANDED TIMELINE */}
            {isOpen && (
              <div className="border-t px-6 py-4 space-y-4">
                {cat.expenses.map((e, idx) => (
                  <div
                    key={e.ExpenseID}
                    className="relative flex justify-between items-start gap-4"
                  >
                    {/* TIMELINE */}
                    <div className="flex gap-4">
                      <div className="relative flex flex-col items-center">
                        <span className="w-2 h-2 bg-teal-600 rounded-full mt-2"></span>
                        {idx !== cat.expenses.length - 1 && (
                          <span className="w-px flex-1 bg-gray-300 mt-1"></span>
                        )}
                      </div>

                      <div>
                        <p className="font-medium text-gray-800">
                          {e.title}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(e.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-red-600 font-semibold">
                        ₹{e.amount}
                      </span>
                      <button 
                         onClick={() =>
                           setEditExpense({
                              ExpenseID: e.ExpenseID,
                              title: e.title,
                              amount: e.amount,
                              date: e.date,
                              category: cat.category,
                            })
                          }
                          className="text-blue-600 text-sm hover:underline">
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleteTarget(e.ExpenseID)}
                        className="text-red-600 text-sm hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                    {deleteTarget === e.ExpenseID && (
                      <div className="flex gap-2 mt-1">
                        <button
                          onClick={async () => {
                            await fetch(`${BASE_URL}/expenses/${e.ExpenseID}`, {
                              method: "DELETE",
                              headers: { Authorization: `Bearer ${token}` },
                            });
                            setDeleteTarget(null);
                            fetchExpenses();
                          }}
                          className="bg-red-600 text-white px-2 py-1 rounded text-xs"
                        >
                          Yes
                        </button>

                        <button
                          onClick={() => setDeleteTarget(null)}
                          className="border px-2 py-1 rounded text-xs text-gray-600"
                        >
                          No
                        </button>
                      </div>
                    )}
                                          
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {/* ADD MODAL */}
      {showModal && (
        <AddExpenseModal
          onClose={() => setShowModal(false)}
          onSuccess={fetchExpenses}
        />
      )}
      {editExpense && (
      <EditExpenseModal
        expense={editExpense}
        onClose={() => setEditExpense(null)}
        onSuccess={fetchExpenses}
      />
    )}
    </div>
  );
}
