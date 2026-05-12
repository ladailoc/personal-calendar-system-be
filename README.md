<div align="center">
  
# 📅 Personal Calendar System Backend
  
![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-5.x-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-6.x-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4.x-010101?style=for-the-badge&logo=socket.io&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-green?style=for-the-badge)

_Backend API cho hệ thống lịch cá nhân – xây dựng với Node.js, Express, MongoDB và Socket.IO_

[🐛 Báo lỗi](https://github.com/your-username/personal-calendar-system-be/issues)

</div>

---

## ✨ Tính năng nổi bật

🔥 **OAuth 2.0 Integration** - Đăng nhập bằng Google & Facebook  
📅 **Quản lý sự kiện thông minh** - Tạo, chỉnh sửa, xóa sự kiện với khả năng lặp lại  
🗂️ **Phân loại sự kiện** - Hệ thống category linh hoạt với màu sắc  
🔔 **Hệ thống nhắc nhở** - Reminder tùy chỉnh cho từng sự kiện  
🛡️ **Bảo mật nâng cao** - JWT authentication, rate limiting  
📧 **Email tự động** - Gửi xác thực và khôi phục mật khẩu  
☁️ **Lưu trữ đám mây** - Upload avatar với Cloudinary

---

## 🚀 Các chức năng chính

### ✅ **Quản lý người dùng**

-   Đăng ký, đăng nhập (Email/Password)
-   **Đăng nhập bằng Google & Facebook OAuth 2.0**
-   Xác thực JWT với cookie httpOnly
-   Xác minh email và khôi phục mật khẩu
-   Cập nhật thông tin hồ sơ cá nhân với avatar upload
-   Graceful shutdown với cleanup resources

### 📅 **Quản lý sự kiện (Events)**

-   CRUD đầy đủ cho sự kiện cá nhân
-   **Hỗ trợ sự kiện lặp lại** (daily, weekly, monthly, yearly)
-   **Sự kiện cả ngày** (all-day events)
-   **Quản lý trạng thái** (scheduled, in_progress, completed, cancelled)
-   **Tìm kiếm sự kiện** theo tiêu đề và mô tả
-   **Gán địa điểm và mô tả chi tiết**

### 🗂️ **Quản lý danh mục (Categories)**

-   Tạo, chỉnh sửa, xóa category
-   **Gán màu sắc** cho từng category
-   **Category mặc định** cho hệ thống
-   Liên kết category với events

### 🔔 **Hệ thống nhắc nhở (Reminders)**

-   **Tạo reminder** cho từng sự kiện
-   **Thời gian nhắc nhở tùy chỉnh**
-   CRUD đầy đủ cho reminders
-   Tích hợp với email notifications

### 📧 **Email Service & Logging**

-   **Gửi email xác thực tài khoản**
-   **Email khôi phục mật khẩu**
-   **Log email chi tiết** với trạng thái success/fail
-   **Tránh spam** với hệ thống kiểm tra

---

## 🛠️ Công nghệ sử dụng

| Công nghệ                                            | Mô tả                                 |
| ---------------------------------------------------- | ------------------------------------- |
| [Node.js](https://nodejs.org/)                       | Môi trường thực thi server-side       |
| [Express](https://expressjs.com/)                    | Framework HTTP cho API RESTful        |
| [MongoDB](https://www.mongodb.com/)                  | Cơ sở dữ liệu NoSQL linh hoạt         |
| [Mongoose](https://mongoosejs.com/)                  | ORM tương tác MongoDB                 |
| [Socket.IO](https://socket.io/)                      | Giao tiếp real-time hai chiều         |
| [Cloudinary](https://cloudinary.com/)                | Lưu trữ và xử lý hình ảnh             |
| [Nodemailer](https://nodemailer.com/)                | Gửi email xác minh và khôi phục       |
| [Passport.js](http://www.passportjs.org/)            | **Xác thực OAuth (Google, Facebook)** |
| [Bcrypt](https://www.npmjs.com/package/bcrypt)       | Mã hóa mật khẩu                       |
| [JSON Web Token (JWT)](https://jwt.io/)              | Xác thực người dùng                   |
| [Node-cron](https://www.npmjs.com/package/node-cron) | **Lập lịch công việc tự động**        |
| [Helmet](https://helmetjs.github.io/)                | **Bảo mật HTTP headers**              |
| [Morgan](https://www.npmjs.com/package/morgan)       | **HTTP request logger**               |

---

## ⚙️ Cài đặt & Khởi động

### 🔧 Yêu cầu hệ thống

-   Node.js 18+
-   MongoDB (local hoặc MongoDB Atlas)
-   Tài khoản Cloudinary (để lưu ảnh avatar)
-   SMTP Email (GMail hoặc custom domain)
-   **Google OAuth 2.0 credentials (tùy chọn)**
-   **Facebook App credentials (tùy chọn)**

### 📦 Cài đặt

```bash
# Clone dự án
git clone https://github.com/your-username/personal-calendar-system-be.git
cd personal-calendar-system-be

# Cài dependencies
npm install
```

### ⚙️ Cấu hình `.env`

Tạo tệp `.env` từ mẫu có sẵn `.env.example`, sau đó điền các thông tin:

```env
BASE_URL=http://localhost:3000
FRONTEND_URL=http://localhost:5173
PORT=3000
MONGODB_URI=mongodb+srv://<your-db-url>
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d

CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

GMAIL_USER=your_email
GMAIL_PASS=your_email_app_password

# OAuth Settings (Optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback

FB_APP_ID=your_facebook_app_id
FB_APP_SECRET=your_facebook_app_secret
FB_CALLBACK_URL=http://localhost:3000/api/auth/facebook/callback

# Additional Settings
EMAIL_ADMIN=admin@yourdomain.com
```

### ▶️ Khởi động server

```bash
# Chạy server ở chế độ dev
npm run dev

# Hoặc chạy production
npm start
```

---

## 📁 Cấu trúc thư mục

```
📦 personal-calendar-system-be/
├── 📁 src/
├    ├── 📁 controller/            # Controllers cho các API
├    ├    ├── 📄 category.controller.js    # Quản lý categories
├    ├    ├── 📄 event.controller.js       # Quản lý events
├    ├    ├── 📄 logemail.controller.js    # Log email
├    ├    ├── 📄 reminder.controller.js    # Quản lý reminders
├    ├    └── 📄 user.controller.js        # Quản lý users
├    ├── 📁 lib/                   # Cấu hình hệ thống
├    ├    ├── 📄 cloudinary.js             # Cấu hình Cloudinary
├    ├    ├── 📄 db.js                     # Kết nối MongoDB
├    ├    └── 📄 passport.js               # **OAuth (Google, Facebook)**
├    ├── 📁 middleware/            # Middleware xác thực
├    ├    └── 📄 auth.middleware.js        # JWT Authentication
├    ├── 📁 models/                # Mongoose Models
├    ├    ├── 📄 category.model.js         # Category schema
├    ├    ├── 📄 event.model.js            # Event schema
├    ├    ├── 📄 logEmail.model.js         # Email log schema
├    ├    ├── 📄 reminder.model.js         # Reminder schema
├    ├    └── 📄 user.model.js             # User schema
├    ├── 📁 routes/                # Định tuyến API
├    ├    ├── 📄 category.route.js         # Routes cho categories
├    ├    ├── 📄 event.route.js            # Routes cho events
├    ├    ├── 📄 index.route.js            # Main router
├    ├    ├── 📄 logemail.route.js         # Routes cho email logs
├    ├    ├── 📄 reminder.route.js         # Routes cho reminders
├    ├    └── 📄 user.route.js             # Routes cho users
├    ├── 📁 utils/                 # Tiện ích
├    ├    ├── 📄 constants.js              # Biến môi trường
├    ├    └── 📄 sendEmail.js              # Email services
├    └── 📄 index.js               # Điểm khởi động server
├── 📄 .env.example                # **Mẫu biến môi trường**
├── 📄 .gitignore                  # Git ignore rules
├── 📄 package.json                # Dependencies và scripts
└── 📄 README.md                   # Tài liệu dự án
```

---

## 🔐 Bảo mật

-   **Mã hóa mật khẩu với `bcryptjs`**
-   **Xác thực JWT với cookie httpOnly**
-   **OAuth 2.0 với Google & Facebook**
-   **Helmet.js cho bảo vệ HTTP headers**
-   **CORS được cấu hình chặt chẽ**
-   **Graceful shutdown với cleanup resources**
-   **Email verification cho tài khoản mới**

---

## 🔌 API Documentation

### 🔐 Authentication & OAuth

| Method   | Endpoint            | Description                  |
| -------- | ------------------- | ---------------------------- |
| **POST** | /api/users/register | Đăng kí tài khoản mới        |
| **POST** | /api/users/login    | Đăng nhập với email/password |
| **GET**  | /api/auth/google    | **Đăng nhập bằng Google**    |
| **GET**  | /api/auth/facebook  | **Đăng nhập bằng Facebook**  |
| **POST** | /api/users/logout   | Đăng xuất                    |

### 👤 User Management

| Method  | Endpoint              | Description           |
| ------- | --------------------- | --------------------- |
| **GET** | /api/users/me/profile | Lấy thông tin cá nhân |

### 📅 Events Management

| Method     | Endpoint           | Description                      |
| ---------- | ------------------ | -------------------------------- |
| **GET**    | /api/events        | Lấy danh sách sự kiện            |
| **GET**    | /api/events/search | **Tìm kiếm sự kiện**             |
| **GET**    | /api/events/:id    | **Lấy chi tiết sự kiện theo ID** |
| **POST**   | /api/events        | Tạo sự kiện mới                  |
| **PUT**    | /api/events/:id    | **Cập nhật sự kiện**             |
| **DELETE** | /api/events/:id    | **Xóa sự kiện**                  |

### 🗂️ Categories Management

| Method     | Endpoint            | Description            |
| ---------- | ------------------- | ---------------------- |
| **GET**    | /api/categories     | Lấy danh sách category |
| **POST**   | /api/categories     | Tạo category mới       |
| **PUT**    | /api/categories/:id | Cập nhật category      |
| **DELETE** | /api/categories/:id | Xóa category           |

### 🔔 Reminders Management

| Method     | Endpoint           | Description            |
| ---------- | ------------------ | ---------------------- |
| **GET**    | /api/reminders     | Lấy danh sách reminder |
| **POST**   | /api/reminders     | Tạo reminder mới       |
| **PUT**    | /api/reminders/:id | Cập nhật reminder      |
| **DELETE** | /api/reminders/:id | Xóa reminder           |

### 📧 Email Logs

| Method   | Endpoint        | Description       |
| -------- | --------------- | ----------------- |
| **GET**  | /api/logs/email | Lấy lịch sử email |
| **POST** | /api/logs/email | Tạo log email mới |

---

## 📊 Data Models

### 👤 User Model

```javascript
{
  email: String (required, unique),
  username: String,
  password_hash: String (required),
  display_name: String,
  avt_url: String,
  avt_id: String,
  verified: Boolean (default: false),
  verifyToken: String,
  forgotPasswordToken: String,
  facebook_id: String,
  google_id: String,
  timestamps: true
}
```

### 📅 Event Model

```javascript
{
  title: String (required),
  description: String,
  start: Date (required),
  end: Date (required),
  is_all_day: Boolean (default: false),
  place: String,
  recurring: Boolean (default: false),
  recurring_type: ['none', 'daily', 'weekly', 'monthly', 'yearly'],
  frequency: Number,
  recurring_end: Date,
  user_id: ObjectId (ref: User, required),
  category_id: ObjectId (ref: Category),
  reminder_id: ObjectId (ref: Reminder),
  status: ['scheduled', 'in_progress', 'completed', 'cancelled'],
  timestamps: true
}
```

### 🗂️ Category Model

```javascript
{
  name: String (required),
  color: String,
  is_default: Boolean (default: false),
  timestamps: true
}
```

### 🔔 Reminder Model

```javascript
{
  remind_at: Date (required),
  timestamps: false
}
```

---

## � Đội ngũ phát triển

<table>
  <tr>
    <td align="center">
      <a href="https://gitlab.com/ladailoc" style="text-decoration: none;">
        <img src="https://secure.gravatar.com/avatar/22a6c79d7f1d82bc64e325b48f93d535902ada1a96e7f3d5f4acb1a47b09bb6e?s=1600&d=identicon" width="100px;" style="border-radius: 50%;" alt="La Đại Lộc"/>
        <br />
        <sub><b>La Đại Lộc</b></sub>
      </a>
      <br />
      <sub>Team Leader</sub>
    </td>
    <td align="center">
      <a href="https://gitlab.com/KhangNguyen0105" style="text-decoration: none;">
        <img src="https://secure.gravatar.com/avatar/4c23ea8c51671bc47ad8112eb9860ca03e59b4a424de96f876d3ec53e0e4dcd7?s=384&d=identicon" width="100px;" style="border-radius: 50%;" alt="Nguyễn Minh Khang"/>
        <br />
        <sub><b>Nguyễn Minh Khang</b></sub>
      </a>
      <br />
      <sub>Developer</sub>
    </td>
    <td align="center">
      <a href="https://gitlab.com/nguyenKhangvn" style="text-decoration: none;">
        <img src="https://secure.gravatar.com/avatar/69bab06f5c92d6243897ecaec9bbd4e6fc5145aae7b501c467566cdb02701a44?s=384&d=identicon" width="100px;" style="border-radius: 50%;" alt="Nguyễn Đình Khang"/>
        <br />
        <sub><b>Nguyễn Đình Khang</b></sub>
      </a>
      <br />
      <sub>Developer</sub>
    </td>
    <td align="center">
      <a href="https://gitlab.com/phandinhphu" style="text-decoration: none;">
        <img src="https://gitlab.com/uploads/-/system/user/avatar/29149562/avatar.png?width=800" width="100px;" style="border-radius: 50%;" alt="Phan Đình Phú"/>
        <br />
        <sub><b>Phan Đình Phú</b></sub>
      </a>
      <br />
      <sub>Developer</sub>
    </td>
  </tr>
</table>

---

<div align="center">

**⭐ Nếu bạn thấy hữu ích, hãy để lại một sao để ủng hộ dự án! ⭐**  
_Được phát triển với ❤️ cho hệ thống quản lý lịch cá nhân_

</div>
