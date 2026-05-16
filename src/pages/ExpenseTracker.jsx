import { useState } from "react";

function ExpenseTracker() {

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [expenses, setExpenses] = useState([]);

    function addExpense() {

        if (!title || !amount) return;

        const newExpense = {
            title,
            amount
        };

        setExpenses([...expenses, newExpense]);

        setTitle("");
        setAmount("");
    }

    const total = expenses.reduce(
        (sum, item) => sum + Number(item.amount),
        0
    );

    return (

        <div className="min-h-screen bg-gray-100 p-10">

            <h1 className="text-4xl font-bold text-blue-700 text-center mb-10">
                Expense Tracker
            </h1>

            <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

                <div className="space-y-4">

                    <input
                        type="text"
                        placeholder="Expense Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="number"
                        placeholder="Amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full border p-3 rounded-lg"
                    />

                    <button
                        onClick={addExpense}
                        className="bg-blue-700 text-white px-6 py-3 rounded-lg w-full"
                    >
                        Add Expense
                    </button>

                </div>

                <div className="mt-8">

                    <h2 className="text-2xl font-bold mb-4">
                        Expense List
                    </h2>

                    <div className="space-y-4">

                        {expenses.map((item, index) => (

                            <div
                                key={index}
                                className="bg-gray-100 p-4 rounded-lg flex justify-between"
                            >

                                <p>{item.title}</p>

                                <p>₹{item.amount}</p>

                            </div>

                        ))}

                    </div>

                </div>

                <div className="mt-8 bg-blue-700 text-white p-5 rounded-xl text-center text-2xl font-bold">

                    Total Expense: ₹{total}

                </div>

            </div>

        </div>
    );
}

export default ExpenseTracker;