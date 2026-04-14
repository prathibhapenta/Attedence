import React, { useEffect, useState } from "react";
import axios from "axios";

const AttendanceTable = ({ classId }) => {
  const [attendance, setAttendance] = useState([]);

  const fetchAttendance = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5004/admin/attendance/${classId}`
      );

      console.log("ADMIN DATA:", res.data); // 🔥 DEBUG

      setAttendance(res.data);
    } catch (err) {
      console.log("FETCH ERROR:", err.message);
    }
  };

  useEffect(() => {
    if (!classId) return;

    fetchAttendance();

    const interval = setInterval(() => {
      fetchAttendance();
    }, 2000);

    return () => clearInterval(interval);
  }, [classId]);

  return (
    <div>
      <h2>Attendance</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Student</th>
            <th>Status</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map((item) => (
            <tr key={item.id}>
              <td>{item.studentName}</td>
              <td>{item.status}</td>
              <td>{item.markedTime}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTable;