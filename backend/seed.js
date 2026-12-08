require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Permission = require("./models/Permission");
const Role = require("./models/Role");
const User = require("./models/User");

const PERMISSIONS = [
  ["users:read", "Xem danh sách và chi tiết người dùng"],
  ["users:create", "Tạo người dùng"],
  ["users:update", "Sửa thông tin, khóa/mở khóa người dùng"],
  ["users:delete", "Xóa người dùng"],
  ["roles:read", "Xem vai trò và quyền của vai trò"],
  ["roles:create", "Tạo vai trò"],
  ["roles:update", "Sửa vai trò, thay bộ quyền của vai trò"],
  ["roles:delete", "Xóa vai trò"],
  ["roles:assign", "Gán / gỡ vai trò cho người dùng"],
  ["permissions:read", "Xem danh mục quyền"],
].map(([code, description]) => ({
  code,
  resource: code.split(":")[0],
  action: code.split(":")[1],
  description,
}));

// 4 vai trò hệ thống (isSystem = true) đúng ma trận mục II.1.5 + 1 vai trò tự tạo
const ROLES = [
  {
    code: "super-admin",
    name: "Quản trị viên tối cao",
    description: "Toàn quyền quản trị hệ thống",
    isSystem: true,
    permissions: PERMISSIONS.map((p) => p.code),
  },
  {
    code: "user-manager",
    name: "Quản lý người dùng",
    description: "Xem, tạo, cập nhật người dùng và gán vai trò trong phạm vi quyền",
    isSystem: true,
    permissions: [
      "users:read",
      "users:create",
      "users:update",
      "roles:read",
      "roles:assign",
      "permissions:read",
    ],
  },
  {
    code: "auditor",
    name: "Kiểm toán viên",
    description: "Chỉ xem danh sách người dùng, vai trò và danh mục quyền",
    isSystem: true,
    permissions: ["users:read", "roles:read", "permissions:read"],
  },
  {
    code: "member",
    name: "Thành viên",
    description: "Người dùng thông thường, chỉ xem hồ sơ cá nhân",
    isSystem: true,
    permissions: [],
  },
  {
    code: "tro-giang",
    name: "Trợ giảng",
    description: "Vai trò tùy chỉnh hỗ trợ xem danh sách người dùng và vai trò",
    isSystem: false,
    permissions: ["users:read", "roles:read"],
  },
];

// LƯU Ý: Thay thông tin bản thân, thành viên nhóm BTL và các bạn xung quanh trước khi chạy seed!
// Giữ nguyên 4 tài khoản gv.* bên dưới để giảng viên kiểm tra trên bản online (mục 1.2 báo cáo).
const USERS = [
  // 1. Bản thân ở vị trí đầu tiên (super-admin) 
  {
    email: "huy.tq235113@sis.hust.edu.vn",
    fullName: "Trương Quang Huy",
    phone: "+84867733460",
    password: "Admin@2026",
    roles: ["super-admin"],
  },
  // 2. Thành viên nhóm BTL (user-manager, auditor) 
  {
    email: "ngan.ptt225369@sis.hust.edu.vn",
    fullName: "Phạm Thị Thùy Ngân",
    phone: "+84912345679",
    password: "Member@2026",
    roles: ["user-manager"],
  },
  {
    email: "thi.hv239753@sis.hust.edu.vn",
    fullName: "Hoàng Văn Thi ",
    phone: "+84912345681",
    password: "Member@2026",
    roles: ["member", "tro-giang"],
  },
  {
    email: "anh.nvd239755@sis.hust.edu.vn",
    fullName: "Nguyễn Vũ Duy Anh",
    phone: "+84912345682",
    password: "Member@2026",
    roles: ["member"],
  },
  
  // 3. 4 tài khoản riêng cho giảng viên kiểm tra trên bản online (mục 1.2 báo cáo)
  {
    email: "gv.admin@sis.hust.edu.vn",
    fullName: "GV Super Admin",
    phone: null,
    password: "GvAdmin@2026",
    roles: ["super-admin"],
  },
  {
    email: "gv.manager@sis.hust.edu.vn",
    fullName: "GV User Manager",
    phone: null,
    password: "GvManager@2026",
    roles: ["user-manager"],
  },
  {
    email: "gv.auditor@sis.hust.edu.vn",
    fullName: "GV Auditor",
    phone: null,
    password: "GvAuditor@2026",
    roles: ["auditor"],
  },
  {
    email: "gv.member@sis.hust.edu.vn",
    fullName: "GV Member",
    phone: null,
    password: "GvMember@2026",
    roles: ["member"],
  },
];

async function runSeed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Promise.all([
      Permission.deleteMany({}),
      Role.deleteMany({}),
      User.deleteMany({}),
    ]);
    await Promise.all([Permission.init(), Role.init(), User.init()]);

    await Permission.insertMany(PERMISSIONS);
    const roles = await Role.insertMany(ROLES);
    const roleId = Object.fromEntries(roles.map((r) => [r.code, r._id]));

    // Gán createdAt giảm dần để USERS[0] (bản thân) luôn ở vị trí đầu tiên khi sort=-createdAt
    const now = Date.now();
    for (let i = 0; i < USERS.length; i++) {
      const u = USERS[i];
      const ts = new Date(now - i * 1000);
      await User.create({
        email: u.email,
        fullName: u.fullName,
        phone: u.phone ?? null,
        passwordHash: await bcrypt.hash(u.password, 10),
        roles: u.roles.map((code) => roleId[code]),
        createdAt: ts,
        updatedAt: ts,
      });
    }

    console.log(
      `Đã tạo ${PERMISSIONS.length} quyền, ${roles.length} role, ${USERS.length} người dùng.`
    );
  } catch (err) {
    console.error("Seed error:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();
