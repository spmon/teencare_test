CREATE TABLE Parents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    email VARCHAR(255)
);


CREATE TABLE Students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    dob DATE,
    gender VARCHAR(10),
    current_grade VARCHAR(50),
    parent_id INT,
    FOREIGN KEY (parent_id) REFERENCES Parents(id) ON DELETE CASCADE
);


CREATE TABLE Classes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    day_of_week VARCHAR(20),
    time_slot VARCHAR(50),
    teacher_name VARCHAR(255),
    max_students INT DEFAULT 20
);


CREATE TABLE Subscriptions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT,
    package_name VARCHAR(255),
    start_date DATE,
    end_date DATE,
    total_sessions INT NOT NULL,
    used_sessions INT DEFAULT 0,
    FOREIGN KEY (student_id) REFERENCES Students(id) ON DELETE CASCADE
);


CREATE TABLE ClassRegistrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    class_id INT,
    student_id INT,
    status VARCHAR(20) DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (class_id) REFERENCES Classes(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES Students(id) ON DELETE CASCADE
);



INSERT INTO Parents (name, phone, email) VALUES 
('Nguyễn Văn A', '0901234567', 'nva@gmail.com'),
('Trần Thị B', '0987654321', 'ttb@gmail.com');


INSERT INTO Students (name, dob, gender, current_grade, parent_id) VALUES 
('Nguyễn Học Sinh 1', '2010-05-15', 'Nam', 'Lớp 10', 1),
('Nguyễn Học Sinh 2', '2012-08-20', 'Nữ', 'Lớp 8', 1),
('Trần Học Sinh 3', '2011-02-10', 'Nam', 'Lớp 9', 2);


INSERT INTO Classes (name, subject, day_of_week, time_slot, teacher_name, max_students) VALUES 
('Toán 10 Cơ Bản', 'Toán', 'Monday', '18:00-19:30', 'Thầy Cường', 15),
('Văn 8 Nâng Cao', 'Văn', 'Tuesday', '19:30-21:00', 'Cô Hoa', 20),
('Anh 9 Giao Tiếp', 'Tiếng Anh', 'Monday', '18:00-19:30', 'Thầy John', 10);


INSERT INTO Subscriptions (student_id, package_name, start_date, end_date, total_sessions, used_sessions) VALUES 
(1, 'Gói Toán Tháng 3', '2026-03-01', '2026-04-01', 10, 0),
(2, 'Gói Văn Tháng 3', '2026-03-01', '2026-04-01', 8, 0),
(3, 'Gói Tiếng Anh 3 Tháng', '2026-03-01', '2026-06-01', 24, 0);