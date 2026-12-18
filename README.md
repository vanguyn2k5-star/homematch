# HomeMatch

**HomeMatch** là nền tảng web bất động sản tích hợp trợ lý AI giúp người dùng tìm kiếm nhà ở, đất nền, tham khảo mẫu thiết kế kiến trúc, ước tính chi phí xây dựng và đặt mua gói thiết kế trực tuyến. Hệ thống phục vụ khách tìm hiểu thông tin, người dùng có tài khoản (`User`), và quản trị viên (`Admin`) vận hành nội dung trên một giao diện thống nhất.

---

## Ảnh minh họa

*(Chưa có ảnh chụp trong `docs/image/` — các mục dưới đây đang chờ bổ sung)*

| Màn hình | Đường dẫn dự kiến | Trạng thái |
|---|---|---|
| Trang chủ | `docs/image/home-page.png` | (chưa chụp) |
| Danh sách bất động sản | `docs/image/properties-list.png` | (chưa chụp) |
| Chi tiết BĐS & Góc nhìn 360 độ | `docs/image/property-360-view.png` | (chưa chụp) |
| Gợi ý & Tư vấn AI | `docs/image/ai-advisor.png` | (chưa chụp) |
| Kiến trúc sư & Thiết kế | `docs/image/architects-designs.png` | (chưa chụp) |
| Giỏ hàng & Thanh toán VietQR | `docs/image/checkout-vietqr.png` | (chưa chụp) |
| Trang quản trị (Admin) | `docs/image/admin-dashboard.png` | (chưa chụp) |

---

## Tính năng theo vai trò

### 1. Khách (chưa đăng nhập)
| Chức năng | Mô tả | Cách dùng |
|---|---|---|
| Tìm kiếm nhà & đất | Lọc bất động sản và đất nền theo khu vực, loại hình, mức giá, diện tích, số phòng ngủ. | Vào mục **Mua nhà** (`/mua-nha`), **Mua đất** (`/mua-dat`) hoặc **Bản đồ** (`/ban-do`). |
| Xem chi tiết & Góc nhìn 360° | Xem thông số kỹ thuật, thư viện ảnh và không gian panorama 360° tương tác trên trình duyệt. | Mở chi tiết một căn nhà/mẫu thiết kế và chuyển sang chế độ xem 360°. |
| Kiến trúc sư & Mẫu thiết kế | Duyệt danh sách kiến trúc sư, xem mẫu thiết kế theo phong cách và so sánh mẫu. | Vào **Thiết kế** (`/thiet-ke`), **Kiến trúc sư** (`/kien-truc-su`), **So sánh** (`/so-sanh`). |
| Trợ lý AI & Dự toán xây dựng | Hỏi đáp tìm nhà/thiết kế qua box chat (Ollama + dữ liệu DB) và tính dự toán chi phí sơ bộ. | Mở widget chat góc màn hình hoặc vào `/ai-home-advisor`, `/du-toan/xay-nha`. |
| Tin tức & Khám phá khu vực | Đọc bài viết thị trường và xem thông tin tổng quan từng khu vực. | Vào **Tin tức** (`/tin-tuc`) hoặc **Khám phá khu vực** (`/kham-pha-khu-vuc`). |

### 2. Người dùng đã đăng nhập (`User`)
| Chức năng | Mô tả | Cách dùng |
|---|---|---|
| Đăng ký & Đăng nhập đa phương thức | Hỗ trợ Email/Mật khẩu (JWT), Google OAuth, Facebook OAuth và Passkey/Face ID (WebAuthn). | Vào `/dang-nhap` hoặc `/dang-ky`; thiết lập Passkey trong phần Cài đặt tài khoản. |
| Giỏ hàng & Thanh toán VietQR | Thêm gói thiết kế/dịch vụ vào giỏ, áp dụng mã giảm giá và tạo đơn hàng kèm mã QR chuyển khoản. | Chọn sản phẩm -> `/gio-hang` -> `/thanh-toan` -> quét QR hoặc xác nhận thanh toán. |
| Đặt lịch tư vấn & Lưu phương án AI | Gửi yêu cầu tư vấn theo BĐS/thiết kế và lưu phương án nhà do AI đề xuất (`HouseProposals`). | Vào `/yeu-cau-tu-van` hoặc lưu phương án trên `/ai-home-advisor`. |
| Trò chuyện thời gian thực & Thông báo | Nhắn tin 1-1 với người dùng/kiến trúc sư và nhận thông báo tức thời qua Socket.io. | Mở `/dashboard/tin-nhan` và `/dashboard/thong-bao`. |
| Quản lý dự án & Nhà ở | Theo dõi dự án xây dựng, công việc (`Tasks`), ngôi nhà sở hữu và hành trình mua nhà. | Vào `/my-projects`, `/my-home`, `/my-journey`. |

### 3. Quản trị viên (`Admin`)
| Chức năng | Mô tả | Cách dùng |
|---|---|---|
| Bảng điều khiển & Báo cáo | Xem thống kê tổng quan người dùng, đơn hàng, doanh thu và nhật ký sử dụng AI. | Đăng nhập tại `/admin/login` -> xem `/admin` và `/admin/reports`. |
| Quản lý & Duyệt nội dung | Thêm, sửa, xóa và đổi trạng thái duyệt cho BĐS, đất nền, mẫu thiết kế, kiến trúc sư, bài viết. | Truy cập các mục tương ứng trong thanh bên của cổng `/admin/*`. |
| Vận hành Đơn hàng & Thanh toán | Cập nhật trạng thái đơn hàng, ghi chú, xác nhận thanh toán, hoàn tiền và xuất dữ liệu. | Vào `/admin/orders` và `/admin/payments`. |
| Hỗ trợ, Thông báo & Hệ thống | Trả lời ticket hỗ trợ, gửi thông báo hàng loạt, chỉnh cấu hình và xem `AuditLogs`. | Vào `/admin/support`, `/admin/notifications`, `/admin/settings`, `/admin/audit-logs`. |

### Đang phát triển
- **Ví điện tử (`Wallets`, `Transactions`) & Yêu thích (`Favorites`):** Đã có bảng trong SQL Server, giao diện hiện dùng dữ liệu lưu tạm ở trình duyệt (`localStorage`), chưa nối API CRUD backend.
- **Cài đặt người dùng (`UserSettings`) & Cộng tác dự án (`ProjectMembers`):** Đã có bảng trong SQL Server, chưa có route API thao tác trực tiếp.
- **Virtual Tour API (`/api/v1/virtual-tours/*`):** Backend đã có route đọc tour từ DB, giao diện hiện ưu tiên dữ liệu asset/mock tích hợp sẵn.
- **Tạo đánh giá/ticket từ phía người dùng & Cổng đăng tin riêng cho `Architect`/`Seller`:** Hiện việc tạo/duyệt tin tập trung qua cổng Admin.

---

## Luồng hoạt động chính

### Luồng tư vấn AI (HomematchAI)
```mermaid
sequenceDiagram
    actor U as Người dùng
    participant FE as Box Chat / AI Advisor
    participant BE as AI Orchestrator (Backend)
    participant DB as SQL Server
    participant LLM as Ollama (Local)

    U->>FE: Nhập câu hỏi (vd: tìm nhà theo ngân sách)
    FE->>BE: POST /api/v1/ai/stream (SSE)
    BE->>BE: Phân tích ý định & tiêu chí
    BE->>DB: Truy vấn BĐS / Đất / Thiết kế phù hợp
    DB-->>BE: Dữ liệu thực tế
    BE-->>FE: Gửi thẻ gợi ý (tool_data)
    alt Ollama đang chạy
        BE->>LLM: Sinh câu trả lời từ dữ liệu DB (stream)
        LLM-->>FE: Trả từng đoạn văn bản
    else Ollama tắt
        BE-->>FE: Tổng hợp câu trả lời trực tiếp từ dữ liệu DB
    end
```

---

## Công nghệ sử dụng

| Thành phần | Công cụ | Dùng để làm gì |
|---|---|---|
| Giao diện (Frontend) | React 19, Vite 8, React Router DOM 7 | Xây dựng ứng dụng SPA và điều hướng trang người dùng / Admin |
| Bản đồ, 3D & Biểu đồ | Leaflet, React-Leaflet, Three.js, Recharts, Lucide React | Hiển thị bản đồ BĐS, không gian 360°, biểu đồ thống kê và icon |
| Xuất PDF | `jspdf`, `html2canvas` | Tạo file PDF từ giao diện báo cáo / dự toán |
| Máy chủ API (Backend) | Node.js, Express 5, Joi, Multer, Swagger UI | Cung cấp REST API `/api/v1/*`, kiểm tra dữ liệu, upload ảnh và tài liệu API |
| Cơ sở dữ liệu | Microsoft SQL Server, `mssql` | Lưu trữ dữ liệu quan hệ thông qua connection pool |
| Xác thực | `jsonwebtoken`, `bcryptjs`, `google-auth-library`, `@simplewebauthn/server` & `browser` | JWT, băm mật khẩu, Google OAuth và Passkey/Face ID |
| Thời gian thực | `socket.io`, `socket.io-client` | Nhắn tin trực tiếp và đẩy thông báo theo phòng `user_<id>` |
| AI cục bộ | Ollama (`qwen3:latest` mặc định) | Sinh câu trả lời tiếng Việt theo ngữ cảnh truy vấn từ DB |

---

## Kiến trúc & Cấu trúc thư mục

```text
homematch-public/
├── .env.example              # Mẫu biến môi trường cho cả Frontend và Backend
├── package.json              # Thư viện và script chạy Frontend
├── vite.config.js            # Cấu hình Vite và proxy tới Ollama
├── docs/                     # Tài liệu cơ sở dữ liệu (DATABASE.md) và tính năng (FEATURES.md)
├── public/                   # Tài nguyên ảnh tĩnh dùng trên giao diện
├── src/                      # Mã nguồn React (pages, features, components, context, services)
└── backend/
    ├── package.json          # Thư viện và script chạy Backend
    ├── database/             # File .sql tạo schema, migration và script nâng cấp dữ liệu
    └── src/
        ├── app.js            # Cấu hình Express, CORS, Swagger, Static và Routes
        ├── server.js         # Kết nối SQL Server và khởi tạo HTTP + Socket.io
        ├── config/           # Cấu hình env, database pool, socket, swagger, logger
        ├── middlewares/      # Xác thực JWT, kiểm tra dữ liệu và xử lý lỗi
        ├── integrations/     # Kết nối dịch vụ ngoài (Ollama)
        └── modules/          # Các module nghiệp vụ (auth, properties, designs, orders, ai...)
```

**Các bảng dữ liệu chính (từ `backend/database/`):** `Users`, `WebAuthnCredentials`, `Properties`, `PropertyImages`, `Lands`, `Areas`, `Designs`, `DesignImages`, `ArchitectFollows`, `VirtualTours`, `VirtualTourScenes`, `VirtualTourHotspots`, `ConsultationRequests`, `Projects`, `Tasks`, `Homes`, `MyJourney`, `Carts`, `CartItems`, `Orders`, `OrderItems`, `OrderStatusHistory`, `Payments`, `AILogs`, `HouseProposals`, `Messages`, `Notifications`, `Articles`, `SupportTickets`, `AuditLogs`, `Reviews`, `SystemSettings`. Chi tiết xem tại [docs/DATABASE.md](docs/DATABASE.md).

---

## Cài đặt và chạy từng bước

### Yêu cầu môi trường
- **Node.js** v18 trở lên
- **Microsoft SQL Server** (đã bật TCP/IP cổng `1433`)
- **Ollama** (tùy chọn — dùng cho chat AI dùng model cục bộ)

### 1. Tạo cơ sở dữ liệu
Chạy lần lượt các script trong `backend/database/` trên SQL Server (SSMS hoặc `sqlcmd`):
1. `backend/database/schema.sql` *(tạo database `HomeMatch` và các bảng cốt lõi)*
2. `backend/database/migration_full_system.sql`
3. `backend/database/migration_oauth_providers.sql`
4. `backend/database/migration_webauthn.sql`
5. `backend/database/migration_areas.sql`
6. `backend/database/migration_approval.sql`
7. `backend/database/migration_architect_follows.sql`
8. `backend/database/migration_orders.sql`
9. `backend/database/migration_users.sql`
10. `backend/database/migration_virtual_tours.sql`
11. `backend/database/migrations/001_house_proposals.sql`

*(Ghi chú: các bước chạy toàn bộ file SQL trên một database mới tinh chưa được chạy thử tự động trong phiên kiểm tra này — `(chưa thử)`).*

### 2. Cấu hình biến môi trường
Sao chép nội dung từ `.env.example` vào `.env` (ở thư mục gốc cho Frontend) và `backend/.env` (cho Backend):
- `DB_SERVER`, `DB_PORT`, `DB_DATABASE`, `DB_USER`, `DB_PASSWORD`: Thông tin kết nối SQL Server.
- `JWT_SECRET`: Khóa bí mật ký token JWT (**bắt buộc**, server sẽ thoát nếu thiếu).
- `ALLOW_MOCK_AUTH`: Đặt `false` (mặc định tắt; chỉ dùng khi cần demo offline ở môi trường `development`).
- `OLLAMA_URL`, `OLLAMA_MODEL`: Địa chỉ và tên model Ollama (mặc định `http://localhost:11434`, `qwen3:latest`).
- `PAYMENT_BANK_ACCOUNT`, `PAYMENT_BANK_NAME`, `PAYMENT_BANK_CODE`, `PAYMENT_ACCOUNT_HOLDER`: Thông tin tạo mã VietQR.
- `VITE_GOOGLE_CLIENT_ID`, `VITE_FACEBOOK_APP_ID`: ID ứng dụng OAuth ở Frontend (nếu dùng đăng nhập MXH).

### 3. Cài đặt và chạy Backend
```bash
cd backend
npm install
npm run dev
```
- Backend chạy mặc định ở cổng `5000` (`http://localhost:5000`).
- Tài liệu Swagger UI: `http://localhost:5000/api-docs`.
- Tạo bảng bổ sung & dữ liệu mẫu (chạy khi cần, `(chưa thử)` trên DB trống):
  ```bash
  node setup_audit_logs.js
  node setup_reviews.js
  node setup_settings.js
  node seed_designs_8.js
  ```
- **Tạo tài khoản quản trị đầu tiên:** Đăng ký một tài khoản qua trang `/dang-ky` (hoặc `POST /api/v1/auth/register`), sau đó cập nhật cột `Role = 'Admin'` cho tài khoản đó trực tiếp trong SQL Server.

### 4. Cài đặt và chạy Frontend
Mở terminal mới tại thư mục gốc:
```bash
npm install
npm run dev
```
- Giao diện chạy mặc định ở `http://localhost:5173`.
- Build bản production: `npm run build`.

---

## Tài liệu API ngắn (`/api/v1`)

- `/auth`: Đăng ký, đăng nhập Email/Google/Facebook, Passkey WebAuthn
- `/users`: Hồ sơ cá nhân, đổi mật khẩu, quản lý người dùng (Admin)
- `/properties`, `/lands`, `/areas`, `/designs`, `/architects`: Tra cứu công khai & CRUD quản trị
- `/cart`, `/orders`, `/payments`: Giỏ hàng, kiểm tra voucher, đặt hàng VietQR, thanh toán
- `/ai`: Kiểm tra trạng thái Ollama, chat stream SSE (`/ai/stream`, `/ai/advisor/stream`), dự toán & `HouseProposals`
- `/consultations`, `/projects`, `/homes`, `/journey`, `/messages`, `/notifications`, `/articles`, `/support`, `/reviews`, `/settings`, `/audit`, `/dashboard`

---

## Giới hạn đã biết & Hướng phát triển

- Một số màn hình (như Ví giao dịch, Yêu thích, dữ liệu fallback khi tắt backend) vẫn đang dùng dữ liệu mẫu trên trình duyệt (`src/data/*` và `localStorage`).
- Tính năng AI dùng model cục bộ qua Ollama (`qwen3:latest`) nên tốc độ và độ chính xác phụ thuộc phần cứng máy chạy; khi Ollama tắt, hệ thống chuyển sang tổng hợp câu trả lời theo mẫu từ DB.
- Chưa có kiểm thử bảo mật độc lập (pentest) và chưa triển khai lên máy chủ production.
- Chưa có bộ test tự động (unit/integration test) chạy trong CI.

---

## Tác giả

**Hà Văn Guyn**, sinh viên Khoa học Máy tính. Ý tưởng, yêu cầu chức năng và việc kiểm thử do tác giả thực hiện; phần lớn mã nguồn do công cụ AI viết theo yêu cầu của tác giả.

Mọi dữ liệu trong các ví dụ và seed mẫu đều là dữ liệu giả.
