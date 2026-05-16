function Home() {

    const tips = [
        "Never share your OTP with anyone.",
        "Use strong passwords for online banking.",
        "Check bank statements regularly.",
        "Enable SMS and email alerts.",
        "Avoid public WiFi for banking transactions.",
        "Always verify UPI IDs before sending money."
    ];

    return (

        <div className="flex flex-col items-center justify-center py-16">

            <h1 className="text-5xl font-bold text-blue-700 mb-4">
                Banking Assistance Website
            </h1>

            <p className="text-xl mb-10 text-center max-w-2xl">
                Helping beginners and senior citizens understand banking services easily.
            </p>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">

                <div className="bg-white shadow-lg rounded-2xl p-8 w-72 text-center">
                    <h2 className="text-2xl font-bold mb-4">
                        Banking Help
                    </h2>

                    <p>
                        Learn banking concepts in simple language.
                    </p>
                </div>

                <div className="text-center py-20">

                    <h1 className="text-6xl font-bold text-blue-700 mb-6">
                        Welcome to BankAssist
                    </h1>

                    <p className="text-2xl text-gray-700">
                        Smart Banking Assistance Platform
                    </p>

                </div>

                <div className="bg-white shadow-lg rounded-2xl p-8 w-72 text-center">
                    <h2 className="text-2xl font-bold mb-4">
                        EMI Calculator
                    </h2>

                    <p>
                        Calculate loan EMI quickly and easily.
                    </p>
                </div>

                <div className="bg-white shadow-lg rounded-2xl p-8 w-72 text-center">
                    <h2 className="text-2xl font-bold mb-4">
                        Voice Assistant
                    </h2>

                    <p>
                        Ask banking questions with voice support.
                    </p>
                </div>

            </div>

            {/* Banking Tips */}
            <div className="bg-blue-700 text-white p-8 rounded-2xl shadow-lg w-[90%] max-w-4xl">

                <h2 className="text-3xl font-bold mb-6 text-center">
                    Banking Safety Tips
                </h2>

                <div className="grid md:grid-cols-2 gap-4">

                    {tips.map((tip, index) => (

                        <div
                            key={index}
                            className="bg-white text-black shadow-lg rounded-2xl"
                        >
                            ✅ {tip}
                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}

export default Home;