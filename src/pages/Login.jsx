export default function Login() {
    return (
        <div className="flex justify-center items-center h-[80vh]">

            <div className="bg-white p-10 rounded-2xl shadow-xl w-[400px]">

                <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
                    Login
                </h1>

                <input
                    type="email"
                    placeholder="Enter Email"
                    className="w-full p-3 border rounded-lg mb-4"
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    className="w-full p-3 border rounded-lg mb-6"
                />

                <button className="w-full bg-blue-700 text-white p-3 rounded-lg">
                    Login
                </button>

            </div>
        </div>
    );
}