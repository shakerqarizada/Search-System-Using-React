import "./App.css";
import { useState, useMemo } from "react";

function App() {
  const [number, setNumber] = useState(2);
  const [theme, setTheme] = useState("light");
  // const squared = number * number;

  const squared = useMemo(() => {
    console.log("Calculating Square...");
    return number * number;
  },[number]);

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-2xl p-8 w-98">
          <h1 className="text-2xl font-bold mb-4">Square Calculator</h1>
          <p className="text-lg mb-4">Number: {number}</p>
          <p className="text-xl font-semibold text-blue-600 mb-6">
            Squared: {squared}
          </p>
          <button
            onClick={() => setNumber(number + 1)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Increase
          </button>

          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg"
          >
            Change Theme
          </button>

          <p>Current theme : {theme}</p>
        </div>
      </div>
    </>
  );
}

export default App;
