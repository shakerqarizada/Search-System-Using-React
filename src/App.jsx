import "./App.css";
import { useMemo, useState } from "react";
import Buttons from "./Components/Buttons.jsx";

function App() {
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState([
    "Ahmad",
    "Ali",
    "Sara",
    "Nilofar",
    "Safora",
    "Jamila",
    "Zahra",
    "Orya",
    "Karim",
    "Zainab",
    "Omar",
    "Khalid",
  ]);

  const filteredStudents = useMemo(() => {
    console.log("Filtering Students...");

    return students.filter((student) => {
      return student.toLowerCase().includes(search.toLowerCase());
    });
  }, [search, students]);

  const clearSearch = () => {
    setSearch("");
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h1 className="text-2xl font-bold mb-6 text-center">
            Student Search App
          </h1>

          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 mb-6 focus:ring-2 ring-green-400 outline-none"
          />
          <Buttons onClear={clearSearch} />

          <h2 className="font-semibold mb-3">
            Students{" "}
            <span className="text-green-600">({filteredStudents.length})</span>
          </h2>

          <div>
            {filteredStudents.map((student, index) => (
              <div key={index}>{student}</div>
            ))}
          </div>

          {filteredStudents.length === 0 && (
            <div className="rounded-lg bg-red-200 p-6">
              <p className="text-red-500">No students found</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
