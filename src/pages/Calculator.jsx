import { useState } from "react";

function Calculator() {

    const [loan, setLoan] = useState("");
    const [interest, setInterest] = useState("");
    const [years, setYears] = useState("");
    const [result, setResult] = useState("");

    function calculateEMI() {

        const principal = parseFloat(loan);
        const rate = parseFloat(interest) / 12 / 100;
        const months = parseFloat(years) * 12;

        const emi =
            (principal * rate * Math.pow(1 + rate, months)) /
            (Math.pow(1 + rate, months) - 1);

        setResult(emi.toFixed(2));
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">

            <div className="bg-white p-10 rounded-xl shadow-lg w-96 text-center">

                <h1 className="text-3xl font-bold text-blue-700 mb-6">
                    EMI Calculator
                </h1>

                <input
                    type="number"
                    placeholder="Loan Amount"
                    value={loan}
                    onChange={(e) => setLoan(e.target.value)}
                    className="w-full p-3 border rounded-lg mb-4"
                />

                <input
                    type="number"
                    placeholder="Interest Rate"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full p-3 border rounded-lg mb-4"
                />

                <input
                    type="number"
                    placeholder="Years"
                    value={years}
                    onChange={(e) => setYears(e.target.value)}
                    className="w-full p-3 border rounded-lg mb-4"
                />

                <button
                    onClick={calculateEMI}
                    className="bg-blue-700 text-white px-6 py-3 rounded-lg w-full"
                >
                    Calculate EMI
                </button>

                {result && (
                    <h2 className="text-2xl font-bold mt-6 text-green-600">
                        EMI: ₹{result}
                    </h2>
                )}

            </div>

        </div>
    );
}

export default Calculator;