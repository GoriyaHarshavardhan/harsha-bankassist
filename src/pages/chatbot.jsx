import { useState } from "react";

function Chatbot() {

    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");

    // Voice function
    function speak(text) {

        const speech = new SpeechSynthesisUtterance(text);

        speech.lang = "en-US";
        speech.volume = 1;
        speech.rate = 1;
        speech.pitch = 1;

        window.speechSynthesis.speak(speech);
    }

    // Chatbot logic
    function handleAsk() {

        const q = question.toLowerCase();

        if (q.includes("atm")) {

            const response =
                "ATM stands for Automated Teller Machine.";

            setAnswer(response);

            speak(response);
        }

        else if (q.includes("upi")) {

            const response =
                "UPI stands for Unified Payments Interface.";

            setAnswer(response);

            speak(response);
        }

        else if (q.includes("emi")) {

            const response =
                "EMI means Equated Monthly Installment.";

            setAnswer(response);

            speak(response);
        }

        else if (q.includes("loan")) {

            const response =
                "You can apply for a loan online or by visiting the bank branch.";

            setAnswer(response);

            speak(response);
        }

        else if (
            q.includes("debit") &&
            q.includes("credit")
        ) {

            const response =
                "Debit cards use your bank balance while credit cards borrow money from the bank.";

            setAnswer(response);

            speak(response);
        }

        else {

            const response =
                "Sorry, I did not understand the question.";

            setAnswer(response);

            speak(response);
        }
    }

    return (

        <div className="flex justify-center items-center min-h-screen bg-gray-100">

            <div className="bg-white p-8 rounded-xl shadow-lg w-[450px]">

                <h1 className="text-3xl font-bold text-blue-700 text-center mb-6">
                    Banking Voice Assistant
                </h1>

                <input
                    type="text"
                    placeholder="Ask a banking question..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="w-full p-3 border rounded-lg mb-4"
                />

                <button
                    onClick={handleAsk}
                    className="bg-blue-700 text-white px-4 py-3 rounded-lg w-full"
                >
                    Ask
                </button>

                {answer && (
                    <div className="mt-6 bg-gray-100 p-4 rounded-lg">
                        <p>{answer}</p>
                    </div>
                )}

            </div>

        </div>
    );
}

export default Chatbot;
