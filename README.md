# MedCare — Hệ Thống Phòng Khám Đa Khoa Quốc Tế & Hồ Sơ Y Tế Điện Tử

<p align="center">
  <img src="https://img.shields.io/badge/React-18-0B544A?style=for-the-badge&logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-6-0F6B5E?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Express.js-4-172220?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MongoDB_Atlas-Mongoose-0B544A?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-0F6B5E?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

> **MedCare** là ứng dụng web Full-Stack (MERN) quản trị vận hành phòng khám đa khoa, hỗ trợ đặt lịch khám trực tuyến chống trùng khung giờ, lập hồ sơ bệnh án điện tử (EHR), quản lý kho dược – kê đơn thuốc, diễn đàn hỏi đáp y khoa, thống kê điều hành và tích hợp Trợ lý AI Chatbot đặt lịch.

---

## Đường dẫn Chạy Dự án Trực tuyến

* **Website MedCare:** [https://medcare-client.vercel.app](https://medcare-client.vercel.app) *(triển khai Frontend trên Vercel, Backend API trên Render và cơ sở dữ liệu trên MongoDB Atlas — truy cập trực tiếp trên máy tính & điện thoại mà không cần cài đặt).*


---

## Tài khoản Trải nghiệm theo 4 Vai trò

Hệ thống tự động điều hướng và thay đổi giao diện hiển thị phù hợp với từng vai trò ngay sau khi đăng nhập:

| Vai trò | Email | Mật khẩu | Trang đích & Quyền giao diện |
| :--- | :--- | :--- | :--- |
| **Bệnh nhân** | `benhnhan@gmail.com` | `123456` | Trang chủ phòng khám (`/`), đặt lịch 4 bước, lịch hẹn của tôi, đánh giá bác sĩ, Trợ lý AI Chatbot |
| **Bác sĩ** | `lanhieu.nguyen@medcare.vn` | `123456` | Bàn khám bệnh (`/examination`), kê đơn thuốc (`/pharmacy`), giải đáp y khoa |
| **Dược sĩ** | `duocsi.mai@medcare.vn` | `123456` | Kho dược & Duyệt xuất đơn (`/pharmacy`), cảnh báo tồn kho thấp, in đơn PDF |
| **Quản trị viên** | `admin@medcare.vn` | `123456` | Cổng quản trị & Thống kê doanh thu theo chuyên khoa (`/admin`), quản lý nhân sự 4 vai trò |

*(Có thể dùng thêm tài khoản bác sĩ `doctor.an@medcare.vn` / `123456` hoặc tự đăng ký tài khoản bệnh nhân mới tại `/register`.)*

---

## Phân chia 6 Phân hệ Full-Stack (Nhóm 6 — Học viện Công nghệ Bưu chính Viễn thông)

| STT | Thành viên | Mã SV | Định danh Git (Commit Author) | Phân hệ đảm nhiệm | Mã nguồn phụ trách (`hệ thống/`) |
| :-: | :--- | :---: | :--- | :--- | :--- |
| 1 | **Nguyễn Thọ Việt Dũng** *(Leader)* | `B25DCTV016` | `MedCare Team Leader` | Cổng Bác sĩ & Chuyên khoa, Kiến trúc nền tảng, Auth & Giao diện thương mại | `client/src/features/{doctors,common,auth}/`, `components/common/`, `utils/roleConfig.js`, `server/controllers/{doctor,specialty,auth}Controller.js`, `middlewares/auth.js` |
| 2 | **Lưu Công Chung** | `B25DCTV008` | `Luu Cong Chung` | Đặt lịch 4 bước (Booking Engine), Giữ chỗ 5 phút & Chống Race Condition | `client/src/features/booking/`, `store/slices/bookingSlice.js`, `hooks/useCountdown.js`, `server/controllers/appointmentController.js`, `models/Appointment.js`, `test_tv2_booking.js` |
| 3 | **Vương Gia Khánh** | `B25DCTV040` | `Vuong Gia Khanh` | Bàn làm việc Bác sĩ, Hàng đợi khám & Hồ sơ Bệnh án Điện tử (EHR) | `client/src/features/examination/`, `server/controllers/medicalRecordController.js`, `models/MedicalRecord.js` |
| 4 | **Vũ Thị Ngọc Mai** | `B25DCTV052` | `Ngoc Mai` | Quản lý Kho Dược phẩm, Kê đơn thuốc động & Duyệt xuất kho | `client/src/features/pharmacy/`, `server/controllers/{medicine,prescription}Controller.js`, `models/{Medicine,Prescription}.js`, `seeds/pharmacySeed.js` |
| 5 | **Nguyễn Thùy Linh** | `B25DCTV048` | `ThuyLinh` | Diễn đàn Hỏi - Đáp Y tế Cộng đồng & Đánh giá Bác sĩ chống spam 3 lớp | `client/src/features/community/`, `server/controllers/communityController.js`, `models/{Discussion,Review}.js` |
| 6 | **Nguyễn Bình Minh** | `B25DCTV054` | `Nguyen Binh Minh` | Quản trị Admin (Aggregation Pipeline, RBAC) & Trợ lý AI Chatbot Đặt lịch | `client/src/features/{admin,chatbot}/`, `hooks/useFetch.js`, `server/controllers/{admin,chat}Controller.js`, `services/*`, `scripts/testChatFlow.js` |

---

## Điểm nổi bật về Kỹ thuật & Bảo mật

- **Giao diện thương mại & Phân quyền hiển thị chặt chẽ:** Thiết kế chuyên biệt phòng khám (phông chữ `Lora` + `Be Vietnam Pro`, chế độ Sáng/Tối, Responsive di động, khóa `key` ổn định trên toàn bộ danh sách React), tự tách menu và Trang chủ theo từng vai trò (Khách, Bệnh nhân, Bác sĩ, Dược sĩ, Quản trị viên).
- **Chống trùng khung giờ (Race Condition) 2 lớp:** Tự động đồng bộ **MongoDB Partial Unique Index** (`unique_active_doctor_slot`) ngay khi kết nối CSDL (`config/db.js`), kết hợp tự giải phóng slot giữ chỗ quá 5 phút và trả mã `HTTP 409 Conflict` khi 2 bệnh nhân đặt cùng 1 slot.
- **Toàn vẹn dữ liệu bằng MongoDB ACID Transaction:** Đồng bộ lập bệnh án ↔ hoàn tất lịch khám (TV 3), kê đơn ↔ liên kết bệnh án và duyệt xuất kho trừ tồn kho nguyên tử tự rollback khi thiếu thuốc (TV 4).
- **Bảo mật dữ liệu cộng đồng & Chống đánh giá ảo 3 lớp:** Ẩn tuyệt đối mã/thông tin tác giả (`authorId`) ở tầng API khi đăng câu hỏi ẩn danh; đánh giá bác sĩ yêu cầu chính chủ ca khám → trạng thái `completed` kèm bệnh án thật → chống trùng qua `unique: true` trên `appointmentId` và tự động cập nhật điểm trung bình sang `DoctorProfile` (TV 5).
- **Thống kê Aggregation Pipeline & AI Chatbot an toàn:** JOIN 2 tầng `$lookup` tính doanh thu theo chuyên khoa song song bằng `Promise.all`; Trợ lý AI dùng Function Calling đọc lịch thật từ DB kèm Rate Limit (`429`), bộ lọc `chatPrivacy` và chữ ký HMAC chống giả mạo khung giờ (TV 6).
- **Xác thực JWT thời gian thực & Biến môi trường an toàn:** `verifyToken` kiểm tra trực tiếp trạng thái khóa `isActive` trong MongoDB ở mọi request; chặn tự nâng quyền nhân sự khi đăng ký; không hardcode `JWT_SECRET` hay thông tin ngân hàng VietQR trong mã nguồn (cấu hình hoàn toàn qua `.env`).

---

## Cấu trúc Thư mục Dự án

```text
.
├── README.md                  # Tài liệu giới thiệu, hướng dẫn cài đặt, seed và tài khoản demo
├── render.yaml                # Blueprint cấu hình triển khai Backend trên Render
└── hệ thống/                  # Mã nguồn ứng dụng Full-Stack (Monorepo)
    ├── package.json           # Script tổng: install:all, dev:server, dev:client, seed, test:booking, test:chat, build:prod
    ├── client/                # Frontend React 18 + Vite 6 + Tailwind CSS + Redux Toolkit + vercel.json
    │   └── src/
    │       ├── api/           # axiosClient.js (tự gắn Bearer JWT & xử lý 401)
    │       ├── context/       # AuthContext.jsx, ThemeContext.jsx
    │       ├── store/         # store.js, slices/bookingSlice.js (Redux Toolkit)
    │       ├── hooks/         # useDebounce.js, useCountdown.js, useFetch.js
    │       ├── utils/         # roleConfig.js (phân quyền menu & trang đích theo vai trò)
    │       ├── components/    # Navbar, ProtectedRoute, Button, Input, Modal, Loader
    │       └── features/      # auth, common, doctors, booking, examination, pharmacy, community, admin, chatbot
    └── server/                # Backend Node.js + Express 4 + Mongoose (9 Collections, 10 Routers)
        ├── server.js          # Khởi chạy Express, nạp 10 routers & hỗ trợ phục vụ SPA client/dist
        ├── config/db.js       # Kết nối MongoDB Atlas (DNS fallback 8.8.8.8/1.1.1.1) & đồng bộ Partial Index
        ├── middlewares/       # auth.js (verifyToken, optionalVerifyToken, authorizeRoles), errorHandler.js
        ├── models/            # 9 Mongoose Schemas: User, Specialty, DoctorProfile, Appointment, MedicalRecord, Medicine, Prescription, Discussion, Review
        ├── routes/            # 10 nhóm RESTful Router danh từ số nhiều
        ├── controllers/       # 10 Controller nghiệp vụ tương ứng
        ├── services/          # slotPolicy, availabilityService, chatTools, chatSearchTokens, chatPrivacy, openRouterClient
        ├── seedData.js        # Seed 8 chuyên khoa & 8 bác sĩ Hà Nội
        ├── seeds/             # pharmacySeed.js (4 tài khoản demo, kho thuốc & đơn mẫu)
        ├── scripts/           # seedAdminAnalyticsData.js & testChatFlow.js
        └── test_tv2_booking.js# Kiểm thử tích hợp luồng Đặt lịch & chống trùng khung giờ (8 kịch bản)
```

---

## Hướng dẫn Cài đặt, Khởi tạo Dữ liệu Seed & Chạy Local

### 1. Cài đặt thư viện
```bash
cd "hệ thống"
npm run install:all
```

### 2. Tạo file môi trường `hệ thống/server/.env`
Sao chép từ `hệ thống/server/.env.example` và điền thông tin tương ứng:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=<chuỗi_kết_nối_MongoDB_Atlas_hoặc_mongodb://127.0.0.1:27017/medcare_db>
JWT_SECRET=change_me_to_a_strong_random_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
VIETQR_BANK_ID=MB
VIETQR_BANK_NAME=MB Bank (Quân Đội)
VIETQR_ACCOUNT_NO=0000000000
VIETQR_ACCOUNT_NAME=MEDCARE CLINIC
OPENROUTER_API_KEY=
OPENROUTER_MODEL=openai/gpt-4o-mini
```

### 3. Khởi tạo dữ liệu mẫu (Chạy Script Seed)
> *(Chỉ cần chạy khi dựng trên CSDL mới/trống. Khi kết nối vào MongoDB Atlas đang dùng chung của nhóm thì dữ liệu mẫu đã có sẵn.)*

```bash
# Cách 1: Chạy gộp toàn bộ 3 script seed (Chuyên khoa & Bác sĩ → Kho thuốc & 4 tài khoản demo → Dữ liệu thống kê Admin)
cd "hệ thống"
npm run seed

# Cách 2: Chạy từng script seed riêng trong thư mục server
cd "hệ thống/server"
npm run seed:doctors      # Tạo 8 chuyên khoa & 8 bác sĩ Hà Nội (seedData.js)
npm run seed:pharmacy     # Tạo 4 tài khoản demo (admin/doctor/pharmacist/patient), kho thuốc & đơn mẫu (seeds/pharmacySeed.js)
npm run seed:analytics    # Tạo các ca khám hoàn tất phục vụ thống kê doanh thu Admin (scripts/seedAdminAnalyticsData.js)
```

### 4. Khởi chạy chế độ phát triển (2 Terminal)
```bash
# Terminal 1: Backend API (http://localhost:5000)
cd "hệ thống"
npm run dev:server

# Terminal 2: Frontend Vite (http://localhost:5173)
cd "hệ thống"
npm run dev:client
```

### 5. Chạy các bộ kiểm thử tự động & Build Production
```bash
# Kiểm thử Đặt lịch & chống trùng khung giờ (8 kịch bản)
cd "hệ thống"
npm run test:booking

# Kiểm thử luồng Trợ lý AI Chatbot đặt lịch
cd "hệ thống"
npm run test:chat

# Kiểm thử đóng gói Frontend Production
cd "hệ thống"
npm run build:client
```
