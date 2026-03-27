CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    age INT
);

CREATE TABLE marks (
    id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(id) ON DELETE CASCADE,
    subject VARCHAR(50),
    score INT
);

select * from students
-- insert mks
INSERT INTO marks (student_id, subject, score)
VALUES 
(1, 'Math', 90),
(1, 'Science', 85),
(2, 'Math', 75);