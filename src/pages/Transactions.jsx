function Transactions() {

    const transactions = [

        {
            id: 1,
            type: "UPI Payment",
            amount: "₹500",
            status: "Successful"
        },

        {
            id: 2,
            type: "ATM Withdrawal",
            amount: "₹2000",
            status: "Successful"
        },

        {
            id: 3,
            type: "Electricity Bill",
            amount: "₹1500",
            status: "Pending"
        },

        {
            id: 4,
            type: "Salary Credit",
            amount: "₹45,000",
            status: "Successful"
        }

    ];

    return (

        <div className="min-h-screen bg-gray-100 p-10">

            <h1 className="text-4xl font-bold text-blue-700 text-center mb-10">
                Transaction History
            </h1>

            <div className="max-w-4xl mx-auto space-y-6">

                {transactions.map((item) => (

                    <div
                        key={item.id}
                        className="bg-white p-6 rounded-2xl shadow-lg flex justify-between items-center"
                    >

                        <div>

                            <h2 className="text-2xl font-bold">
                                {item.type}
                            </h2>

                            <p className="text-gray-600">
                                Transaction ID: {item.id}
                            </p>

                        </div>

                        <div className="text-right">

                            <p className="text-xl font-bold">
                                {item.amount}
                            </p>

                            <p
                                className={
                                    item.status === "Successful"
                                        ? "text-green-600 font-bold"
                                        : "text-yellow-600 font-bold"
                                }
                            >
                                {item.status}
                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Transactions;