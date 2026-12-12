import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.get("/api/students", async (req, res) => {
  try {
    const search = (req.query.search || "").trim();
    const [rows] = await pool.query(
      `SELECT * FROM students
       WHERE name LIKE ? OR email LIKE ? OR department LIKE ?
       ORDER BY id DESC`,
      [`%${search}%`, `%${search}%`, `%${search}%`]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch students", error: error.message });
  }
});

app.post("/api/students", async (req, res) => {
  try {
    const { name, email, department, year, phone } = req.body;
    if (!name?.trim() || !email?.trim() || !department?.trim() || !year) {
      return res.status(400).json({ message: "Name, email, department and year are required." });
    }
    const [result] = await pool.query(
      "INSERT INTO students (name,email,department,year,phone) VALUES (?,?,?,?,?)",
      [name.trim(), email.trim(), department.trim(), Number(year), phone || null]
    );
    const [rows] = await pool.query("SELECT * FROM students WHERE id = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(error.code === "ER_DUP_ENTRY" ? 409 : 500)
      .json({ message: error.code === "ER_DUP_ENTRY" ? "Email already exists." : "Unable to add student." });
  }
});

app.put("/api/students/:id", async (req, res) => {
  try {
    const { name, email, department, year, phone } = req.body;
    if (!name?.trim() || !email?.trim() || !department?.trim() || !year) {
      return res.status(400).json({ message: "Name, email, department and year are required." });
    }
    const [result] = await pool.query(
      "UPDATE students SET name=?, email=?, department=?, year=?, phone=? WHERE id=?",
      [name.trim(), email.trim(), department.trim(), Number(year), phone || null, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Student not found." });
    const [rows] = await pool.query("SELECT * FROM students WHERE id=?", [req.params.id]);
    res.json(rows[0]);
  } catch (error) {
    res.status(error.code === "ER_DUP_ENTRY" ? 409 : 500)
      .json({ message: error.code === "ER_DUP_ENTRY" ? "Email already exists." : "Unable to update student." });
  }
});

app.delete("/api/students/:id", async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM students WHERE id=?", [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: "Student not found." });
    res.json({ message: "Student deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete student." });
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Backend running at http://localhost:${port}`));