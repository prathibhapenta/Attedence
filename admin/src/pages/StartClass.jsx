import React, { useState } from "react";
import axios from "axios";
import "./StartClass.css";

const StartClass = () => {
  const [subject, setSubject] = useState("");

  const startClass = async () => {
    const res = await axios.post("http://localhost:5004/admin/start-class", {
      subject,
    });

    alert("Class Started: " + res.data.classId);
  };

  return (
    <div className="start-class-container">
      <h2>Start Class</h2>

      <input
        placeholder="Enter subject (HTML, CSS...)"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <button onClick={startClass}>Start Class</button>
    </div>
  );
};

export default StartClass;