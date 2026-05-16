function Contact() {

    return (

        <div className="flex justify-center items-center min-h-screen">

            <div className="bg-white shadow-xl rounded-2xl p-10 w-[500px]">

                <h1 className="text-4xl font-bold text-blue-700 text-center mb-8">
                    Contact Support
                </h1>

                <div className="space-y-6 text-lg">

                    <div className="bg-gray-100 p-4 rounded-xl">
                        📞 Customer Care: 1800-123-456
                    </div>

                    <div className="bg-gray-100 p-4 rounded-xl">
                        📧 Email: support@bankassist.com
                    </div>

                    <div className="bg-gray-100 p-4 rounded-xl">
                        🏦 Visit nearest bank branch for help.
                    </div>

                    <div className="bg-gray-100 p-4 rounded-xl">
                        ⏰ Support Available: 24 × 7
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Contact;