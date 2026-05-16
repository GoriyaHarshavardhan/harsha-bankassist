import { useState } from "react";

function Eligibility() {

    const [salary, setSalary] = useState("");
    const [age, setAge] = useState("");
    const [loan, setLoan] = useState("");
    const [result, setResult] = useState("");

    function checkEligibility() {

        const sal = Number(salary);
        const ag = Number(age);
        const ln = Number(loan);

        if (sal >= 25000 && ag >= 21 && ag <= 60 && ln < 500000) {

            setResult(
                "✅ You are eligible for the loan."
            );
        }

        else {

            setResult(
                "❌ You are not eligible for the loan."
            );
        }
    }

    return (

        <div className="flex justify-center items-center min-h-screen bg-gray-100">

            <div className="bg-white p-10 rounded-2xl shadow-xl w-[500px]">

                <h1 className="text-4xl font-bold text-blue-700 text-center mb-8">
                    Loan Eligibility Checker
                </h1>

                <div className="space-y-5">

                    <input
                        type="number"
                        placeholder="Monthly Salary"
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="number"
                        placeholder="Age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="number"
                        placeholder="Existing Loan Amount"
                        value={loan}
                        onChange={(e) => setLoan(e.target.value)}
                        className="w-full border p-3 rounded-lg"
                    />

                    <button
                        onClick={checkEligibility}
                        className="bg-blue-700 text-white px-6 py-3 rounded-lg w-full"
                    >
                        Check Eligibility
                    </button>

                    {result && (

                        <div className="bg-gray-100 p-4 rounded-lg text-center text-lg">

                            {result}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default Eligibility;