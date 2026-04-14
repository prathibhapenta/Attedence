const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./attendance.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject TEXT,
      startTime TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS attendance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      studentName TEXT,
      classId INTEGER,
      status TEXT,
      markedTime TEXT
    )
  `);
});

module.exports = db;