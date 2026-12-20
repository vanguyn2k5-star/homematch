# HomeMatch

> **Muốn xem nhanh trong 2 phút:** [Use case tổng thể](#use-case-tổng-thể) · [Activity đặt hàng](#activity-đặt-hàng) · [ERD](#erd)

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
| Giỏ hàng & Thanh toán VietQR | Thêm gói thiết kế/dịch vụ vào giỏ, áp dụng mã giảm giá và tạo đơn hàng kèm mã QR chuyển khoản (xác nhận thanh toán ghi nhận thủ công trong DB, chưa kết nối ngân hàng thật). | Chọn sản phẩm -> `/gio-hang` -> `/thanh-toan` -> quét QR và bấm xác nhận thanh toán. |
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
- **Tích hợp cổng thanh toán / webhook ngân hàng thật:** Hiện hệ thống tạo ảnh VietQR và cập nhật trạng thái thanh toán thủ công/giả lập trong SQL Server (`POST /api/v1/orders/:id/pay`), chưa kiểm tra giao dịch với ngân hàng thật.

---

## Phân tích và thiết kế

Các sơ đồ dưới đây do tác giả tự vẽ bằng **Astah** (file gốc `.asta` và `.dm2` lưu trong [`docs/thiet-ke/file-goc/`](docs/thiet-ke/file-goc/)). Đây là tài liệu phân tích thiết kế hệ thống; một số phần mở rộng trong database và giao diện (như `VirtualTours` API, `UserSettings`, `Wallets`, `ProjectMembers`) mới dừng ở mức bảng/route hoặc dữ liệu mẫu trên trình duyệt so với bản web hiện tại.

### Use case tổng thể

![Use case tổng thể hệ thống HomeMatch](docs/thiet-ke/use-case/uc-tong-the.png)

[Mở ảnh Use case tổng thể kích thước đầy đủ](docs/thiet-ke/use-case/uc-tong-the.png)

<details>
<summary>Xem 8 sơ đồ Use case chi tiết theo từng phân hệ</summary>

1. **Khám phá nhà, đất và thiết kế** — Thể hiện luồng Khách vãng lai xem/lọc nhà bán, đất nền, thiết kế (mở rộng xem tour 360, so sánh, tùy chỉnh), khám phá khu vực, bản đồ, kiến trúc sư và Người dùng theo dõi kiến trúc sư.
   ![Use case Khám phá nhà đất và thiết kế](docs/thiet-ke/use-case/uc-kham-pha-nha-dat.png)

2. **Tư vấn và AI** — Thể hiện tương tác giữa Khách vãng lai/Người dùng với `Ollama(LLM)` qua HomematchAI, AI Home Advisor (mở rộng lưu phương án), dự toán chi phí, và đặt lịch/xem yêu cầu tư vấn.
   ![Use case Tư vấn và AI](docs/thiet-ke/use-case/uc-tu-van-va-ai.png)

3. **Xác nhận và tài khoản** — Thể hiện đăng ký email, đăng nhập mở rộng qua `Google (OAuth)`, `Facebook (OAuth)`, Passkey/Face ID, và quản lý hồ sơ/bảo mật.
   ![Use case Xác nhận và tài khoản](docs/thiet-ke/use-case/uc-xac-nhan-va-tai-khoan.png)

4. **Giỏ hàng, đơn hàng và thanh toán** — Thể hiện Người dùng quản lý giỏ hàng, đặt hàng (mở rộng áp mã giảm giá), thanh toán VietQR (bao gồm kiểm tra trạng thái thanh toán), hủy đơn và xem lịch sử đơn hàng.
   ![Use case Giỏ hàng đơn hàng và thanh toán](docs/thiet-ke/use-case/uc-gio-hang-don-hang-thanh-toan.png)

5. **Dự án, nội dung và giao tiếp** — Thể hiện Khách đọc tin tức và Người dùng quản lý dự án, ngôi nhà, hành trình sở hữu nhà, nhắn tin 1-1 và xem thông báo.
   ![Use case Dự án nội dung và giao tiếp](docs/thiet-ke/use-case/uc-du-an-noi-dung-giao-tiep.png)

6. **Quản trị nghiệp vụ** — Thể hiện Quản trị viên (admin) xử lý đơn hàng, thanh toán (mở rộng hoàn tiền), yêu cầu tư vấn, dự án, giám sát tin nhắn, đánh giá và hỗ trợ (ticket).
   ![Use case Quản trị nghiệp vụ](docs/thiet-ke/use-case/uc-quan-tri-nghiep-vu.png)

7. **Quản trị nội dung** — Thể hiện Quản trị viên đăng nhập quản trị, xem thống kê/báo cáo, quản lý và duyệt nhà bán, đất nền, thiết kế, kiến trúc sư, bài viết và người dùng.
   ![Use case Quản trị nội dung](docs/thiet-ke/use-case/uc-quan-tri-noi-dung.png)

8. **Quản trị hệ thống** — Thể hiện Quản trị viên giám sát AI và dự đoán, gửi thông báo hàng loạt, cấu hình hệ thống và xem nhật ký kiểm toán.
   ![Use case Quản trị hệ thống](docs/thiet-ke/use-case/uc-quan-tri-he-thong.png)

</details>

### Activity đặt hàng

![Activity Đặt hàng](docs/thiet-ke/activity/act-dat-hang.png)

**Quy tắc nghiệp vụ rút ra (đã xác minh trong `cart.service.js`, `orders.service.js`):**
- Thêm vào giỏ hàng yêu cầu JWT hợp lệ (thiếu trả `401`); giá sản phẩm được lấy từ CSDL và cộng dồn số lượng nếu trùng.
- Mã giảm giá được kiểm tra ở backend (`HOMEMATCH10`, `WELCOME2026`, `KIENTRUCVIP`); mã sai thì mức giảm bằng `0`.
- Khi đặt hàng, hệ thống đối chiếu lại giá từng sản phẩm từ CSDL, từ chối nếu giỏ trống hoặc tổng tiền `<= 0`.
- Tạo đơn `PendingPayment`, `OrderItems`, `Payments` (`Pending`), `OrderStatusHistory` và xóa sản phẩm đã đặt khỏi `CartItems` trong cùng một SQL Transaction (`rollback` nếu lỗi).

### Activity thanh toán và xử lý đơn hàng

![Activity Thanh toán và xử lý thanh toán](docs/thiet-ke/activity/act-thanh-toan-va-xu-ly-thanh-toan.png)

**Quy tắc nghiệp vụ rút ra (đã xác minh trong `orders.service.js`, `payments.service.js`):**
- Không cho phép hủy đơn đã ở trạng thái `Completed`; các trạng thái khác chuyển sang `Cancelled` và ghi `OrderStatusHistory`.
- Không cho phép thanh toán đơn đã `Cancelled`; nếu đơn đã `Paid` hoặc `Completed` thì trả lại đơn hiện tại (không xử lý trùng).
- Việc xác nhận thanh toán (`POST /api/v1/orders/:id/pay` và `GET /api/v1/orders/:id/verify-payment`) hiện ghi nhận thủ công/giả lập trong SQL Server (`Orders = Paid`, `Payments = Success`), chưa kết nối kiểm tra giao dịch với ngân hàng thật.
- Quản trị viên có thể đổi trạng thái đơn sang `Completed` hoặc hoàn tiền (`Payments = Refunded`, `Orders = Cancelled`, ghi chú `[Hoàn tiền]`).

### ERD

![ERD HomeMatch](docs/thiet-ke/erd/erd-homematch.png)

| Bảng | Vai trò |
|---|---|
| `Users` | Lưu tài khoản người dùng, phân quyền (`Role`), OAuth (`GoogleId`, `FacebookId`) và challenge Passkey |
| `Areas` | Lưu thông tin khu vực địa lý gắn với bất động sản |
| `Properties` | Lưu tin đăng nhà bán/bất động sản của người bán |
| `Designs` | Lưu mẫu thiết kế kiến trúc (`ArchitectId` tham chiếu `Users.UserId`) |
| `VirtualTours` | Lưu cấu hình tour tham quan ảo 360° gắn với BĐS hoặc thiết kế |
| `ConsultationRequests` | Lưu yêu cầu đặt lịch tư vấn của người dùng |
| `Carts` | Lưu giỏ hàng cá nhân của từng người dùng |
| `CartItems` | Lưu các sản phẩm thiết kế/dịch vụ trong giỏ hàng |
| `Orders` | Lưu đơn hàng và trạng thái xử lý (`PendingPayment`, `Paid`, `Completed`, `Cancelled`) |
| `OrderItems` | Lưu chi tiết sản phẩm và đơn giá tại thời điểm đặt |
| `Payments` | Lưu giao dịch thanh toán gắn với từng đơn hàng |
| `HouseProposals` | Lưu phương án nhà ở do AI Home Advisor đề xuất cho người dùng |

> **Lưu ý đồng bộ:** ERD thể hiện phần lõi (12 bảng); database thực tế trong `backend/database/` còn các bảng: `WebAuthnCredentials`, `PropertyImages`, `Lands`, `LandImages` *(trong service)*, `DesignImages`, `ArchitectProfiles`, `ArchitectFollows`, `VirtualTourScenes`, `VirtualTourHotspots`, `Projects`, `Tasks`, `ProjectMembers`, `Homes`, `MyJourney`, `OrderStatusHistory`, `Wallets`, `Transactions`, `Favorites`, `Messages`, `Notifications`, `SupportTickets`, `Articles`, `Reviews`, `AILogs`, `UserSettings`, `SystemSettings`, `AuditLogs`. Ngoài ra `VirtualTours.PropertyId` và `VirtualTours.DesignId` trong SQL chưa khai báo `FOREIGN KEY` cứng.

### Đối chiếu thiết kế và hiện thực

| Use case | Trạng thái |
|---|---|
| Xem/lọc nhà bán, đất nền, thiết kế, bản đồ, khu vực, kiến trúc sư, tin tức | Đã hiện thực |
| So sánh & tùy chỉnh thiết kế, theo dõi kiến trúc sư | Đã hiện thực |
| Chat HomematchAI, AI Home Advisor, lưu/xem phương án AI, dự toán xây nhà, đặt lịch tư vấn | Đã hiện thực |
| Đăng ký/Đăng nhập Email, Google, Facebook, Passkey (WebAuthn) | Đã hiện thực |
| Quản lý giỏ hàng, đặt hàng, áp mã giảm giá, hủy đơn, xem lịch sử đơn | Đã hiện thực |
| Nhắn tin 1-1, xem thông báo (Socket.io), quản lý ngôi nhà, hành trình sở hữu nhà | Đã hiện thực |
| Các chức năng quản trị nghiệp vụ, nội dung và hệ thống (`/admin/*`) | Đã hiện thực |
| Xem tour 360° | Một phần *(backend có `/virtual-tours/*`, frontend dùng dữ liệu asset tích hợp)* |
| Thanh toán đơn hàng (VietQR) & kiểm tra trạng thái | Một phần *(tạo QR và xác nhận thủ công/giả lập trong DB, chưa nối ngân hàng thật)* |
| Quản lý hồ sơ và bảo mật / Quản lý dự án | Một phần *(bảng `UserSettings`, `ProjectMembers` chưa có API backend)* |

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
