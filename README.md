# Fullstack User Management & RBAC (IT4409)

Ứng dụng web Fullstack Quản lý Người dùng và Phân quyền theo vai trò (RBAC – Role-Based Access Control).

## Cấu trúc thư mục

```text
.
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   ├── seed.js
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

## Chạy ở máy local

1. Cài dependencies Backend:
   ```bash
   cd backend
   npm install
   ```
2. Tạo file `backend/.env` từ `backend/.env.example` và điền `MONGODB_URI`, `JWT_SECRET`.
3. Cập nhật thông tin sinh viên/nhóm BTL trong `backend/seed.js` rồi chạy:
   ```bash
   node seed.js
   ```
4. Khởi động Backend:
   ```bash
   npm start
   ```
5. Mở `frontend/index.html` bằng **VS Code Live Server** (`http://127.0.0.1:5500`).
