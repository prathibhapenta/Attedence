import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Attedance.css";

// SAFE DATE FORMATTER
const formatDate = (dateStr) => {
  if (!dateStr) return "Class not started";

  const d = new Date(dateStr);

  if (isNaN(d.getTime())) return "Class not started";

  return d.toLocaleString("en-GB");
};

const Attendance = () => {
  const [attendance, setAttendance] = useState([]);

  // FETCH DATA
  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5004/admin/attendance");
      setAttendance(res.data);
    } catch (err) {
      console.log("Error fetching attendance:", err);
    }
  };

  // DELETE ATTENDANCE
  const deleteAttendance = async (id) => {
    try {
      const res = await axios.delete(
        `http://localhost:5004/admin/attendance/${id}`
      );

      alert(res.data.message);

      // refresh table after delete
      fetchData();
    } catch (err) {
      console.log("Delete error:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="attendance-container">
      <h2>Attendance Records</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Status</th>
              <th>Subject</th>
              <th>Class Start</th>
              <th>Marked Time</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {attendance.length > 0 ? (
              attendance.map((item) => (
                <tr key={item.id}>
                  <td>{item.studentName}</td>
                  <td>
                    <span
                      style={{
                        color:
                          item.status === "Present"
                            ? "green"
                            : "red",
                        fontWeight: "bold",
                      }}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>{item.subject}</td>
                  <td>{formatDate(item.startTime)}</td>
                  <td>{formatDate(item.markedTime)}</td>

                  {/* DELETE BUTTON */}
                  <td>
                    <button
                      onClick={() => deleteAttendance(item.id)}
                      style={{
                        background: "#ef4444",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No Attendance Data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;