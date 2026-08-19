import React, { useState } from "react";
import "./App.css";

function App() {
  const [studentName, setStudentName] = useState("");
  const [rollNumber, setRollNumber] = useState("");

  const [marks, setMarks] = useState({
    tamil: "",
    english: "",
    maths: "",
    science: "",
    social: "",
  });

  const [result, setResult] = useState(null);

  // Input values change செய்ய
  const handleChange = (e) => {
    const { name, value } = e.target;

    setMarks({
      ...marks,
      [name]: value,
    });
  };

  // Calculate button click
  const calculateResult = () => {
    const tamil = Number(marks.tamil);
    const english = Number(marks.english);
    const maths = Number(marks.maths);
    const science = Number(marks.science);
    const social = Number(marks.social);

    const total = tamil + english + maths + science + social;
    const average = total / 5;

    let grade;

    if (average >= 90) {
      grade = "A+";
    } else if (average >= 80) {
      grade = "A";
    } else if (average >= 70) {
      grade = "B";
    } else if (average >= 60) {
      grade = "C";
    } else if (average >= 50) {
      grade = "D";
    } else {
      grade = "F";
    }

    // ஒவ்வொரு subject-லும் 35 marks pass
    const pass =
      tamil >= 35 &&
      english >= 35 &&
      maths >= 35 &&
      science >= 35 &&
      social >= 35;

    const finalResult = pass ? "PASS" : "FAIL";

    setResult({
      total,
      average,
      grade,
      finalResult,
    });
  };

  return (
    <div className="container">
      <div className="result-card">
        <h1>🎓 Student Result Calculator</h1>

        <div className="input-group">
          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter student name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Roll Number</label>
          <input
            type="text"
            placeholder="Enter roll number"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
          />
        </div>

        <h2>Enter Subject Marks</h2>

        <div className="marks-grid">
          <div className="input-group">
            <label>Tamil</label>
            <input
              type="number"
              name="tamil"
              placeholder="Enter marks"
              value={marks.tamil}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>English</label>
            <input
              type="number"
              name="english"
              placeholder="Enter marks"
              value={marks.english}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Maths</label>
            <input
              type="number"
              name="maths"
              placeholder="Enter marks"
              value={marks.maths}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Science</label>
            <input
              type="number"
              name="science"
              placeholder="Enter marks"
              value={marks.science}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Social Science</label>
            <input
              type="number"
              name="social"
              placeholder="Enter marks"
              value={marks.social}
              onChange={handleChange}
            />
          </div>
        </div>

        <button onClick={calculateResult}>
          Calculate Result
        </button>

        {result && (
          <div className="result-box">
            <h2>📋 Student Result</h2>

            <p>
              <strong>Name:</strong> {studentName}
            </p>

            <p>
              <strong>Roll Number:</strong> {rollNumber}
            </p>

            <p>
              <strong>Total Marks:</strong> {result.total} / 500
            </p>

            <p>
              <strong>Average:</strong> {result.average.toFixed(2)}%
            </p>

            <p>
              <strong>Grade:</strong> {result.grade}
            </p>

            <p>
              <strong>Result:</strong>{" "}
              <span
                className={
                  result.finalResult === "PASS" ? "pass" : "fail"
                }
              >
                {result.finalResult}
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;