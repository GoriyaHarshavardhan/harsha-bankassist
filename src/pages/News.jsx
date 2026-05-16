function News() {

    const news = [

        {
            title: "RBI launches new digital banking awareness campaign",
            desc: "Customers are advised to avoid sharing OTP and banking passwords."
        },

        {
            title: "UPI transactions reach record growth",
            desc: "Digital payments are increasing rapidly across India."
        },

        {
            title: "Banks introduce stronger fraud protection",
            desc: "New AI systems are being used to detect suspicious transactions."
        },

        {
            title: "Cybersecurity awareness for banking users",
            desc: "Users are advised to use strong passwords and avoid phishing links."
        }

    ];

    return (

        <div className="min-h-screen bg-gray-100 p-10">

            <h1 className="text-4xl font-bold text-blue-700 text-center mb-10">
                Banking News & Updates
            </h1>

            <div className="grid md:grid-cols-2 gap-8">

                {news.map((item, index) => (

                    <div
                        key={index}
                        className="bg-white p-6 rounded-2xl shadow-lg"
                    >

                        <h2 className="text-2xl font-bold mb-4">
                            {item.title}
                        </h2>

                        <p>
                            {item.desc}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default News;