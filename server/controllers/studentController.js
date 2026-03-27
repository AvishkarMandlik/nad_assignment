const pool = require('../config/db');

// CREATE
exports.createStudent = async (req, res) => {
  const { name, email, age } = req.body;

  const result = await pool.query(
    'INSERT INTO students (name, email, age) VALUES ($1, $2, $3) RETURNING *',
    [name, email, age]
  );

  res.json(result.rows[0]);
};

// GET ALL (with pagination)
exports.getStudents = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const offset = (page - 1) * limit;

  const search = req.query.search || '';

  const data = await pool.query(
    `SELECT * FROM students 
     WHERE name ILIKE $1 OR email ILIKE $1
     ORDER BY id 
     LIMIT $2 OFFSET $3`,
    [`%${search}%`, limit, offset]
  );

  // 🔢 Total count (IMPORTANT for pagination)
  const total = await pool.query(
    `SELECT COUNT(*) FROM students 
     WHERE name ILIKE $1 OR email ILIKE $1`,
    [`%${search}%`]
  );

  res.json({
    total: total.rows[0].count,
    page,
    limit,
    data: data.rows
  });
};

// GET BY ID (with marks)
exports.getStudentById = async (req, res) => {
  const { id } = req.params;

  const student = await pool.query(
    'SELECT * FROM students WHERE id=$1',
    [id]
  );

  const marks = await pool.query(
    'SELECT * FROM marks WHERE student_id=$1',
    [id]
  );

  res.json({
    student: student.rows[0],
    marks: marks.rows
  });
};

// UPDATE
exports.updateStudent = async (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;

  const result = await pool.query(
    'UPDATE students SET name=$1, email=$2, age=$3 WHERE id=$4 RETURNING *',
    [name, email, age, id]
  );

  res.json(result.rows[0]);
};

// DELETE
exports.deleteStudent = async (req, res) => {
  const { id } = req.params;

  await pool.query('DELETE FROM students WHERE id=$1', [id]);

  res.json({ message: "Student deleted successfully" });
};