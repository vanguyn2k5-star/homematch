# Tài liệu Chức năng & Luồng nghiệp vụ — HomeMatch

> Tài liệu này mô tả chính xác các vai trò, phân quyền, danh sách chức năng theo route/API và các luồng xử lý thực tế đang được cài đặt trong mã nguồn Frontend (`src/`) và Backend (`backend/src/`). Không suy đoán thêm các tính năng chưa có trong code.

---

## 1. Danh sách vai trò và quyền của từng vai trò

Trong cơ sở dữ liệu (`Users.Role`, file `backend/database/schema.sql`), hệ thống định nghĩa **4 giá trị vai trò** kèm trạng thái tài khoản `Users.Status` (`'Active'` / `'Locked'`). Trên thực tế xử lý tại `backend/src/middlewares/auth.middleware.js` và các controller:

| Vai trò | Định danh trong code | Cơ chế kiểm tra quyền thực tế | Quyền hạn trong hệ thống |
|---|---|---|---|
| **Khách vãng lai** | Chưa đăng nhập (`req.user = null`) | Không cần token hoặc đi qua `optionalAuthenticate` | - Xem các trang công khai: Bất động sản, Đất nền, Thiết kế, Kiến trúc sư, Khu vực, Tin tức, Giới thiệu.<br>- Kiểm tra mã giảm giá (`POST /api/v1/orders/validate-voucher`), tính dự toán xây dựng (`POST /api/v1/ai/advisor/estimate`).<br>- Nhắn tin với HomematchAI (`/api/v1/ai/stream`) và AI Home Advisor (`/api/v1/ai/advisor/stream`) nhưng không dùng được các tool dữ liệu cá nhân (đơn hàng, dự án, tư vấn) và không lưu được phương án lên DB. |
| **Người dùng** | `'User'` *(mặc định khi đăng ký)* | Middleware `authenticate` (kiểm tra JWT Bearer token hợp lệ) | - Toàn bộ quyền của Khách.<br>- Quản lý hồ sơ cá nhân, đổi mật khẩu, cập nhật avatar, xóa/vô hiệu hóa tài khoản.<br>- Quản lý Passkey/Face ID cá nhân.<br>- Theo dõi/bỏ theo dõi Kiến trúc sư.<br>- Sử dụng Giỏ hàng, Đặt hàng, Thanh toán/Hủy đơn hàng của chính mình.<br>- Tạo và xem Yêu cầu tư vấn, Dự án (`Projects`), Ngôi nhà (`Homes`), Hành trình (`MyJourney`), Phương án AI (`HouseProposals`) của chính mình.<br>- Nhắn tin 1-1 và xem/đọc thông báo cá nhân. |
| **Kiến trúc sư** | `'Architect'` | Có trong `CHECK (Role IN ('User', 'Admin', 'Architect', 'Seller'))` | - Về mặt route/API user: dùng chung các quyền của `'User'` (qua `authenticate`).<br>- Hồ sơ mở rộng được lưu ở `ArchitectProfiles`, mẫu thiết kế gắn `Designs.ArchitectId = UserId`.<br>- **Lưu ý từ code:** Hiện chưa có route riêng cho `Architect` tự đăng/sửa mẫu thiết kế; việc tạo/sửa/duyệt mẫu thiết kế và hồ sơ KTS đang nằm ở các endpoint `/api/v1/designs/admin*` và `/api/v1/architects/admin*` yêu cầu quyền `Admin`. |
| **Người bán** | `'Seller'` | Có trong `CHECK (Role IN ('User', 'Admin', 'Architect', 'Seller'))` | - Về mặt route/API user: dùng chung các quyền của `'User'` (qua `authenticate`).<br>- BĐS/Đất gắn `Properties.SellerId = UserId` và `Lands.SellerId = UserId`.<br>- **Lưu ý từ code:** Hiện chưa có route riêng cho `Seller` tự đăng tin BĐS/Đất; việc tạo/sửa/duyệt tin BĐS và Đất đang nằm ở các endpoint `/api/v1/properties/admin*` và `/api/v1/lands/admin*` yêu cầu quyền `Admin`. |
| **Quản trị viên** | `'Admin'` | Middleware `authenticate` + kiểm tra trực tiếp trong từng controller (`req.user.Role !== 'Admin'` hoặc `isAdmin(req.user)`) trả về `403 Forbidden`.<br>*(Ghi chú: Hàm `authorize(...)` có khai báo trong `auth.middleware.js` nhưng chưa được gắn vào route nào; thay vào đó các controller tự kiểm tra `Admin`.)* | - Toàn quyền quản trị trên cổng `/admin/*`:<br>  - Xem thống kê tổng quan, báo cáo nâng cao, thống kê AI & dự đoán (`HouseProposals`).<br>  - CRUD & đổi trạng thái Người dùng, BĐS, Đất nền, Thiết kế, Kiến trúc sư, Bài viết, Dự án.<br>  - Quản lý Đơn hàng (đổi trạng thái, ghi chú, xóa) & Thanh toán (đổi trạng thái, hoàn tiền, xuất dữ liệu).<br>  - Quản lý Yêu cầu tư vấn, Support Tickets (trả lời, đổi trạng thái), Đánh giá (`Reviews`).<br>  - Gửi thông báo hàng loạt (`Notifications`), cập nhật `SystemSettings`, xem `AuditLogs`. |

> **Lưu ý bảo mật ghi nhận từ code (`backend/src/middlewares/auth.middleware.js`):** Các token bắt đầu bằng `mock_token`, `mock_jwt_token` hoặc `mock_oauth_token` được middleware cho phép đi qua với danh nghĩa `{ id: 1, role: 'Admin', Role: 'Admin' }`.

---

## 2. Danh sách chức năng theo từng vai trò (kèm Route / API)

### 2.1. Khách vãng lai (Public — không yêu cầu đăng nhập)

| Chức năng | Route giao diện (Frontend) | API Endpoint (Backend `/api/v1`) |
|---|---|---|
| Trang chủ & Thống kê giới thiệu | `/`, `/ve-chung-toi` | `GET /about/stats` |
| Xem & lọc danh sách Nhà bán | `/mua-nha`, `/tim-kiem` | `GET /properties`, `GET /properties/:id` |
| Xem & lọc danh sách Đất nền | `/mua-dat`, `/mua-dat/:id`, `/chi-tiet-dat/:id` | `GET /lands`, `GET /lands/:id` |
| Bản đồ bất động sản | `/ban-do` | `GET /properties`, `GET /lands` |
| Xem & lọc Mẫu thiết kế, So sánh, Tùy chỉnh | `/thiet-ke`, `/thiet-ke/:id`, `/so-sanh*`, `/thiet-ke/:id/tuy-chinh` | `GET /designs`, `GET /designs/:id` |
| Xem danh sách & chi tiết Kiến trúc sư | `/kien-truc-su`, `/kien-truc-su/:id`, `/chi-tiet-kien-truc-su/:id` | `GET /architects`, `GET /architects/:id` |
| Khám phá khu vực | `/kham-pha-khu-vuc`, `/kham-pha-khu-vuc/:id` | `GET /areas`, `GET /areas/:slug` |
| Đọc tin tức & chi tiết bài viết | `/tin-tuc`, `/chi-tiet-bai-viet/:articleId` | `GET /articles`, `GET /articles/:id` |
| Dự toán chi phí xây nhà | `/du-toan/xay-nha`, `/du-doan/xay-nha` | `POST /ai/advisor/estimate` |
| Kiểm tra mã giảm giá | `/gio-hang`, `/thanh-toan` | `POST /orders/validate-voucher` |
| Chat với HomematchAI & AI Home Advisor (chế độ khách) | Widget chat nổi, `/ai-home-advisor` | `GET /ai/status`, `POST /ai/stream`, `POST /ai/advisor/stream` |
| Đăng ký / Đăng nhập / OAuth / Passkey | `/dang-ky`, `/dang-nhap` | `POST /auth/register`, `POST /auth/login`, `POST /auth/google`, `POST /auth/facebook`, `GET /auth/faceid/login-options`, `POST /auth/faceid/login-verify` |

### 2.2. Người dùng đã đăng nhập (`User`, và các role khác dùng chung API user)

| Chức năng | Route giao diện (Frontend) | API Endpoint (Backend `/api/v1`) |
|---|---|---|
| Hồ sơ cá nhân & Bảo mật | `/dashboard/ho-so`, `/dashboard/cai-dat/*` | `GET /users/profile`, `PUT /users/profile`, `PUT /users/profile/password`, `POST /users/profile/avatar`, `DELETE /users/profile` |
| Đăng ký & Quản lý Passkey / Face ID | `/dashboard/cai-dat/*` | `GET /auth/faceid/register-options`, `POST /auth/faceid/register-verify`, `GET /auth/passkeys`, `DELETE /auth/passkeys/:id` |
| Theo dõi Kiến trúc sư | `/kien-truc-su/:id`, `/dashboard/kts-theo-doi` | `GET /architects/following`, `GET /architects/:id/following`, `POST /architects/:id/follow`, `DELETE /architects/:id/follow` |
| Đặt lịch & Quản lý Yêu cầu tư vấn | `/yeu-cau-tu-van`, `/quan-ly-tu-van` | `POST /consultations`, `GET /consultations/my-requests` |
| Giỏ hàng | `/gio-hang` | `GET /cart`, `POST /cart/items`, `PATCH /cart/items/:itemId`, `DELETE /cart/items/:itemId` |
| Đặt hàng, Thanh toán & Lịch sử đơn hàng | `/thanh-toan`, `/thanh-toan-thanh-cong`, `/thanh-toan-that-bai`, `/dashboard/don-mua-dich-vu*` | `POST /orders/checkout`, `GET /orders/my-orders`, `GET /orders/:id`, `GET /orders/:id/verify-payment`, `POST /orders/:id/pay`, `POST /orders/:id/cancel` |
| Lưu & Xem Phương án nhà AI (`HouseProposals`) | `/ai-home-advisor` | `GET /ai/advisor/proposals`, `POST /ai/advisor/proposals` |
| Quản lý Dự án cá nhân (`Projects`) | `/my-projects`, `/my-projects/:id`, `/dashboard/quan-ly-du-an` | `GET /projects`, `POST /projects`, `GET /projects/:id` |
| Quản lý Ngôi nhà (`Homes`) | `/my-home`, `/my-home/:id` | `GET /homes`, `POST /homes`, `GET /homes/:id` |
| Hành trình sở hữu nhà (`MyJourney`) | `/my-journey` | `GET /journey` |
| Nhắn tin trực tiếp (kèm Socket.io) | `/dashboard/tin-nhan` | `GET /messages/conversations`, `GET /messages/:partnerId`, `POST /messages` |
| Thông báo cá nhân (kèm Socket.io) | `/dashboard/thong-bao` | `GET /notifications`, `PUT /notifications/:id/read`, `PUT /notifications/read-all` |
| Upload hình ảnh | Form/Modal có upload ảnh | `POST /upload/single`, `POST /upload/multiple` |

### 2.3. Quản trị viên (`Admin`)

| Chức năng | Route giao diện (Frontend) | API Endpoint (Backend `/api/v1`) |
|---|---|---|
| Đăng nhập Admin & Dashboard tổng quan | `/admin/login`, `/admin`, `/admin/reports` | `GET /dashboard/admin/stats`, `GET /dashboard/admin/reports` |
| Quản lý Người dùng & Phân quyền | `/admin/users`, `/admin/roles` | `GET /users/admin`, `PUT /users/admin/:id/status`, `DELETE /users/admin/:id` |
| Quản lý & Duyệt Bất động sản | `/admin/properties` | `GET /properties/admin/list`, `POST /properties/admin`, `PUT /properties/admin/:id`, `PUT /properties/admin/:id/status`, `DELETE /properties/admin/:id` |
| Quản lý & Duyệt Đất nền | `/admin/lands` | `GET /lands/admin/list`, `POST /lands/admin`, `PUT /lands/admin/:id`, `PUT /lands/admin/:id/status`, `DELETE /lands/admin/:id` |
| Quản lý & Duyệt Thiết kế | `/admin/designs` | `GET /designs/admin/list`, `POST /designs/admin`, `PUT /designs/admin/:id`, `PUT /designs/admin/:id/status`, `DELETE /designs/admin/:id` |
| Quản lý Kiến trúc sư | `/admin/architects` | `GET /architects/admin/list`, `POST /architects/admin`, `PUT /architects/admin/:id`, `PUT /architects/admin/:id/status`, `DELETE /architects/admin/:id` |
| Quản lý Đơn hàng | `/admin/orders` | `GET /orders/admin/stats`, `GET /orders/admin/list`, `GET /orders/admin/:id`, `PUT /orders/admin/:id/status`, `POST /orders/admin/:id/notes`, `DELETE /orders/admin/:id` |
| Quản lý Thanh toán & Hoàn tiền | `/admin/payments` | `GET /payments/admin/stats`, `GET /payments/admin/list`, `GET /payments/admin/export`, `GET /payments/admin/:id`, `PUT /payments/admin/:id/status`, `POST /payments/admin/:id/refund` |
| Quản lý Yêu cầu tư vấn | `/admin/consultations/*` | `GET /consultations/admin/list`, `PUT /consultations/admin/:id/status`, `DELETE /consultations/admin/:id` |
| Quản lý Dự án | `/admin/projects` | `GET /projects/admin/list`, `PUT /projects/admin/:id/status`, `DELETE /projects/admin/:id` |
| Quản lý Tin nhắn | `/admin/messages` | `GET /messages/admin/conversations`, `GET /messages/admin/:userId1/:userId2` |
| Quản lý Hỗ trợ (`SupportTickets`) | `/admin/support` | `GET /support/admin/list`, `PUT /support/admin/:id/status`, `POST /support/admin/:id/reply` |
| Quản lý Đánh giá (`Reviews`) | `/admin/reviews` | `GET /reviews/admin/list`, `DELETE /reviews/admin/:id` |
| Quản lý Bài viết (`Articles`) | `/admin/articles` | `GET /articles/admin/list`, `POST /articles/admin`, `PUT /articles/admin/:id`, `PUT /articles/admin/:id/status`, `DELETE /articles/admin/:id` |
| Giám sát AI & Dự đoán (`HouseProposals`) | `/admin/ai`, `/admin/predictions` | `GET /ai/admin/stats`, `GET /ai/admin/predictions` |
| Gửi Thông báo hàng loạt | `/admin/notifications` | `POST /notifications/admin/send` |
| Cấu hình hệ thống & Nhật ký kiểm toán | `/admin/settings`, `/admin/audit-logs` | `GET /settings`, `PUT /settings`, `GET /audit` |

---

## 3. Luồng chi tiết từng bước, Trạng thái & Điều kiện rẽ nhánh

### 3.1. Đăng ký và Đăng nhập (Email, Google, Passkey)

#### A. Đăng ký bằng Email (`POST /api/v1/auth/register`)
1. Client gửi `{ email, password, fullName, phone, role }` (mặc định `role = 'User'`).
2. `authService.registerUser` truy vấn `Users` kiểm tra `Email` đã tồn tại chưa.
   - **Rẽ nhánh thất bại:** Nếu `Email` đã tồn tại -> ném lỗi `'Email đã được sử dụng!'`.
   - **Rẽ nhánh thành công:** Băm `password` bằng `bcryptjs` (salt 10 rounds), `INSERT` vào `Users` với `Provider = 'email'`, trả về HTTP `201` gồm `{ id, email, fullName, role }`.
3. **Fallback ở Frontend (`src/services/authService.js`):** Nếu backend không phản hồi (`Failed to fetch`), frontend tự lưu email vào `localStorage` (`hm_mock_registered_emails`) và trả về thành công giả lập.

#### B. Đăng nhập bằng Email (`POST /api/v1/auth/login`)
1. Client gửi `{ email, password }`.
2. `authService.loginUser` tìm `Users` theo `Email`.
   - **Rẽ nhánh 1 (Không tồn tại):** Báo lỗi `'Email hoặc mật khẩu không chính xác!'`.
   - **Rẽ nhánh 2 (Tài khoản chỉ đăng nhập MXH):** Nếu `PasswordHash` null hoặc bắt đầu bằng `'SOCIAL_'` -> yêu cầu đăng nhập bằng Google/Facebook.
   - **Rẽ nhánh 3 (Sai mật khẩu):** `bcrypt.compare` trả `false` -> báo lỗi `'Email hoặc mật khẩu không chính xác!'`.
   - **Rẽ nhánh 4 (Thành công):** Cập nhật `LastLoginAt = GETDATE()`, ký JWT (thời hạn `JWT_ACCESS_EXPIRATION_MINUTES`, mặc định 1440 phút), trả về `{ user, token }`.
3. **Admin Login (`src/pages/Admin/AdminLogin.jsx`):** Sau khi gọi `authService.login`, frontend kiểm tra `user.role.toLowerCase() === 'admin'`; nếu không phải `Admin` thì từ chối điều hướng vào `/admin`.

#### C. Đăng nhập bằng Google (`POST /api/v1/auth/google`)
1. Frontend dùng `@react-oauth/google` lấy `accessToken` và gửi lên `POST /api/v1/auth/google`.
2. Backend gọi `https://www.googleapis.com/oauth2/v3/userinfo` với `Bearer <accessToken>`.
   - **Rẽ nhánh thất bại:** API Google trả lỗi hoặc thiếu `sub` -> ném lỗi `'Token Google không hợp lệ'` / `'Không thể xác thực với Google'`.
3. Backend tìm user trong `Users` theo thứ tự ưu tiên:
   - **Nhánh 1 — Đã có `GoogleId`:** Đăng nhập ngay, cập nhật `LastLoginAt` (và `AvatarUrl` nếu đang trống).
   - **Nhánh 2 — Trùng `Email` nhưng chưa có `GoogleId`:** Gắn `GoogleId`, `EmailVerified`, cập nhật `Provider = 'google'` nếu trước đó là `'email'`, rồi đăng nhập.
   - **Nhánh 3 — Người dùng hoàn toàn mới:** `INSERT` bản ghi mới với `Role = 'User'`, `Provider = 'google'`, `PasswordHash = NULL`, `isNewUser = true`.
4. Backend ký JWT và trả về `{ user, token, isNewUser }`.

#### D. Đăng ký & Đăng nhập bằng Passkey / Face ID (WebAuthn)
- **Đăng ký Passkey** (yêu cầu đã đăng nhập `authenticate`):
  1. Frontend gọi `GET /api/v1/auth/faceid/register-options` -> Backend gọi `generateRegistrationOptions` (`@simplewebauthn/server`, `rpID = 'localhost'`, `residentKey = 'required'`), lưu `options.challenge` vào `Users.CurrentChallenge`.
  2. Trình duyệt xác thực sinh trắc học (`startRegistration`), gửi attestation về `POST /api/v1/auth/faceid/register-verify`.
  3. Backend kiểm tra `Users.CurrentChallenge`: nếu null -> trả `400` (Challenge expired). Nếu verify thành công -> kiểm tra `CredentialID` chưa trùng -> `INSERT` vào `WebAuthnCredentials`, xóa `CurrentChallenge = NULL`, trả `200`. Nếu verify thất bại -> trả `400`.
- **Đăng nhập Passkey** (không cần nhập username):
  1. Frontend gọi `GET /api/v1/auth/faceid/login-options` -> Backend sinh `options` (`allowCredentials: []`) và trả về client giữ `challenge`.
  2. Trình duyệt chọn Passkey (`startAuthentication`), gửi `{ body, originalChallenge }` lên `POST /api/v1/auth/faceid/login-verify`.
  3. Backend tìm `WebAuthnCredentials` theo `body.id`:
     - **Không tìm thấy thiết bị** -> `400`.
     - **Verify chữ ký thất bại** -> `400`.
     - **Verify thành công** -> Tăng `Counter`, cập nhật `LastUsedAt`, ký JWT và trả `{ user, token }`.

---

### 3.2. Đăng tin Bất động sản và Duyệt tin

1. **Đăng tin BĐS (`POST /api/v1/properties/admin`):**
   - Hiện tại chỉ có endpoint dành cho Admin (`isAdmin(req.user)`). Nếu không phải `Admin` -> `403 Forbidden`.
   - Backend (`propertiesService.createProperty`) gán `SellerId = req.user.id`, `INSERT` vào `Properties` (mặc định `Status = data.status || 'Active'`) và lặp qua `data.images` để `INSERT` vào `PropertyImages`.
2. **Hiển thị tin công khai (`GET /api/v1/properties`):**
   - `queryProperties` mặc định chỉ trả về các tin thỏa: `Status = 'Active' OR Status = 'Available' OR Status = N'Đang bán' OR Status IS NULL`.
   - Hỗ trợ lọc theo `search`, `type`, `city`, `bedrooms`, `bathrooms`, `minPrice`, `maxPrice`, `minArea`, `maxArea`, sắp xếp và phân trang.
3. **Duyệt / Đổi trạng thái tin (`PUT /api/v1/properties/admin/:id/status`):**
   - Admin gửi `{ status }` -> Backend cập nhật `UPDATE Properties SET Status = @Status, UpdatedAt = GETDATE()`.
   - **Trạng thái có thể có:** Trong `schema.sql` ràng buộc `Status IN ('Available', 'Sold', 'Pending')`, ngoài ra cột `ApprovalStatus` mặc định `'Pending'` (`migration_approval.sql`) và service cũng dùng `'Active'`, `N'Đang bán'`.
   - **Rẽ nhánh hiển thị:** Nếu tin ở trạng thái `'Active'` / `'Available'` -> xuất hiện trên trang `/mua-nha`; nếu đổi sang `'Pending'` hoặc `'Sold'` -> không còn xuất hiện trong truy vấn công khai mặc định.
4. **Sửa / Xóa tin (`PUT /api/v1/properties/admin/:id`, `DELETE /api/v1/properties/admin/:id`):**
   - Khi xóa, backend xóa `PropertyImages` trước rồi mới xóa `Properties` để đảm bảo toàn vẹn khóa ngoại.

---

### 3.3. Đăng Thiết kế (`Designs`)

1. **Tạo mẫu thiết kế (`POST /api/v1/designs/admin`):**
   - Yêu cầu JWT + quyền `Admin` (`403` nếu không phải `Admin`).
   - Backend gán `ArchitectId = req.body.architectId || req.user.id`.
   - `designsService.createDesign` chuyển đổi `floorPlans`, `rooms`, `specifications`, `tags` sang JSON string, `INSERT` vào `Designs` và thêm ảnh chi tiết vào `DesignImages` (nếu có).
2. **Xem danh sách & Chi tiết (`GET /api/v1/designs`, `GET /api/v1/designs/:id`):**
   - Lọc theo `style`, `category`, `search`, `status`, `approvalStatus`, `limit`.
   - Khi lấy chi tiết (`getDesignById`), backend tự động parse các trường JSON (`FloorPlans`, `Rooms`, `Specifications`, `Tags`) và gộp danh sách ảnh từ `DesignImages`.
3. **Duyệt / Đổi trạng thái (`PUT /api/v1/designs/admin/:id/status`):**
   - Cập nhật trạng thái mẫu thiết kế (trong `schema.sql` + `migration_approval.sql` có `ApprovalStatus` mặc định `'Pending'`; khi lọc công khai trên `queryDesigns`, nếu truyền `approvalStatus` thì lọc theo giá trị đó, nếu không truyền sẽ trả về tất cả).

---

### 3.4. Giỏ hàng (`Cart`)

Toàn bộ API giỏ hàng yêu cầu `authenticate` (trả `401` nếu chưa đăng nhập).

1. **Xem giỏ hàng (`GET /api/v1/cart`):**
   - `cartService.getCartByUser(userId)` tìm bản ghi trong `Carts`; nếu chưa có thì tự động `INSERT` giỏ hàng mới (`TotalAmount = 0`).
   - Truy vấn `CartItems` kèm `LEFT JOIN Designs`, `Properties`, `Lands` để trả về tên, ảnh, phân loại mới nhất.
2. **Thêm vào giỏ (`POST /api/v1/cart/items`):**
   - Validate body bằng Joi (`cartValidation.addItemSchema`).
   - Mở **SQL Transaction**:
     - Chuẩn hóa `productType` thành `'Design'` hoặc `'Service'`.
     - **Kiểm tra giá từ DB:** Nếu `Design` -> lấy `Designs.EstimatedCost` (nếu không có thì lấy `itemData.price`, mặc định `12.000.000`). Nếu `Service` -> tìm `Properties.Price`, tiếp theo `Lands.Price` (mặc định `5.000.000`). *(Không kiểm tra tồn kho số lượng vì sản phẩm là gói thiết kế/dịch vụ số)*.
     - **Rẽ nhánh trùng sản phẩm:** Nếu `ProductId` đã có trong `CartItems` của giỏ -> cộng dồn `Quantity` và cập nhật `Price`; nếu chưa có -> `INSERT` dòng mới.
     - Tính lại `Carts.TotalAmount = SUM(Quantity * Price)` và `commit`. Nếu có lỗi -> `rollback`.
3. **Cập nhật số lượng / Xóa mục (`PATCH /api/v1/cart/items/:itemId`, `DELETE /api/v1/cart/items/:itemId`):**
   - Kiểm tra quyền sở hữu (`CartItems` thuộc `Carts.UserId = userId`). Nếu không thuộc user -> ném lỗi `'Sản phẩm không thuộc giỏ hàng của bạn'`. Cập nhật/xóa và tính lại `Carts.TotalAmount`.

---

### 3.5. Đặt hàng (`Orders`)

1. **Kiểm tra mã giảm giá (`POST /api/v1/orders/validate-voucher`):**
   - `ordersService.validateVoucher(code, totalAmount)` kiểm tra 3 mã hợp lệ được định nghĩa trong code:
     - `HOMEMATCH10`: Giảm 10%, tối đa 5.000.000đ.
     - `WELCOME2026`: Giảm 1.000.000đ (không vượt quá tổng đơn).
     - `KIENTRUCVIP`: Giảm 2.000.000đ với điều kiện `subtotal >= 10.000.000đ` (nếu nhỏ hơn -> `valid: false`).
   - Mã khác -> trả `{ valid: false, discountAmount: 0 }`.
2. **Tạo đơn hàng (`POST /api/v1/orders/checkout`):**
   - Mở **SQL Transaction**:
     - Lấy danh sách item từ `checkoutData.items` hoặc từ `Carts` của user (có hỗ trợ lọc theo `selectedItemIds`).
     - **Rẽ nhánh giỏ trống:** Nếu không có item nào -> ném lỗi `'Giỏ hàng của bạn đang trống!'`.
     - **Đối chiếu giá từ DB:** Với mỗi item, truy vấn lại `Designs.EstimatedCost` hoặc `Properties.Price` để tính `calculatedSubtotal`. Nếu `calculatedSubtotal <= 0` -> báo lỗi tổng giá trị không hợp lệ.
     - Áp dụng `validateVoucher` (nếu có) -> tính `finalTotal`.
     - `INSERT` `Orders` với `OrderStatus = 'PendingPayment'`.
     - `INSERT` từng dòng vào `OrderItems`.
     - `INSERT` bản ghi thanh toán khởi tạo vào `Payments` với `PaymentStatus = 'Pending'`.
     - `INSERT` lịch sử vào `OrderStatusHistory` (`PendingPayment`).
     - Xóa các `cartItemId` đã thanh toán khỏi `CartItems` và cập nhật lại `Carts.TotalAmount`.
     - `Commit` transaction và trả về chi tiết đơn hàng kèm `paymentInstructions` (link ảnh QR **VietQR** Techcombank với nội dung `HM<OrderId>`).
3. **Các trạng thái đơn hàng (`Orders.OrderStatus`) và rẽ nhánh:**
   - `'PendingPayment'`: Mới tạo, chờ thanh toán.
   - `'Paid'`: Đã thanh toán thành công.
   - `'Completed'`: Admin xác nhận hoàn tất đơn hàng.
   - `'Cancelled'`: Đã hủy (từ `POST /api/v1/orders/:id/cancel` hoặc Admin hoàn tiền).
   - **Điều kiện rẽ nhánh hủy đơn (`cancelOrder`):**
     - Nếu đơn đã là `'Cancelled'` -> trả về thông tin đơn hiện tại.
     - Nếu đơn đã là `'Completed'` -> ném lỗi `'Không thể hủy đơn hàng đã hoàn tất'`.
     - Các trạng thái khác -> chuyển sang `'Cancelled'` và ghi `OrderStatusHistory`.

---

### 3.6. Thanh toán (`Payments`)

1. **Khách xác nhận thanh toán (`POST /api/v1/orders/:id/pay`):**
   - Kiểm tra đơn hàng thuộc `userId`:
     - Nếu `OrderStatus` đã là `'Paid'` hoặc `'Completed'` -> trả về đơn hiện tại (không xử lý trùng).
     - Nếu `OrderStatus === 'Cancelled'` -> ném lỗi `'Đơn hàng đã bị hủy, không thể thực hiện thanh toán'`.
     - Nếu đang `'PendingPayment'` -> mở Transaction: đổi `Orders.OrderStatus = 'Paid'`, cập nhật (hoặc thêm mới) `Payments.PaymentStatus = 'Success'`, ghi `OrderStatusHistory`.
2. **Kiểm tra trạng thái thanh toán (`GET /api/v1/orders/:id/verify-payment`):**
   - Trả về `{ isPaid, orderStatus, paymentStatus, paymentInstructions }` để frontend kiểm tra kết quả.
3. **Quản trị thanh toán & Hoàn tiền (Admin):**
   - **Trạng thái thanh toán (`Payments.PaymentStatus`):** `'Pending'`, `'Success'`, `'Failed'`, `'Refunded'`.
   - **Đổi trạng thái (`PUT /api/v1/payments/admin/:id/status`):** Nếu đổi thành `'Success'` -> tự động đồng bộ `Orders.OrderStatus = 'Paid'` (nếu đơn đang `'PendingPayment'`). Nếu đổi thành `'Refunded'` -> tự động chuyển `Orders.OrderStatus = 'Cancelled'`.
   - **Hoàn tiền (`POST /api/v1/payments/admin/:id/refund`):** Cập nhật `Payments.PaymentStatus = 'Refunded'`, chuyển `Orders.OrderStatus = 'Cancelled'`, và ghi chú `[Hoàn tiền]` vào `OrderStatusHistory`.

---

### 3.7. Chat AI (HomematchAI Widget & AI Home Advisor)

#### A. Box Chat Widget (`POST /api/v1/ai/stream` — SSE)
1. Controller mở kết nối `Content-Type: text/event-stream` (`optionalAuthenticate` để nhận biết user nếu đã đăng nhập).
2. `ai.orchestrator.js` (`handleChatStream`) lấy/tạo session in-memory (TTL 2 giờ), phân loại ý định (`classifyRequest`) và trích xuất tiêu chí giá/phòng ngủ/khu vực (`extractSearchCriteria`).
3. **Các nhánh xử lý chính:**
   - **Nhánh `security_boundary` (phát hiện prompt injection / hỏi cấu hình hệ thống):** Từ chối lịch sự bằng câu trả lời cố định và kết thúc stream.
   - **Nhánh dữ liệu cá nhân (`user_orders`, `user_consultations`, `user_projects`):** Gọi `ai.tools.js`. Nếu `req.user` là `null` -> tool trả `status: 'unauthorized'`, AI nhắc người dùng đăng nhập. Nếu có dữ liệu -> đưa vào LLM trả lời.
   - **Nhánh tìm kiếm BĐS / Đất / Thiết kế / KTS:** Truy vấn SQL Server qua `ai.tools.js`. Nếu có kết quả -> gửi ngay event `{ type: 'tool_data', tool, data }` để frontend hiển thị thẻ sản phẩm.
4. **Sinh câu trả lời & Fallback:**
   - Kiểm tra `ollamaService.getStatus()`:
     - **Nếu Ollama khả dụng (`available: true`):** Gửi prompt (kèm tri thức từ `ai.knowledge.js` và dữ liệu DB vừa truy vấn) tới model `qwen3:latest` (hoặc model qwen khả dụng), stream từng `{ type: 'chunk', content }` về client.
     - **Nếu Ollama offline, lỗi hoặc trả về rỗng:** Tự động chuyển sang `handleGroundedSynthesis()` tổng hợp câu trả lời trực tiếp từ dữ liệu DB và tri thức hệ thống, stream về client.
5. Ghi lịch sử câu hỏi & phản hồi vào bảng `AILogs`, gửi event `{ type: 'done' }` và đóng stream.

#### B. AI Home Advisor (`POST /api/v1/ai/advisor/stream` & Proposals)
1. Nhận `{ message, sessionId, profile }`, phân tích nhu cầu xây/mua nhà qua `ai.advisor.js`.
2. Sử dụng **Smart Parameter Engine** (`suggestParameters`) và hàm tính dự toán (`calculateConstructionCost`), đối chiếu với BĐS/Thiết kế trong DB, stream phản hồi SSE (có fallback nếu Ollama offline).
3. **Lưu & xem phương án (`HouseProposals`):**
   - `POST /api/v1/ai/advisor/proposals` & `GET /api/v1/ai/advisor/proposals`: Nếu chưa đăng nhập -> trả `401` (`'Vui lòng đăng nhập...'`). Nếu đã đăng nhập -> lưu/lấy phương án từ bảng `HouseProposals` với các trạng thái: `'Draft'`, `'Saved'`, `'Selected'`, `'Linked'`, `'Archived'`.

---

### 3.8. Đặt lịch tư vấn (`Consultations`)

1. **Người dùng gửi yêu cầu (`POST /api/v1/consultations` — yêu cầu `authenticate`):**
   - Nếu chưa đăng nhập -> `401 Unauthorized`.
   - Frontend trang `/yeu-cau-tu-van` (`DesignConsultation.jsx`) cho phép chọn ngữ cảnh (BĐS, Đất, Thiết kế, Tùy chỉnh thiết kế, Kiến trúc sư hoặc tư vấn chung).
   - Backend (`consultationsService.createConsultation`) `INSERT` vào `ConsultationRequests` với `UserId`, `PropertyId` (nullable), `DesignId` (nullable), `Notes`. Trạng thái mặc định trong DB là `'Pending'`.
2. **Người dùng xem danh sách của mình (`GET /api/v1/consultations/my-requests`):**
   - Trả về các yêu cầu có `UserId = req.user.id`, sắp xếp mới nhất trước.
3. **Admin quản lý & duyệt lịch (`GET /api/v1/consultations/admin/list`, `PUT /api/v1/consultations/admin/:id/status`, `DELETE /api/v1/consultations/admin/:id`):**
   - Admin lọc theo `search`, `status` và cập nhật trạng thái.
   - **Các trạng thái có thể có (`ConsultationRequests.Status`):** `'Pending'`, `'Approved'`, `'Rejected'`, `'Completed'`.

---

## 4. Chức năng chỉ mới có bảng/route nhưng chưa dùng ở giao diện

Đối chiếu toàn bộ bảng trong `backend/database/` và route trong `backend/src/modules/` với các lời gọi API trong `src/` ghi nhận các hạng mục sau:

| Thành phần | Tình trạng trong Backend / CSDL | Tình trạng ở Giao diện (Frontend `src/`) |
|---|---|---|
| **Virtual Tours 360° API** (`VirtualTours`, `VirtualTourScenes`, `VirtualTourHotspots`, route `GET /api/v1/virtual-tours/*`) | Đã có 3 bảng trong `migration_virtual_tours.sql` và module `virtualTour` với 3 endpoint GET. | Chưa gọi các API `/api/v1/virtual-tours/*`. Các component `Panorama360Viewer.jsx`, `PropertyGallery.jsx`, `DesignDetails.jsx` đang lấy dữ liệu 360° từ `propertyAssets.js`, `mockDesigns.js` hoặc trường `VirtualTourUrl`. |
| **Home API** (`GET /api/v1/home`) | Đã khai báo `home.routes.js` trong `backend/src/routes/index.js`. | Không có lời gọi nào tới `/api/v1/home` từ frontend. |
| **Ví & Giao dịch** (`Wallets`, `Transactions`) | Đã có lệnh `CREATE TABLE` trong `migration_full_system.sql`, nhưng **chưa có** module/route backend nào thao tác với 2 bảng này. | Trang `/dashboard/vi-giao-dich` (`WalletContent.jsx`) hiện hoạt động độc lập bằng dữ liệu mock/localStorage trên frontend. |
| **Yêu thích** (`Favorites`) | Đã có bảng trong `schema.sql` và được `journey.service.js` đếm số lượng (`SELECT`), nhưng **chưa có** route CRUD `/api/v1/favorites`. | Trang `/dashboard/yeu-thich` (`FavoritesMain.jsx`) lưu và hiển thị danh sách yêu thích qua `AppContext` (`localStorage`). |
| **Cài đặt người dùng** (`UserSettings`) | Đã có bảng trong `migration_full_system.sql`, nhưng **chưa có** route backend (route `/api/v1/settings` hiện chỉ đọc/ghi `SystemSettings` cho Admin). | Trang `/dashboard/cai-dat/*` chỉ gọi các API đổi mật khẩu/Passkey, không lưu theme/language vào `UserSettings`. |
| **Thành viên dự án** (`ProjectMembers`) | Đã có bảng trong `migration_full_system.sql`, nhưng **chưa có** truy vấn SQL hay route backend nào sử dụng bảng này. | Trang `/dashboard/cong-tac-du-an` chưa kết nối với bảng `ProjectMembers` ở DB. |
| **Gửi Đánh giá & Ticket hỗ trợ phía User** (`Reviews`, `SupportTickets`) | Chỉ mới có route cho Admin (`/api/v1/reviews/admin/*`, `/api/v1/support/admin/*`), chưa có route `POST /api/v1/reviews` hay `POST /api/v1/support` cho người dùng. | Giao diện Admin có quản lý danh sách/trả lời, nhưng phía User chưa có API tạo mới đánh giá/ticket vào DB. |

