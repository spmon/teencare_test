# 🎓 TeenCare LMS - Mini Project (Product Builder Test)

Dự án Mini Web App quản lý thông tin Học sinh - Phụ huynh, đăng ký Lớp học và quản lý Gói học (Subscriptions).

> **Ghi chú từ Ứng viên:** > Do giới hạn thời gian thực hiện bài test là 60 phút, em ưu tiên việc hoàn thiện toàn bộ luồng nghiệp vụ (API, Logic xử lý điều kiện phức tạp, UI) và dựng môi trường triển khai (Docker/CI-CD). Để tránh các rủi ro về lỗi đường dẫn (path/import) trong quá trình Tech Lead chạy test, một số block code được gộp gọn. Khi dự án thực tế cần scale, hệ thống đã sẵn sàng để bóc tách theo kiến trúc Clean Architecture (MVC cho Backend và Component-based cho Frontend).

---

## 🚀 1. Hướng dẫn chạy dự án (Docker)

Dự án đã được đóng gói hoàn chỉnh với Docker (Frontend, Backend, và Database). Dữ liệu mẫu (Seed Data) sẽ tự động được khởi tạo trong lần chạy đầu tiên.

**Yêu cầu:** Máy đã cài đặt Docker và Docker Compose.

**Các bước thực hiện:**
1. Mở Terminal tại thư mục gốc của project (nơi chứa file `docker-compose.yml`).
2. Chạy lệnh sau để build và khởi động hệ thống:
   ```bash
   docker-compose up --build
Truy cập ứng dụng:

Frontend UI: http://localhost:5173

Backend API: http://localhost:3001

Database (MySQL): Chạy ở port 3306 (User: root / Pass: rootpassword)

🗄️ 2. Mô tả Database Schema
Hệ thống sử dụng MySQL với 5 bảng chính, có liên kết khóa ngoại (Foreign Key) rõ ràng:

Parents: Lưu thông tin phụ huynh (id, name, phone, email).

Students: Lưu thông tin học sinh (id, name, dob, gender, current_grade, parent_id liên kết với Parents).

Classes: Quản lý các lớp học (id, name, subject, day_of_week, time_slot, teacher_name, max_students).

Subscriptions: Quản lý gói học của học sinh (id, student_id, package_name, start_date, end_date, total_sessions, used_sessions).

ClassRegistrations: Lưu lịch sử đăng ký lớp (id, class_id, student_id, status). Đây là bảng trung tâm để xử lý logic check sĩ số và trùng lịch.

(File init.sql đi kèm đã tự động seed: 2 Phụ huynh, 3 Học sinh, 3 Lớp học và 3 Gói học mẫu).

🔌 3. Các API Endpoints Chính
Backend sử dụng Node.js/Express cung cấp các RESTful APIs chuẩn:

🧑‍👩‍👦 Parents & Students
POST /api/parents : Tạo phụ huynh mới.

POST /api/students : Tạo học sinh mới (cần truyền parent_id).

GET /api/students/:id : Lấy chi tiết học sinh (đã JOIN để trả về luôn thông tin Phụ huynh).

🏫 Classes
POST /api/classes : Khởi tạo một lớp học mới.

GET /api/classes?day={weekday} : Lấy danh sách lớp học (hỗ trợ filter theo ngày).

📝 Đăng ký lớp (Core Logic)
POST /api/classes/:class_id/register : Đăng ký học sinh vào lớp.

Logic đi kèm: Check sĩ số lớp (max_students), check trùng khung giờ (time_slot), check hạn sử dụng và số buổi của gói học (Subscriptions). Tự động trừ 1 buổi học nếu thành công.

DELETE /api/registrations/:id : Hủy đăng ký (Hỗ trợ logic hoàn trả lại buổi học vào gói nếu hủy trước 24h).

💳 Subscriptions (Gói học)
POST /api/subscriptions : Mua/Tạo gói học mới cho học sinh.

PATCH /api/subscriptions/:id/use : Trừ đi 1 buổi học (Manual update).

GET /api/subscriptions/:id : Xem trạng thái gói học hiện tại.