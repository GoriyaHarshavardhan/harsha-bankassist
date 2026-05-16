import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "./pages/Home";
import Help from "./pages/Help";
import Calculator from "./pages/Calculator";
import Login from "./pages/Login";
import Chatbot from "./pages/chatbot";
import Contact from "./pages/Contact";
import News from "./pages/News";
import Feedback from "./pages/Feedback";
import FAQ from "./pages/FAQ";
import Eligibility from "./pages/Eligibility";
import Transactions from "./pages/Transactions";
import ExpenseTracker from "./pages/ExpenseTracker";
import BudgetPlanner from "./pages/BudgetPlanner";


function App() {

  const [time, setTime] = useState(new Date());

  useEffect(() => {

    const timer = setInterval(() => {

      setTime(new Date());

    }, 1000);

    return () => clearInterval(timer);

  }, []);

  return (

    <BrowserRouter>

      <div className="min-h-screen bg-gray-100 text-black">

        {/* Navbar */}
        <nav className="bg-blue-800 text-white p-4 shadow-lg sticky top-0 z-50">

          <div className="max-w-7xl mx-auto flex justify-between items-center">

            <div>

              <h1 className="text-2xl font-bold">
                BankAssist
              </h1>

              <div className="text-sm">

                <p>
                  {time.toLocaleDateString()}
                </p>

                <p>
                  {time.toLocaleTimeString()}
                </p>

              </div>

            </div>

            <div className="space-x-5 text-sm md:text-base">

              <Link to="/">Home</Link>

              <Link to="/help">Help</Link>

              <Link to="/calculator">Calculator</Link>

              <Link to="/chatbot">Chatbot</Link>

              <Link to="/login">Login</Link>

              <Link to="/contact">Contact</Link>

              <Link to="/news">News</Link>

              <Link to="/feedback">Feedback</Link>

              <Link to="/faq">FAQ</Link>

              <Link to="/eligibility">Eligibility</Link>

              <Link to="/transactions">Transactions</Link>

              <Link to="/expenses">Expenses</Link>

              <Link to="/budget">Budget</Link>


            </div>

          </div>

        </nav>

        {/* Routes */}
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/help" element={<Help />} />

          <Route path="/calculator" element={<Calculator />} />

          <Route path="/chatbot" element={<Chatbot />} />

          <Route path="/login" element={<Login />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/news" element={<News />} />

          <Route path="/feedback" element={<Feedback />} />

          <Route path="/faq" element={<FAQ />} />

          <Route path="/eligibility" element={<Eligibility />} />

          <Route path="/transactions" element={<Transactions />} />

          <Route path="/expenses" element={<ExpenseTracker />} />

          <Route path="/budget" element={<BudgetPlanner />} />


        </Routes>

        {/* Footer */}
        <footer className="bg-blue-800 text-white text-center p-4 mt-10">

          © 2026 BankAssist | Banking Assistance Platform

        </footer>

      </div>

    </BrowserRouter>
  );
}

export default App;