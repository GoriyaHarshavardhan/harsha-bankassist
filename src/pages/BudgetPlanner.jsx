import { useState } from "react";

function BudgetPlanner() {

    const [income, setIncome] = useState("");
    const [expenses, setExpenses] = useState("");
    const [savings, setSavings] = useState(null);

    function calculateBudget() {

        const remaining =
            Number(income) - Number(expenses);

        setSavings(remaining);
    }

    return (

        <div className="min-h-screen bg-gray-100 p-10">

            <h1 className="text-4xl font-bold text-blue-700 text-center mb-10">
                Budget Planner
            </h1>

            <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

                <div className="space-y-5">

                    <input
                        type="number"
                        placeholder="Monthly Income"
                        value={income}
                        onChange={(e) => setIncome(e.target.value)}
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="number"
                        placeholder="Monthly Expenses"
                        value={expenses}
                        onChange={(e) => setExpenses(e.target.value)}
                        className="w-full border p-3 rounded-lg"
                    />

                    <button
                        onClick={calculateBudget}
                        className="bg-blue-700 text-white px-6 py-3 rounded-lg w-full"
                    >
                        Calculate Savings
                    </button>

                    {savings !== null && (

                        <div className="bg-gray-100 p-5 rounded-xl text-center">

                            <h2 className="text-2xl font-bold">

                                Remaining Savings: ₹{savings}

                            </h2>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default BudgetPlanner;