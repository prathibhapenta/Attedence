import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./Home.css";

const Home = () => {
  const [attendanceCount, setAttendanceCount] = useState(0);
  const [classCount, setClassCount] = useState(0);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5004/admin/attendance");

      setAttendanceCount(res.data.length);

      // simple unique class count
      const uniqueClasses = new Set(res.data.map(item => item.subject));
      setClassCount(uniqueClasses.size);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      <Navbar />

      

      <p className="subtitle">
        Welcome Manage classes and track student attendance in real time.
      </p>

      <div className="card-container">

        <div className="card">
          <h2>Total Attendance</h2>
          <p>{attendanceCount}</p>
        </div>

        <div className="card">
          <h2>Active Classes</h2>
          <p>{classCount}</p>
        </div>

        <div className="card">
          <h2>System Status</h2>
          <p className="active">Live</p>
        </div>

      </div>
    </div>
  );
};

export default Home;