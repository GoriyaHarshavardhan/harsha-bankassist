import { useState } from "react";

function FAQ() {
    const [search, setSearch] = useState("");
    const faqs = [

        {
            question: "What is UPI?",
            answer:
                "UPI is a digital payment system used for instant money transfer."
        },

        {
            question: "What is KYC?",
            answer:
                "KYC means Know Your Customer used for identity verification."
        },

        {
            question: "What is EMI?",
            answer:
                "EMI is the fixed monthly payment made towards a loan."
        },

        {
            question: "How to open a bank account?",
            answer:
                "Visit a bank branch or apply online with Aadhaar and PAN card."
        },

        {
            question: "What should I do if I receive a fraud call?",
            answer:
                "Never share OTP or passwords and report immediately to the bank."
        }

    ];

    return (

        <div className="min-h-screen bg-gray-100 p-10">

            <h1 className="text-4xl font-bold text-blue-700 text-center mb-10">
                Frequently Asked Questions
            </h1>
            <div className="flex justify-center mb-8">

                <input
                    type="text"
                    placeholder="Search banking questions..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full max-w-2xl p-4 border rounded-xl shadow"
                />

            </div>

            <div className="space-y-6 max-w-4xl mx-auto">

                {faqs
                    .filter((faq) =>
                        faq.question
                            .toLowerCase()
                            .includes(search.toLowerCase())
                    )
                    .map((faq, index) => (

                        <div
                            key={index}
                            className="bg-white p-6 rounded-2xl shadow-lg"
                        >

                            <h2 className="text-2xl font-bold mb-3">
                                {faq.question}
                            </h2>

                            <p>
                                {faq.answer}
                            </p>

                        </div>

                    ))}

            </div>

        </div>
    );
}

export default FAQ;