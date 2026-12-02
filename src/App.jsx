import "./App.css";
import { useMemo, useState } from "react";

function App() {

  // O_C Search State
  const [search, setSearch] = useState("");

  // n_c Grade Filter State
  const [grade, setGrade] = useState("All Grades");

  // n-C Sorting State
  const [sort, setSort] = useState("default");

  const [students] = useState([
    { id: 1, name: "Ahmad", age: 20, grade: "A", score: 90 },
    { id: 2, name: "Ali", age: 22, grade: "B", score: 75 },
    { id: 3, name: "Sara", age: 19, grade: "A", score: 95 },
    { id: 4, name: "Nilofar", age: 21, grade: "C", score: 45 },
    { id: 5, name: "Safora", age: 20, grade: "B", score: 80 },
    { id: 6, name: "Jamila", age: 25, grade: "A", score: 98 },
    { id: 7, name: "Zahra", age: 23, grade: "C", score: 40 },
    { id: 8, name: "Orya", age: 22, grade: "B", score: 65 },
    { id: 9, name: "Karim", age: 24, grade: "A", score: 88 },
    { id: 10, name: "Zainab", age: 20, grade: "B", score: 55 },
    { id: 11, name: "Omar", age: 21, grade: "C", score: 35 },
    { id: 12, name: "Khalid", age: 23, grade: "A", score: 85 },
     { id: 12, name: "Rahman", age: 26, grade: "A", score: 87 },
      { id: 12, name: "Asadullah", age: 29, grade: "B", score: 66},
  ]);


  // n-c Search + Filtering + Sorting
  // useMemo is Mandatory

  const filteredStudents = useMemo(() => {

    console.log("Filtering Students...");

    let result = students.filter((student) => {

      // Search by Name
      const matchName = student.name
        .toLowerCase()
        .includes(search.toLowerCase());

      // Filter by Grade
      const matchGrade =
        grade === "All Grades" || student.grade === grade;

      return matchName && matchGrade;
    });


    // n_c Sorting by Name (A-Z)

    if (sort === "name") {
      result.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }


    // n_c Sorting Score (Highest to Lowest)

    if (sort === "high") {
      result.sort((a, b) => b.score - a.score);
    }


    // n_c Sorting Score (Lowest to Highest)

    if (sort === "low") {
      result.sort((a, b) => a.score - b.score);
    }

    return result;

  }, [students, search, grade, sort]);


  // n_o  Statistics Dashboard
  // useMemo is also required here

  const statistics = useMemo(() => {

    console.log("Calculating Statistics...");

    // Total Number of Students
    const totalStudents = students.length;


    // Average Score
    const totalScore = students.reduce(
      (total, student) => total + student.score,
      0
    );

    const averageScore = totalStudents
      ? totalScore / totalStudents
      : 0;


    // Highest Score
    const highestScore = students.length
      ? Math.max(...students.map((student) => student.score))
      : 0;


    // Number of Students Who Passed (Score >= 50)
    const passedStudents = students.filter(
      (student) => student.score >= 50
    ).length;


    return {
      totalStudents,
      averageScore,
      highestScore,
      passedStudents,
    };

  }, [students]);


  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6">

        <h1 className="text-3xl font-bold text-center text-green-700 mb-8">
          Student Management System
        </h1>


        {/* n_o Statistics Dashboard */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

          <div className="bg-blue-100 p-5 rounded-xl text-center">
            <h2 className="font-semibold">Total Students</h2>

            <p className="text-3xl font-bold text-blue-700">
              {statistics.totalStudents}
            </p>
          </div>


          <div className="bg-green-100 p-5 rounded-xl text-center">
            <h2 className="font-semibold">Average Score</h2>

            <p className="text-3xl font-bold text-green-700">
              {statistics.averageScore.toFixed(2)}
            </p>
          </div>


          <div className="bg-yellow-100 p-5 rounded-xl text-center">
            <h2 className="font-semibold">Highest Score</h2>

            <p className="text-3xl font-bold text-yellow-700">
              {statistics.highestScore}
            </p>
          </div>


          <div className="bg-purple-100 p-5 rounded-xl text-center">
            <h2 className="font-semibold">Passed Students</h2>

            <p className="text-3xl font-bold text-purple-700">
              {statistics.passedStudents}
            </p>
          </div>

        </div>


        {/* O Search Input */}

        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 mb-5 focus:ring-2 ring-green-400 outline-none"
        />


        {/* n_O Grade Filtering Dropdown */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="border border-gray-300 rounded-lg p-3"
          >

            <option value="All Grades">All Grades</option>

            <option value="A">Grade A</option>

            <option value="B">Grade B</option>

            <option value="C">Grade C</option>

          </select>


          {/* n_c Sorting Dropdown */}

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 rounded-lg p-3"
          >

            <option value="default">Default Order</option>

            <option value="name">Name (A-Z)</option>

            <option value="high">Score (Highest to Lowest)</option>

            <option value="low">Score (Lowest to Highest)</option>

          </select>

        </div>


        {/* OLD CODE: Students Count */}

        <h2 className="font-bold text-xl mb-4">
          Students ({filteredStudents.length})
        </h2>


        {/* n_O: Students Table */}
        

        <div className="overflow-x-auto">

          <table className="w-full text-left border-collapse">

            <thead>

              <tr className="bg-gray-200">

                <th className="p-3">ID</th>

                <th className="p-3">Name</th>

                <th className="p-3">Age</th>

                <th className="p-3">Grade</th>

                <th className="p-3">Score</th>

              </tr>

            </thead>


            <tbody>

              {filteredStudents.map((student) => (

                <tr
                  key={student.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3">{student.id}</td>

                  <td className="p-3">{student.name}</td>

                  <td className="p-3">{student.age}</td>

                  <td className="p-3">{student.grade}</td>

                  <td className="p-3">{student.score}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>


        {/* O_C No Students Found */}

        {filteredStudents.length === 0 && (

          <div className="rounded-lg bg-red-100 p-6 mt-4 text-center">

            <p className="text-red-500 font-semibold">
              No students found!
            </p>

          </div>

        )}

      </div>

    </div>

  );
}

export default App;