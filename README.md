// Cấu trúc thư mục dự án Todo_list
/- Backend: 
/-- src: 
/- config: # Nơi kết nối Db và trả về thông báo kết nối thành công hay chưa
/- controllers: # Nơi xử lý logic api của dự án
/- model: # Nơi định nghĩa bảng,các trường của bảng trong database dự án
/- routes: # Nơi định tuyến APi dự án

/-- server.js: File khởi tạo server(Cho phép FE kết nối với BE)
/-- .env: file lưu giữ các biến môi trường (Dữ liệu quan trọng) ở đây là đường dẫn MongoDb và cổng BE
/-- gitinore: file cấu hình trong Git, dùng để khai báo những file hoặc thư mục mà Git sẽ bỏ qua, không theo dõi và không commit lên repository.

/- Frontend:
/-- public: file lưu ảnh của dự án

/-- src:
/- components:
/+ ui: chứa các file xử lý giao diện của dự án
/+ AddTask.jsx: file xử lý logic thêm task của dự án.
/+ DateTimeFilter.jsx: file xử lý logic lọc task theo thời gian
/+ Footer, Header: file xử lý giao diện đầu và chân trang dự án
/+ StatsAndFillters.jsx: file lọc task theo từng trạng thái (Hoàn thành hay chưa)
/+ TaskCard.jsx: file xử lý nút xóa, cập nhật tên, trạng thái task 
/+ TaskEmptyState.jsx: file xử lý giao diện khi không có task nào
/+ TaskList.jsx: file hiển thị toàn bộ dữ liệu ra giao diện dự án
/+ TaskListPagination.jsx: file xử lý logic phân trang dự án

/-- lib:
/- axios.js: file định nghĩa axios để sử dụng dễ dàng hơn
/- data.js: file chứa dữ liệu của trạng thái khi lọc task

/-- pages:
/- HomePage.jsx: file trang chính của ứng dụng Todo. Quản lý state, gọi API để lấy dữ liệu, áp dụng bộ lọc, phân trang và render toàn bộ UI bằng các component con.
/- NotFound.jsx: file xử lý giao diện khi truy cập sai đường dẫn dự án

