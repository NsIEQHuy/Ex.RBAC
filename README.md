# IT4409 – Bài tập Fullstack: Quản lý Người dùng & Phân quyền RBAC

Sinh viên thực hiện: **Trương Quang Huy** – MSSV: **20235113** (`huy.tq235113@sis.hust.edu.vn`)

## 1. Cấu trúc dự án

```text
.
├── .gitignore
├── README.md
├── backend/
│   ├── package.json
│   ├── seed.js
│   ├── server.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Permission.js
│   │   ├── Role.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── permissions.js
│   │   ├── roles.js
│   │   └── users.js
│   └── utils/
│       ├── http.js
│       └── rbac.js
├── frontend/
│   └── index.html
└── postman/
    └── rbac-t01-t24.json
```

## 2. Chạy ở máy local

### Backend
1. Tạo file `backend/.env` và điền các biến môi trường cần thiết:
   - `MONGODB_URI`: chuỗi kết nối tới MongoDB Atlas (database `it4409_rbac`)
   - `JWT_SECRET`: chuỗi bí mật ngẫu nhiên (≥ 32 ký tự)
   - `PORT`: `3001`
   - `CORS_ORIGINS`: danh sách origin được phép (ví dụ `http://127.0.0.1:5500,http://localhost:5500`)
2. Cài dependencies, nạp dữ liệu mẫu và chạy server:
   ```bash
   cd backend
   npm install
   npm run seed
   npm start
   ```

### Frontend
Mở `frontend/index.html` bằng **VS Code Live Server** (`http://127.0.0.1:5500`) — không mở trực tiếp qua `file://` để tránh lỗi CORS.

### Kiểm thử Postman (T01–T24)
Import file `postman/rbac-t01-t24.json` vào Postman, kiểm tra biến `baseUrl` (`http://localhost:3001/api/v1` hoặc URL Backend online), rồi chạy **Collection Runner**.

## 3. Tài khoản mẫu (sau khi `npm run seed`)
- Cá nhân (`super-admin`): `huy.tq235113@sis.hust.edu.vn` / `Admin@2026`
- 4 tài khoản kiểm thử giảng viên:
  - `gv.admin@sis.hust.edu.vn` / `GvAdmin@2026` (`super-admin`)
  - `gv.manager@sis.hust.edu.vn` / `GvManager@2026` (`user-manager`)
  - `gv.auditor@sis.hust.edu.vn` / `GvAuditor@2026` (`auditor`)
  - `gv.member@sis.hust.edu.vn` / `GvMember@2026` (`member`)
