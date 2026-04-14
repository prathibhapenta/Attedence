const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

const getTime = () => new Date().toISOString();

let currentClassId = null;

/* ================= START CLASS ================= */
app.post("/admin/start-class", (req, res) => {
  const subject = req.body.subject || "General";
  const startTime = getTime();

  db.run(
    `INSERT INTO classes (subject, startTime) VALUES (?, ?)`,
    [subject, startTime],
    function (err) {
      if (err) return res.status(500).json(err.message);

      const classId = this.lastID;
      currentClassId = classId;

      io.emit("classStarted", {
        classId,
        subject,
        startTime,
      });

      setTimeout(() => markAbsentStudents(classId), 15 * 60 * 1000);

      res.json({ classId, subject, startTime });
    }
  );
});

/* ================= MARK ATTENDANCE ================= */
app.post("/student/mark-attendance", (req, res) => {
  console.log("REQ BODY:", req.body);

  const studentName = req.body.studentName;
  const classId = Number(req.body.classId);

  if (!studentName || !classId) {
    return res.status(400).json({ message: "Missing data" });
  }

  const markedTime = getTime();

  db.run(
    `INSERT INTO attendance (studentName, classId, status, markedTime)
     VALUES (?, ?, ?, ?)`,
    [studentName, classId, "Present", markedTime],
    function (err) {
      if (err) {
        console.log("DB ERROR:", err.message);
        return res.status(500).json({ message: err.message });
      }

      res.json({ message: "Attendance Marked Successfully" });
    }
  );
});

/* ================= AUTO ABSENT ================= */
const markAbsentStudents = (classId) => {
  db.all(`SELECT name FROM students`, [], (err, students) => {
    if (err) return console.log(err.message);

    students.forEach((s) => {
      db.get(
        `SELECT * FROM attendance WHERE studentName=? AND classId=?`,
        [s.name, classId],
        (err, row) => {
          if (err) return console.log(err.message);

          if (!row) {
            db.run(
              `INSERT INTO attendance (studentName, classId, status, markedTime)
               VALUES (?, ?, ?, ?)`,
              [s.name, classId, "Absent", getTime()]
            );
          }
        }
      );
    });
  });
};

/* ================= GET ATTENDANCE ================= */
app.get("/admin/attendance", (req, res) => {
  db.all(
    `SELECT a.id, a.studentName, a.status, a.markedTime, c.subject, c.startTime
     FROM attendance a
     LEFT JOIN classes c ON a.classId = c.id
     ORDER BY a.id DESC`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json(err.message);

      res.json(rows);
    }
  );
});

/* ================= DELETE ================= */
app.delete("/admin/attendance/:id", (req, res) => {
  db.run(
    `DELETE FROM attendance WHERE id=?`,
    [req.params.id],
    function (err) {
      if (err) return res.status(500).json(err.message);

      res.json({ message: "Deleted" });
    }
  );
});

/* ================= SOCKET ================= */
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
});

/* ================= SERVER ================= */
server.listen(5004, () => {
  console.log("Server running on http://localhost:5004");
});