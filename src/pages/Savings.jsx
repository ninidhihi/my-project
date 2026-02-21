import { useEffect, useState } from "react";

const API_BASE = "http://127.0.0.1:8000";

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${
    localStorage.getItem("access_token") || localStorage.getItem("token")
  }`,
});

export default function Savings() {
  /* ---------------- STATE ---------------- */
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [goalToDelete, setGoalToDelete] = useState(null);

  const [showAddGoal, setShowAddGoal] = useState(false);
  const [showAddSavings, setShowAddSavings] = useState(false);

  const [selectedGoal, setSelectedGoal] = useState(null);
  const [savingAmount, setSavingAmount] = useState("");

  const [editingGoal, setEditingGoal] = useState(null);
  const [milestoneMessage, setMilestoneMessage] = useState(null);

  const [goalAlerts, setGoalAlerts] = useState({}); // goalId -> alert

  const [newGoal, setNewGoal] = useState({
    name: "",
    amount: "",
    date: "",
    priority: "Medium",
    description: "",
  });

  /* ---------------- FETCH GOALS ---------------- */
  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/goals`, {
        headers: authHeaders(),
      });
      const data = await res.json();
      setGoals(Array.isArray(data) ? data : []);

      // fetch alerts for each goal
      data.forEach((g) => fetchGoalAlert(g.GoalID));
    } catch {
      setGoals([]);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- FETCH ALERT PER GOAL ---------------- */
  const fetchGoalAlert = async (goalId) => {
    try {
      const res = await fetch(`${API_BASE}/goals/${goalId}/details`, {
        headers: authHeaders(),
      });
      const data = await res.json();

      setGoalAlerts((prev) => {
        const updated = { ...prev };

        if (data?.alert) {
          updated[goalId] = data.alert;   // add/update alert
        } else {
          delete updated[goalId];         // ✅ remove old alert
        }

        return updated;
      });
    } catch (err) {
      console.error("Alert fetch failed", err);
    }
  };


  /* ---------------- SAVE / UPDATE GOAL ---------------- */
  const handleSaveGoal = async () => {
    if (!newGoal.name || !newGoal.amount || !newGoal.date) return;

    const body = {
      GoalName: newGoal.name,
      TargetAmount: newGoal.amount.toString(),
      TargetDate: `${newGoal.date}T00:00:00`,
      Priority: newGoal.priority,
      Description: newGoal.description,
    };

    const url = editingGoal
      ? `${API_BASE}/goals/${editingGoal.GoalID}`
      : `${API_BASE}/goals`;

    const method = editingGoal ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: authHeaders(),
        body: JSON.stringify(
          editingGoal ? body : { ...body, CurrentAmount: "0" }
        ),
      });

      if (!res.ok) {
        const err = await res.json();
        console.error("Save failed:", err);
        return;
      }

      // ✅ IMPORTANT: wait till backend confirms
      await res.json();

      // ✅ CLOSE MODAL AFTER SUCCESS
      setShowAddGoal(false);
      setEditingGoal(null);

      // ✅ RESET FORM
      setNewGoal({
        name: "",
        amount: "",
        date: "",
        priority: "Medium",
        description: "",
      });

      // ✅ FORCE RE-FETCH (fresh data)
      await fetchGoals();
    } catch (err) {
      console.error("Save goal error:", err);
    }
  };

  /* ---------------- DELETE ---------------- */
  const handleDeleteGoal = async (goalId) => {
    if (!goalToDelete) return;

    try {
      await fetch(`${API_BASE}/goals/${goalToDelete.GoalID}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      setShowDeleteConfirm(false);
      setGoalToDelete(null);
      fetchGoals(); // refresh page data
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  /* ---------------- EDIT ---------------- */
  const openEditGoal = (goal) => {
    setEditingGoal({...goal});
    setNewGoal({
      name: goal.GoalName,
      amount: goal.TargetAmount,
      date: goal.TargetDate.split("T")[0],
      priority: goal.Priority,
      description: goal.Description || "",
    });
    setShowAddGoal(true);
  };

  /* ---------------- ADD SAVINGS ---------------- */
  const handleAddSavings = async () => {
    if (!savingAmount || !selectedGoal) return;

    const res = await fetch(
      `${API_BASE}/goals/${selectedGoal.GoalID}/contribute?amount=${savingAmount}`,
      {
        method: "POST",
        headers: authHeaders(),
      }
    );

    const data = await res.json();

    if (data.milestone) {
      setMilestoneMessage(data.milestone); // milestone alert
      setTimeout(() => {
        setMilestoneMessage(null);
      }, 10000);
    }
    if (data.excess_alert) {
      setMilestoneMessage(data.excess_alert.message);

      setTimeout(() => {
        setMilestoneMessage(null);
      }, 10000);
    }

    setSavingAmount("");
    setShowAddSavings(false);
    fetchGoals();
    fetchGoalAlert(selectedGoal.GoalID);
  };

  /* ---------------- SUMMARY ---------------- */
  const totalGoals = goals.length;
  const completedGoals = goals.filter((g) => g.IsCompleted).length;
  const highPriority = goals.filter((g) => g.Priority === "High").length;
  const mediumPriority = goals.filter((g) => g.Priority === "Medium").length;
  const lowPriority = goals.filter((g) => g.Priority === "Low").length;

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Savings Goals</h1>
        <button
          onClick={() => setShowAddGoal(true)}
          className="bg-teal-700 text-white px-5 py-2 rounded-lg font-semibold"
        >
          + Add Goal
        </button>
      </div>

      {/* SUMMARY BOARD */}
      <div className="rounded-2xl p-6 bg-gradient-to-r from-teal-600 to-blue-600 text-white mb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          <div>
            <p className="text-sm opacity-80">Total Goals</p>
            <p className="text-3xl font-bold">{totalGoals}</p>
          </div>
          <div>
            <p className="text-sm opacity-80">Completed</p>
            <p className="text-3xl font-bold">{completedGoals}</p>
          </div>
          <div>
            <p className="text-sm opacity-80">High Priority</p>
            <p className="text-3xl font-bold">{highPriority}</p>
          </div>
          <div>
            <p className="text-sm opacity-80">Medium Priority</p>
            <p className="text-3xl font-bold">{mediumPriority}</p>
          </div>
          <div>
            <p className="text-sm opacity-80">Low Priority</p>
            <p className="text-3xl font-bold">{lowPriority}</p>
          </div>
        </div>
      </div>
      {/* MILESTONE SUCCESS MESSAGE */}
      {milestoneMessage && (
        <div className="mb-4 p-3 rounded-lg bg-green-100 text-green-800 font-medium">
          {milestoneMessage}
        </div>
      )}

      {/* GOALS */}
      {loading ? (
        <p className="text-center text-gray-500">Loading goals...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {goals.map((goal) => {
            const progress = Math.min(
              100,
              Math.round(
                ((Number(goal.CurrentAmount) || 0) /
                  Number(goal.TargetAmount)) *
                  100
              )
            );

            const alert = goalAlerts[goal.GoalID];

            return (
              <div
                key={goal.GoalID}
                className="bg-white rounded-xl shadow p-6"
              >
                {/* ALERT STRIP */}
                {alert && (
                  <div
                    className={`mb-2 p-2 rounded text-sm ${
                      alert.type === "critical"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {alert.message}
                  </div>
                )}

                <h3 className="text-xl font-semibold">{goal.GoalName}</h3>

                <p className="text-sm mt-1">Target: ₹{goal.TargetAmount}</p>
                <p className="text-sm">Saved: ₹{goal.CurrentAmount}</p>
                <p className="text-sm">
                  Priority: <b>{goal.Priority}</b>
                </p>

                <div className="mt-3">
                  <div className="h-2 bg-gray-200 rounded-full">
                    <div
                      className="h-2 bg-teal-600 rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-xs mt-1">{progress}% completed</p>
                </div>

                <button
                  onClick={() => {
                    setSelectedGoal(goal);
                    setShowAddSavings(true);
                  }}
                  className="mt-4 w-full border border-teal-600 text-teal-700 py-2 rounded-lg"
                >
                  + Add Savings
                </button>

                <div className="flex justify-between mt-3 text-sm">
                  <button
                    onClick={() => openEditGoal(goal)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      setGoalToDelete(goal);
                      setShowDeleteConfirm(true);
                    }}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ADD GOAL MODAL */}
      {showAddGoal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md relative">
            {/* CROSS BUTTON */}
            <button
              onClick={() => {
                setShowAddGoal(false);
                setEditingGoal(null);
              }}
              className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
            >
              ✕
            </button>

            <h2 className="text-xl font-bold mb-4">
              {editingGoal ? "Edit Goal" : "Add Goal"}
            </h2>

            <input
              placeholder="Goal Name"
              className="w-full border p-2 rounded mb-3"
              value={newGoal.name}
              onChange={(e) =>
                setNewGoal({ ...newGoal, name: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Target Amount"
              className="w-full border p-2 rounded mb-3"
              value={newGoal.amount}
              onChange={(e) =>
                setNewGoal({ ...newGoal, amount: e.target.value })
              }
            />

            <input
              type="date"
              className="w-full border p-2 rounded mb-3"
              value={newGoal.date}
              onChange={(e) =>
                setNewGoal({ ...newGoal, date: e.target.value })
              }
            />

            <select
              className="w-full border p-2 rounded mb-3"
              value={newGoal.priority}
              onChange={(e) =>
                setNewGoal({ ...newGoal, priority: e.target.value })
              }
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <textarea
              placeholder="Description"
              className="w-full border p-2 rounded mb-4"
              value={newGoal.description}
              onChange={(e) =>
                setNewGoal({ ...newGoal, description: e.target.value })
              }
            />

            <button
              onClick={handleSaveGoal}
              className="w-full bg-teal-700 text-white py-2 rounded-lg"
            >
              Save
            </button>
          </div>
        </div>
      )}
      {/* ADD SAVINGS MODAL */}
      {showAddSavings && selectedGoal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowAddSavings(false)}
        >
          <div
            className="bg-white rounded-xl p-6 w-full max-w-sm relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CROSS BUTTON */}
            <button
              onClick={() => {
                setShowAddSavings(false);
                setSavingAmount(null);
                setNewGoal({
                  name: "",
                  amount: "",
                  date: "",
                  priority: "Medium",
                  description: "",
              });
              }}
              className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
            >
              ✕
            </button>

            <h3 className="text-lg font-semibold mb-2">
              Add Savings
            </h3>

            <input
              type="number"
              placeholder="Amount"
              className="w-full border p-2 rounded mb-4"
              value={savingAmount}
              onChange={(e) => setSavingAmount(e.target.value)}
            />

            <button
              onClick={handleAddSavings}
              className="w-full bg-teal-700 text-white py-2 rounded-lg"
            >
              Save
            </button>
          </div>
        </div>
      )}
      {/* DELETE CONFIRM MODAL */}
      {showDeleteConfirm && goalToDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm relative">
            <h3 className="text-lg font-semibold mb-3">
              Delete Goal
            </h3>

            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to delete
              <b> {goalToDelete.GoalName}</b>?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setGoalToDelete(null);
                }}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteGoal}
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
