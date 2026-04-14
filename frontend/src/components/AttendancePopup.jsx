import axios from "axios";

const AttendancePopup = ({ classId, studentName, timer, closePopup }) => {
 const markAttendance = async () => {
  try {
    console.log("CLASS ID:", classId);
    console.log("STUDENT:", studentName);

    const res = await axios.post(
      "http://localhost:5004/student/mark-attendance",
      {
        studentName,
        classId,
      }
    );

    console.log("RESPONSE:", res.data);

    alert(res.data.message);
    closePopup();
  } catch (err) {
    console.log("ERROR:", err.response?.data || err.message);
  }
};

  return (
    <div>
      <h2>Live Class</h2>
      <p>Time Left: {timer}</p>

      <button onClick={markAttendance}>
        Mark Attendance
      </button>

      <button onClick={closePopup}>Close</button>
    </div>
  );
};

export default AttendancePopup;