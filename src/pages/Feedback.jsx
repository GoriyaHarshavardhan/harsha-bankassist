import { useState } from "react";

function Feedback() {

    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const savedFeedbacks =
        JSON.parse(localStorage.getItem("feedbacks")) || [];

    function handleSubmit(e) {

        e.preventDefault();

        const feedbackData = {
            name,
            message
        };

        const oldFeedbacks =
            JSON.parse(localStorage.getItem("feedbacks")) || [];

        oldFeedbacks.push(feedbackData);

        localStorage.setItem(
            "feedbacks",
            JSON.stringify(oldFeedbacks)
        );

        setSubmitted(true);

        setName("");
        setMessage("");
    }

    return (

        <div className="flex justify-center items-center min-h-screen bg-gray-100">

            <div className="bg-white p-10 rounded-2xl shadow-xl w-[500px]">

                <h1 className="text-4xl font-bold text-blue-700 text-center mb-8">
                    Feedback
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">

                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border p-3 rounded-lg"
                        required
                    />

                    <textarea
                        placeholder="Enter your feedback"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full border p-3 rounded-lg h-32"
                        required
                    />

                    <button
                        type="submit"
                        className="bg-blue-700 text-white px-6 py-3 rounded-lg w-full"
                    >
                        Submit Feedback
                    </button>

                </form>

                {submitted && (

                    <div className="mt-6 bg-green-100 p-4 rounded-lg text-center">

                        ✅ Thank you for your feedback!

                    </div>

                )}

                {/* Previous Feedbacks */}

                <div className="mt-8">

                    <h2 className="text-2xl font-bold mb-4">
                        Previous Feedbacks
                    </h2>

                    <div className="space-y-4">

                        {savedFeedbacks.map((item, index) => (

                            <div
                                key={index}
                                className="bg-gray-100 p-4 rounded-lg"
                            >

                                <h3 className="font-bold">
                                    {item.name}
                                </h3>

                                <p>
                                    {item.message}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Feedback;