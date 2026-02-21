export default function ActiveBudgetCard({ budget, alerts=[], onDelete }) {
    const percentUsed = Math.min(100, budget.Utilization || 0);
    const isWarning = percentUsed >= 90;
    const isExceeded = percentUsed >= 100;
    const alertStyles = {
      critical: "bg-red-50 border-red-200 text-red-700",
      high: "bg-yellow-50 border-yellow-200 text-yellow-800",
      medium: "bg-blue-50 border-blue-200 text-blue-700",
    };

    return (
      <div className="bg-white rounded-3xl shadow-lg p-6 space-y-4 border border-teal-100 hover:shadow-xl transition-shadow">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-semibold text-grey-800">{budget.Category}</h3>
            <p className="text-xs font-medium uppercase tracking-wide text-teal-600">
              {budget.BudgetPeriod || 'Monthly'} Budget
            </p>
          </div>
          <button
            onClick={() => onDelete(budget.BudgetID)}
            className="text-[10px] text-red-600 hover:text-red-800 uppercase tracking-widest font-bold"
          >
            Delete
          </button>
        </div>
  
        <div className="flex justify-between text-sm font-semibold tracking-tight ">
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">Total</p>
            <p className="text-lg font-bold text-teal-700">₹{budget.BudgetAmount?.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">Remaining</p>
            <p className={`text-lg font-bold ${isExceeded ? 'text-red-600' : 'text-blue-600'}`}>
              ₹{budget.Remaining?.toFixed(2)}
            </p>
          </div>
        </div>
  
        <div className="space-y-2">
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div
              className={`h-3 rounded-full transition-all ${
                isExceeded ? 'bg-red-600' : isWarning ? 'bg-yellow-500' : 'bg-gradient-to-r from-teal-600 to-blue-600'
              }`}
              style={{ width: `${percentUsed}%` }}
            />
          </div>
          <div className="flex justify-between items-center">
            <p className="text-xs font-mono text-teal-700">
              {percentUsed.toFixed(1)}% used
            </p>
            <p className="text-xs font-semibold tracking-tight text-gray-500">
              ₹{budget.Spent?.toFixed(2)} spent
            </p>
          </div>
        </div>
        {alerts?.length > 0 && (
          <div className="space-y-2 pt-2">
            {alerts.map((alert, idx) => (
              <div
                key={idx}
                className={`border rounded-xl px-4 py-2 text-xs font-semibold flex items-center gap-2
                  ${alertStyles[alert.severity] || "bg-gray-50 border-gray-200 text-gray-700"}
                `}
              >
                <span>•</span>
                <span>{alert.message}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }