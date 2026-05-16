function Help() {
    return (
        <div className="min-h-screen bg-gray-100 p-10">

            <h1 className="text-4xl font-bold text-blue-700 mb-8 text-center">
                Banking Help Guide
            </h1>

            <div className="grid md:grid-cols-2 gap-6">

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-2xl font-bold mb-3">
                        What is a Savings Account?
                    </h2>

                    <p>
                        A savings account is used to safely save money in a bank and earn interest.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-2xl font-bold mb-3">
                        What is UPI?
                    </h2>

                    <p>
                        UPI (Unified Payments Interface) allows instant money transfer using mobile apps.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-2xl font-bold mb-3">
                        What is KYC?
                    </h2>

                    <p>
                        KYC means Know Your Customer. Banks verify identity using Aadhaar, PAN, etc.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-2xl font-bold mb-3">
                        What is EMI?
                    </h2>

                    <p>
                        EMI is the monthly amount paid towards loan repayment.
                    </p>
                </div>

            </div>
        </div>
    );
}

export default Help;