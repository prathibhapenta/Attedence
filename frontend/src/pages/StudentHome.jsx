import React, { useEffect, useState, useRef } from "react";
import io from "socket.io-client";
import axios from "axios";
import "./StudentHome.css";

const socket = io("http://localhost:5004");

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
};

const StudentHome = () => {
  const [popup, setPopup] = useState(false);
  const [classId, setClassId] = useState(null);
  const [timer, setTimer] = useState(900);
  const [subject, setSubject] = useState("No Active Class");

  const intervalRef = useRef(null);

  const studentName = "Prathibha";

  useEffect(() => {
    socket.on("classStarted", (data) => {
      console.log("CLASS STARTED:", data);

      setSubject(data.subject);
      setClassId(data.classId);
      setPopup(true);

      startTimer();
    });

    return () => {
      socket.off("classStarted");
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const startTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    setTimer(900);

    intervalRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setPopup(false);
          setSubject("Class Ended");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const closePopup = () => {
    setPopup(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  // ✅ MARK ATTENDANCE
 const markAttendance = async () => {
  try {
    if (!classId) {
      alert("No active class");
      return;
    }

    console.log("Sending:", { studentName, classId });

    const res = await axios.post(
      "http://localhost:5004/student/mark-attendance",
      {
        studentName,
        classId: Number(classId),
      }
    );

    alert(res.data.message);
    setPopup(false);
  } catch (err) {
    console.log(err.response?.data || err.message);
    alert("Failed");
  }
};

  return (
    <div className="student-container">

      {/* HEADER */}
      <h1 className="live-title">LIVE CLASS</h1>

      {/* INFO */}
      <div className="info">
        <p><b>Student:</b> {studentName}</p>
        <p><b>Subject:</b> {subject}</p>
        <p><b>Timer:</b> {formatTime(timer)}</p>
      </div>

      {/* POPUP TOP LEFT */}
      {popup && (
        <div className="overlay">
          <div className="popup">
            <div className="popup-header">
              
              <h2>Live Class Started</h2>
            </div>

            <p className="popup-text">
              Subject: <b>{subject}</b><br />
              Please mark your attendance
            </p>

            <div className="timer">{formatTime(timer)}</div>

            <button className="submit-btn" onClick={markAttendance}>
              Mark Attendance
            </button>

            <button className="close-btn" onClick={closePopup}>
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default StudentHome;