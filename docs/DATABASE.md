# Tài liệu Cơ sở dữ liệu — HomeMatch

> **Hệ quản trị CSDL:** Microsoft SQL Server (`HomeMatch`)  
> **Driver kết nối:** `mssql` (Node.js) — cấu hình tại [`backend/src/config/database.js`](../backend/src/config/database.js)  
> **Nguồn tài liệu:** Tổng hợp trực tiếp từ các file `.sql` trong `backend/database/`, các script khởi tạo (`setup_audit_logs.js`, `setup_reviews.js`, `setup_settings.js`, `seed_designs_8.js`) và truy vấn SQL thực tế trong `backend/src/modules/`.

---

## 1. Tổng quan & Phân nhóm Module

Cơ sở dữ liệu `HomeMatch` gồm **39 bảng** (37 bảng có lệnh `CREATE TABLE` trong `.sql`/script khởi tạo và 2 bảng `ArchitectProfiles`, `LandImages` được truy vấn trong code backend nhưng chưa có script `CREATE TABLE` trong `backend/database/`), chia thành **8 module nghiệp vụ**:

1. **Tài khoản & Bảo mật:** `Users`, `WebAuthnCredentials`
2. **Bất động sản, Đất đai, Khu vực & Virtual Tour 360:** `Areas`, `Properties`, `PropertyImages`, `Lands`, `LandImages`, `VirtualTours`, `VirtualTourScenes`, `VirtualTourHotspots`
3. **Thiết kế & Kiến trúc sư:** `Designs`, `DesignImages`, `ArchitectProfiles`, `ArchitectFollows`
4. **Tư vấn, Dự án & Nhà ở:** `ConsultationRequests`, `Projects`, `Tasks`, `ProjectMembers`, `Homes`, `MyJourney`
5. **Giỏ hàng, Đơn hàng & Thanh toán:** `Carts`, `CartItems`, `Orders`, `OrderItems`, `OrderStatusHistory`, `Payments`, `Wallets`, `Transactions`
6. **AI & Đề xuất nhà ở:** `AILogs`, `HouseProposals`
7. **Tương tác, Nội dung & Hỗ trợ:** `Favorites`, `Messages`, `Notifications`, `SupportTickets`, `Articles`, `Reviews`
8. **Hệ thống & Quản trị:** `UserSettings`, `SystemSettings`, `AuditLogs`

---

## 2. Chi tiết các bảng theo Module

### Module 1: Tài khoản & Bảo mật

#### 1.1. `Users`
Lưu trữ thông tin tài khoản người dùng, phân quyền, thông tin đăng nhập OAuth và WebAuthn challenge.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `UserId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã định danh người dùng |
| `Email` | `NVARCHAR(255)` | NO | UNIQUE | - | Email đăng nhập |
| `PasswordHash` | `NVARCHAR(255)` | YES | - | - | Mật khẩu đã băm (`bcrypt`); `NULL` nếu chỉ dùng OAuth (sau `migration_oauth_providers.sql`) |
| `FullName` | `NVARCHAR(255)` | NO | - | - | Họ và tên hiển thị |
| `Phone` | `NVARCHAR(20)` | YES | - | `NULL` | Số điện thoại |
| `Role` | `NVARCHAR(50)` | YES | - | `'User'` | Vai trò: `'User'`, `'Admin'`, `'Architect'`, `'Seller'` |
| `AvatarUrl` | `NVARCHAR(500)` | YES | - | `NULL` | Đường dẫn ảnh đại diện |
| `Status` | `NVARCHAR(20/50)` | YES | - | `'Active'` | Trạng thái tài khoản (`'Active'`, `'Locked'`) — thêm qua `migration_users.sql` / `add_status_to_users.sql` |
| `Provider` | `NVARCHAR(50)` | YES | - | `'email'` | Phương thức đăng nhập (`'email'`, `'google'`, `'facebook'`) — `migration_oauth_providers.sql` |
| `GoogleId` | `NVARCHAR(255)` | YES | UNIQUE (filtered) | `NULL` | Google Subject ID (`sub`) — `migration_oauth_providers.sql` |
| `FacebookId` | `NVARCHAR(255)` | YES | UNIQUE (filtered) | `NULL` | Facebook User ID — `migration_oauth_providers.sql` |
| `EmailVerified` | `BIT` | YES | - | `0` | Trạng thái xác thực email — `migration_oauth_providers.sql` |
| `LastLoginAt` | `DATETIME` | YES | - | `NULL` | Thời điểm đăng nhập gần nhất — `migration_oauth_providers.sql` |
| `CurrentChallenge` | `NVARCHAR(500)` | YES | - | `NULL` | Challenge tạm thời phục vụ đăng ký/đăng nhập Passkey — `migration_webauthn.sql` |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời gian tạo |
| `UpdatedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời gian cập nhật |

#### 1.2. `WebAuthnCredentials`
Lưu trữ thông tin Passkey / Face ID (WebAuthn) gắn với từng tài khoản.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `Id` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã bản ghi credential |
| `CredentialID` | `NVARCHAR(500)` | NO | - | - | ID của credential từ trình duyệt/thiết bị |
| `UserId` | `INT` | NO | FK (`Users.UserId`) | - | Chủ sở hữu Passkey |
| `PublicKey` | `NVARCHAR(MAX)` | NO | - | - | Public key (base64url) để xác thực chữ ký |
| `Counter` | `INT` | YES | - | `0` | Bộ đếm chống replay attack |
| `DeviceType` | `NVARCHAR(100)` | YES | - | `'single-device'` | Loại thiết bị (`single-device`, `multi-device`) |
| `DeviceName` | `NVARCHAR(255)` | YES | - | `NULL` | Tên gợi nhớ của thiết bị |
| `Transports` | `NVARCHAR(255)` | YES | - | `NULL` | Phương thức truyền tải (`internal`, `usb`, `ble`...) |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày đăng ký Passkey |
| `LastUsedAt` | `DATETIME` | YES | - | `GETDATE()` | Lần sử dụng gần nhất |

---

### Module 2: Bất động sản, Đất đai, Khu vực & Virtual Tour 360

#### 2.1. `Areas`
Lưu trữ thông tin các khu vực địa lý phục vụ tính năng Khám phá khu vực và liên kết BĐS/đất.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `AreaId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã khu vực |
| `Slug` | `NVARCHAR(255)` | NO | UNIQUE | - | Định danh URL thân thiện |
| `Name` | `NVARCHAR(255)` | NO | - | - | Tên khu vực |
| `City` | `NVARCHAR(255)` | YES | - | `NULL` | Tỉnh/Thành phố |
| `Description` | `NVARCHAR(MAX)` | YES | - | `NULL` | Mô tả khu vực |
| `Latitude` | `DECIMAL(9,6)` | YES | - | `NULL` | Vĩ độ |
| `Longitude` | `DECIMAL(9,6)` | YES | - | `NULL` | Kinh độ |
| `Population` | `INT` | YES | - | `NULL` | Dân số tham khảo |
| `AreaKm2` | `DECIMAL(12,3)` | YES | - | `NULL` | Diện tích (km²) |
| `CreatedAt` | `DATETIME2` | NO | - | `SYSUTCDATETIME()` | Ngày tạo |
| `UpdatedAt` | `DATETIME2` | NO | - | `SYSUTCDATETIME()` | Ngày cập nhật |

#### 2.2. `Properties`
Lưu trữ danh sách nhà ở/căn hộ/biệt thự đang rao bán hoặc cho thuê.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `PropertyId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã bất động sản |
| `SellerId` | `INT` | NO | FK (`Users.UserId`) | - | Người đăng bán |
| `Title` | `NVARCHAR(255)` | NO | - | - | Tiêu đề tin đăng |
| `Description` | `NVARCHAR(MAX)` | YES | - | `NULL` | Mô tả chi tiết |
| `Price` | `DECIMAL(18,2)` | NO | - | - | Giá bán/thuê (VNĐ) |
| `Area` | `DECIMAL(10,2)` | NO | - | - | Diện tích (m²) |
| `Bedrooms` | `INT` | YES | - | `NULL` | Số phòng ngủ |
| `Bathrooms` | `INT` | YES | - | `NULL` | Số phòng tắm |
| `Address` | `NVARCHAR(500)` | YES | - | `NULL` | Địa chỉ chi tiết |
| `City` | `NVARCHAR(100)` | YES | - | `NULL` | Thành phố |
| `Status` | `NVARCHAR(50)` | YES | - | `'Available'` | Trạng thái (`'Available'`, `'Sold'`, `'Pending'`; service còn dùng `'Active'`) |
| `PropertyType` | `NVARCHAR(50)` | YES | - | `'House'` | Loại hình (`House`, `Villa`, `Apartment`, `Căn hộ`...) |
| `ApprovalStatus` | `NVARCHAR(50)` | NO | - | `'Pending'` | Trạng thái duyệt admin (`migration_approval.sql`) |
| `AreaId` | `INT` | YES | FK (`Areas.AreaId`) | `NULL` | Khu vực (`migration_areas.sql`) |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày tạo |
| `Floors`, `Direction`, `BalconyDirection`, `LegalStatus`, `Furnishing`, `Amenities`, `VirtualTourUrl`, `Has360`, `ListingType`, `District`, `Ward`, `Image`, `UpdatedAt` | *(chưa xác định kiểu chính xác trong `.sql`)* | YES | - | - | **Lưu ý:** Các cột này được `properties.service.js` ghi/đọc nhưng không nằm trong `schema.sql` *(cần tồn tại sẵn trong DB thực tế)* |

#### 2.3. `PropertyImages`
Lưu danh sách hình ảnh chi tiết của từng bất động sản.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `ImageId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã ảnh |
| `PropertyId` | `INT` | NO | FK (`Properties.PropertyId`) | - | BĐS sở hữu ảnh |
| `ImageUrl` | `NVARCHAR(500)` | NO | - | - | Đường dẫn ảnh |
| `IsPrimary` | `BIT` | YES | - | `0` | Có phải ảnh đại diện không |
| `Category`, `OrderIndex`, `Caption` | *(chưa xác định kiểu chính xác trong `.sql`)* | YES | - | - | Được `properties.service.js` sử dụng khi lấy/thêm ảnh |

#### 2.4. `Lands`
Lưu trữ danh sách các lô đất nền/đất thổ cư.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `LandId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã lô đất |
| `SellerId` | `INT` | NO | FK (`Users.UserId`) | - | Người đăng bán |
| `Title` | `NVARCHAR(255)` | NO | - | - | Tiêu đề lô đất |
| `Price` | `DECIMAL(18,2)` | NO | - | - | Giá đất (VNĐ) |
| `Area` | `DECIMAL(10,2)` | NO | - | - | Diện tích (m²) |
| `City` | `NVARCHAR(100)` | YES | - | `NULL` | Thành phố/Tỉnh |
| `Status` | `NVARCHAR(50)` | YES | - | `'Available'` | Trạng thái giao dịch |
| `ApprovalStatus` | `NVARCHAR(50)` | NO | - | `'Pending'` | Trạng thái kiểm duyệt |
| `AreaId` | `INT` | YES | FK (`Areas.AreaId`) | `NULL` | Khu vực (`migration_areas.sql`) |
| `Description`, `Address`, `District`, `Ward`, `ZoningType`, `Frontage`, `Depth`, `RoadWidth`, `Direction`, `LegalStatus`, `Image`, `ListingType`, `CreatedAt`, `UpdatedAt` | *(chưa xác định kiểu chính xác trong `.sql`)* | YES | - | - | **Lưu ý:** Được `lands.service.js` sử dụng nhưng chưa có trong `schema.sql` |

#### 2.5. `LandImages` *(chưa có script `CREATE TABLE` trong `backend/database/`)*
Lưu danh sách hình ảnh cho từng lô đất (cột suy ra từ `lands.service.js`, `cart.service.js`, `orders.service.js`).

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `ImageId` | `INT` *(suy luận)* | NO | PK *(suy luận)* | - | Mã ảnh |
| `LandId` | `INT` *(suy luận)* | NO | FK (`Lands.LandId`) *(suy luận)* | - | Lô đất sở hữu ảnh |
| `ImageUrl` | `NVARCHAR` | NO | - | - | Đường dẫn ảnh |
| `IsPrimary` | `BIT` | YES | - | - | Ảnh đại diện |
| `Category` | `NVARCHAR` | YES | - | - | Phân loại ảnh |
| `OrderIndex` | `INT` | YES | - | - | Thứ tự hiển thị |
| `Caption` | `NVARCHAR` | YES | - | - | Chú thích ảnh |

#### 2.6. `VirtualTours`
Lưu cấu hình tour tham quan ảo 360° gắn với bất động sản hoặc mẫu thiết kế.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `TourId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã tour 360° |
| `PropertyId` | `INT` | YES | - | `NULL` | ID bất động sản liên kết (không khai báo FK cứng) |
| `DesignId` | `INT` | YES | - | `NULL` | ID thiết kế liên kết (không khai báo FK cứng) |
| `Title` | `NVARCHAR(255)` | NO | - | - | Tên tour |
| `Provider` | `NVARCHAR(50)` | YES | - | `'real-360'` | Nhà cung cấp/định dạng tour |
| `StartingSceneId` | `NVARCHAR(100)` | NO | - | - | Scene bắt đầu khi mở tour |
| `TotalFloors` | `INT` | YES | - | `2` | Tổng số tầng |
| `FloorPlanUrl` | `NVARCHAR(500)` | YES | - | `NULL` | Ảnh mặt bằng tổng thể |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày tạo |
| `UpdatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày cập nhật |

#### 2.7. `VirtualTourScenes`
Lưu các cảnh (phòng/không gian panorama) trong một tour 360°.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `SceneId` | `NVARCHAR(100)` | NO | PK | - | Mã định danh scene |
| `TourId` | `INT` | NO | - | - | Mã tour (`VirtualTours.TourId`, không khai báo FK cứng trong SQL) |
| `Name` | `NVARCHAR(255)` | NO | - | - | Tên phòng/cảnh |
| `Type` | `NVARCHAR(50)` | YES | - | `'interior'` | Loại không gian |
| `FloorId` | `NVARCHAR(50)` | YES | - | `'f1'` | Mã tầng |
| `FloorName` | `NVARCHAR(100)` | YES | - | `N'Tầng 1'` | Tên tầng |
| `PanoramaUrl` | `NVARCHAR(500)` | NO | - | - | Đường dẫn ảnh panorama 360 |
| `ThumbnailUrl` | `NVARCHAR(500)` | YES | - | `NULL` | Ảnh thu nhỏ |
| `InitialYaw` | `FLOAT` | YES | - | `0` | Góc xoay ngang ban đầu |
| `InitialPitch` | `FLOAT` | YES | - | `0` | Góc ngẩng ban đầu |
| `InitialFov` | `FLOAT` | YES | - | `75` | Trường nhìn ban đầu |
| `OrderIndex` | `INT` | YES | - | `0` | Thứ tự sắp xếp |

#### 2.8. `VirtualTourHotspots`
Lưu các điểm tương tác (di chuyển phòng hoặc thông tin) bên trong từng scene 360°.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `HotspotId` | `NVARCHAR(100)` | NO | PK | - | Mã hotspot |
| `SceneId` | `NVARCHAR(100)` | NO | - | - | Scene chứa hotspot (`VirtualTourScenes.SceneId`) |
| `Type` | `NVARCHAR(50)` | YES | - | `'scene'` | Loại hotspot (`scene` chuyển cảnh, `info`...) |
| `Yaw` | `FLOAT` | NO | - | - | Tọa độ góc ngang |
| `Pitch` | `FLOAT` | NO | - | - | Tọa độ góc dọc |
| `TargetSceneId` | `NVARCHAR(100)` | YES | - | `NULL` | Scene đích khi click |
| `Title` | `NVARCHAR(255)` | NO | - | - | Tiêu đề điểm nhấn |
| `Description` | `NVARCHAR(MAX)` | YES | - | `NULL` | Mô tả chi tiết |

---

### Module 3: Thiết kế & Kiến trúc sư

#### 3.1. `Designs`
Lưu trữ các mẫu thiết kế kiến trúc do kiến trúc sư đăng tải.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `DesignId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã mẫu thiết kế |
| `ArchitectId` | `INT` | NO | FK (`Users.UserId`) | - | Kiến trúc sư tạo mẫu |
| `Title` | `NVARCHAR(255)` | NO | - | - | Tên mẫu thiết kế |
| `Style` | `NVARCHAR(100)` | YES | - | `NULL` | Phong cách (`Hiện đại`, `Japandi`, `Indochine`...) |
| `EstimatedCost` | `DECIMAL(18,2)` | YES | - | `NULL` | Chi phí dự toán / giá bán gói thiết kế |
| `ApprovalStatus` | `NVARCHAR(50)` | NO | - | `'Pending'` | Trạng thái duyệt (`migration_approval.sql`) |
| `Image` | `NVARCHAR(500)` | YES | - | `NULL` | Ảnh đại diện (`seed_designs_8.js`) |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày tạo |
| `Category`, `Area`, `Floors`, `Bedrooms`, `Bathrooms`, `Frontage`, `Specs`, `FloorPlans`, `Rooms`, `Specifications`, `Tags` | *(chưa xác định kiểu chính xác trong `.sql`)* | YES | - | - | **Lưu ý:** Được `designs.service.js` sử dụng (nhiều trường lưu JSON string) nhưng không nằm trong `schema.sql` |

#### 3.2. `DesignImages`
Lưu thư viện ảnh chi tiết cho từng mẫu thiết kế.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `ImageId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã ảnh |
| `DesignId` | `INT` | NO | FK (`Designs.DesignId`) | - | Mẫu thiết kế sở hữu ảnh |
| `ImageUrl` | `NVARCHAR(500)` | NO | - | - | Đường dẫn ảnh |

#### 3.3. `ArchitectProfiles` *(chưa có script `CREATE TABLE` trong `backend/database/`)*
Lưu hồ sơ chuyên môn mở rộng của người dùng có vai trò `Architect` (cột suy ra từ `architects.service.js`).

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `UserId` | `INT` | NO | PK/FK (`Users.UserId`) *(suy luận)* | - | Liên kết tới tài khoản KTS |
| `Title` | `NVARCHAR` | YES | - | - | Chức danh |
| `Bio` | `NVARCHAR(MAX)` | YES | - | - | Giới thiệu bản thân |
| `Company` | `NVARCHAR` | YES | - | - | Công ty/Studio |
| `City`, `District`, `Address` | `NVARCHAR` | YES | - | - | Khu vực hoạt động |
| `Specialties`, `Styles`, `Languages`, `Services`, `SocialLinks` | `NVARCHAR(MAX)` | YES | - | - | Thông tin chuyên môn / JSON |
| `ExperienceYears`, `ProjectsCount`, `ReviewCount` | `INT` | YES | - | - | Số năm kinh nghiệm, số dự án, lượt đánh giá |
| `Rating` | `DECIMAL(3,2)` | YES | - | `5.0` | Điểm đánh giá trung bình |
| `ConsultationPrice`, `StartingPrice` | `DECIMAL(18,2)` | YES | - | `0` | Phí tư vấn / giá khởi điểm |
| `CoverImage` | `NVARCHAR` | YES | - | `NULL` | Ảnh bìa |
| `Verified` | `BIT` | YES | - | `1` | Đã xác minh hay chưa |
| `Availability` | `NVARCHAR` | YES | - | `'Available'` | Trạng thái nhận dự án |
| `ApprovalStatus` | `NVARCHAR` | YES | - | `'Approved'` | Trạng thái duyệt |
| `CreatedAt`, `UpdatedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời gian tạo/cập nhật |

#### 3.4. `ArchitectFollows`
Lưu quan hệ người dùng theo dõi (follow) kiến trúc sư.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `FollowId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã lượt theo dõi |
| `UserId` | `INT` | NO | FK (`Users.UserId`), UNIQUE (`UserId, ArchitectId`) | - | Người theo dõi |
| `ArchitectId` | `INT` | NO | FK (`Users.UserId`), UNIQUE (`UserId, ArchitectId`) | - | Kiến trúc sư được theo dõi (`UserId <> ArchitectId`) |
| `CreatedAt` | `DATETIME2` | NO | - | `SYSUTCDATETIME()` | Thời điểm theo dõi |

---

### Module 4: Tư vấn, Dự án & Nhà ở

#### 4.1. `ConsultationRequests`
Lưu yêu cầu đặt lịch tư vấn nhà ở hoặc thiết kế của khách hàng.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `RequestId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã yêu cầu tư vấn |
| `UserId` | `INT` | NO | FK (`Users.UserId`) | - | Người gửi yêu cầu |
| `PropertyId` | `INT` | YES | FK (`Properties.PropertyId`) | `NULL` | BĐS quan tâm (nếu có) |
| `DesignId` | `INT` | YES | FK (`Designs.DesignId`) | `NULL` | Mẫu thiết kế quan tâm (nếu có) |
| `Notes` | `NVARCHAR(MAX)` | YES | - | `NULL` | Ghi chú nhu cầu |
| `Status` | `NVARCHAR(50)` | YES | - | `'Pending'` | Trạng thái (`'Pending'`, `'Approved'`, `'Rejected'`, `'Completed'`) |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày tạo |

#### 4.2. `Projects`
Lưu các dự án xây dựng hoặc cải tạo nhà của người dùng.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `ProjectId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã dự án |
| `UserId` | `INT` | NO | FK (`Users.UserId`) | - | Chủ dự án |
| `Title` | `NVARCHAR(255)` | NO | - | - | Tên dự án |
| `Description` | `NVARCHAR(MAX)` | YES | - | `NULL` | Mô tả dự án |
| `Status` | `NVARCHAR(50)` | YES | - | `'Planning'` | Trạng thái (`'Planning'`, `'InProgress'`, `'Completed'`, `'OnHold'`) |
| `Budget` | `DECIMAL(18,2)` | YES | - | `0` | Ngân sách dự kiến |
| `StartDate` | `DATETIME` | YES | - | `NULL` | Ngày bắt đầu |
| `EndDate` | `DATETIME` | YES | - | `NULL` | Ngày kết thúc dự kiến |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày tạo |
| `UpdatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày cập nhật |

#### 4.3. `Tasks`
Lưu danh sách công việc (todo/kanban) thuộc từng dự án.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `TaskId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã công việc |
| `ProjectId` | `INT` | NO | FK (`Projects.ProjectId`) | - | Dự án chứa công việc |
| `Title` | `NVARCHAR(255)` | NO | - | - | Tiêu đề công việc |
| `Description` | `NVARCHAR(MAX)` | YES | - | `NULL` | Mô tả chi tiết |
| `Status` | `NVARCHAR(50)` | YES | - | `'Todo'` | Trạng thái (`'Todo'`, `'InProgress'`, `'Review'`, `'Done'`) |
| `DueDate` | `DATETIME` | YES | - | `NULL` | Hạn hoàn thành |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày tạo |

#### 4.4. `ProjectMembers`
Lưu thành viên tham gia cộng tác trong một dự án và vai trò của họ.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `MemberId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã thành viên |
| `ProjectId` | `INT` | NO | FK (`Projects.ProjectId`) | - | Dự án tham gia |
| `UserId` | `INT` | NO | FK (`Users.UserId`) | - | Tài khoản thành viên |
| `Role` | `NVARCHAR(50)` | YES | - | `'Viewer'` | Quyền (`'Owner'`, `'Editor'`, `'Viewer'`) |
| `JoinedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời điểm tham gia |

#### 4.5. `Homes`
Lưu danh sách bất động sản/ngôi nhà mà người dùng đang sở hữu hoặc quản lý (My Home).

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `HomeId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã ngôi nhà |
| `UserId` | `INT` | NO | FK (`Users.UserId`) | - | Chủ sở hữu |
| `Name` | `NVARCHAR(255)` | NO | - | - | Tên gọi ngôi nhà |
| `Address` | `NVARCHAR(500)` | YES | - | `NULL` | Địa chỉ |
| `PropertyType` | `NVARCHAR(50)` | YES | - | `NULL` | Loại hình nhà |
| `PurchaseDate` | `DATETIME` | YES | - | `NULL` | Ngày mua/nhận bàn giao |
| `PurchasePrice` | `DECIMAL(18,2)` | YES | - | `NULL` | Giá mua |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày tạo |

#### 4.6. `MyJourney`
Theo dõi các cột mốc trong hành trình sở hữu ngôi nhà của người dùng.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `JourneyId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã cột mốc |
| `UserId` | `INT` | NO | FK (`Users.UserId`) | - | Người dùng |
| `MilestoneName` | `NVARCHAR(255)` | NO | - | - | Tên cột mốc |
| `Description` | `NVARCHAR(MAX)` | YES | - | `NULL` | Mô tả cột mốc |
| `Status` | `NVARCHAR(50)` | YES | - | `'Pending'` | Trạng thái (`'Pending'`, `'Completed'`, `'Skipped'`) |
| `CompletedAt` | `DATETIME` | YES | - | `NULL` | Thời điểm hoàn thành |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày tạo |

---

### Module 5: Giỏ hàng, Đơn hàng & Thanh toán

#### 5.1. `Carts`
Lưu giỏ hàng cá nhân (quan hệ 1-1 với `Users`).

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `CartId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã giỏ hàng |
| `UserId` | `INT` | NO | UNIQUE, FK (`Users.UserId`) | - | Chủ giỏ hàng |
| `TotalAmount` | `DECIMAL(18,2)` | YES | - | `0` | Tổng giá trị tạm tính |
| `UpdatedAt` | `DATETIME` | YES | - | `GETDATE()` | Cập nhật gần nhất |

#### 5.2. `CartItems`
Lưu các sản phẩm/dịch vụ thiết kế nằm trong giỏ hàng.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `CartItemId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã mục giỏ hàng |
| `CartId` | `INT` | NO | FK (`Carts.CartId`) | - | Giỏ hàng chứa mục này |
| `ProductId` | `INT` | NO | - | - | ID sản phẩm (đa hình theo `ProductType`) |
| `ProductType` | `NVARCHAR(50)` | NO | - | - | Loại sản phẩm (`'Design'`, `'Service'` trong `schema.sql`) |
| `Quantity` | `INT` | YES | - | `1` | Số lượng |
| `Price` | `DECIMAL(18,2)` | NO | - | - | Đơn giá tại thời điểm thêm |

#### 5.3. `Orders`
Lưu đơn hàng mua gói thiết kế, dịch vụ hoặc đặt cọc sản phẩm.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `OrderId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã đơn hàng |
| `UserId` | `INT` | NO | FK (`Users.UserId`) | - | Người đặt hàng |
| `TotalAmount` | `DECIMAL(18,2)` | NO | - | - | Tổng tiền thanh toán |
| `ShippingAddress` | `NVARCHAR(500)` | YES | - | `NULL` | Địa chỉ giao hồ sơ/bàn giao |
| `PaymentMethod` | `NVARCHAR(100)` | YES | - | `'BankTransfer'` | Phương thức thanh toán |
| `OrderStatus` | `NVARCHAR(50)` | YES | - | `'PendingPayment'` | Trạng thái (`'PendingPayment'`, `'Paid'`, `'Cancelled'`, `'Completed'`) |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày đặt hàng |

#### 5.4. `OrderItems`
Lưu chi tiết từng hạng mục trong một đơn hàng.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `OrderItemId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã chi tiết đơn hàng |
| `OrderId` | `INT` | NO | FK (`Orders.OrderId`) | - | Đơn hàng cha |
| `ProductId` | `INT` | NO | - | - | ID sản phẩm (`Designs`, `Properties`, `Lands`...) |
| `ProductType` | `NVARCHAR(50)` | NO | - | - | Loại sản phẩm |
| `Quantity` | `INT` | NO | - | - | Số lượng |
| `UnitPrice` | `DECIMAL(18,2)` | NO | - | - | Đơn giá chốt |

#### 5.5. `OrderStatusHistory`
Ghi lại lịch sử thay đổi trạng thái của đơn hàng.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `HistoryId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã lịch sử |
| `OrderId` | `INT` | NO | FK (`Orders.OrderId`) | - | Đơn hàng liên quan |
| `Status` | `NVARCHAR(50)` | NO | - | - | Trạng thái mới |
| `Notes` | `NVARCHAR(MAX)` | YES | - | `NULL` | Ghi chú chuyển trạng thái |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời điểm thay đổi |

#### 5.6. `Payments`
Lưu thông tin giao dịch thanh toán gắn với đơn hàng (quan hệ 1-1 với `Orders`).

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `PaymentId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã thanh toán |
| `OrderId` | `INT` | NO | UNIQUE, FK (`Orders.OrderId`) | - | Đơn hàng được thanh toán |
| `Amount` | `DECIMAL(18,2)` | NO | - | - | Số tiền thanh toán |
| `TransactionId` | `NVARCHAR(255)` | YES | - | `NULL` | Mã giao dịch ngân hàng/cổng thanh toán |
| `PaymentStatus` | `NVARCHAR(50)` | YES | - | `'Success'` | Trạng thái (`'Success'`, `'Pending'`, `'Failed'`, `'Refunded'`) |
| `PaymentDate` | `DATETIME` | YES | - | `GETDATE()` | Thời điểm thanh toán |

#### 5.7. `Wallets`
Lưu số dư ví điện tử nội bộ của người dùng (quan hệ 1-1 với `Users`).

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `WalletId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã ví |
| `UserId` | `INT` | NO | UNIQUE, FK (`Users.UserId`) | - | Chủ ví |
| `Balance` | `DECIMAL(18,2)` | YES | - | `0` | Số dư hiện tại |
| `Currency` | `NVARCHAR(10)` | YES | - | `'VND'` | Đơn vị tiền tệ |
| `UpdatedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời gian cập nhật số dư |

#### 5.8. `Transactions`
Lưu lịch sử biến động số dư của ví `Wallets`.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `TransactionId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã giao dịch ví |
| `WalletId` | `INT` | NO | FK (`Wallets.WalletId`) | - | Ví phát sinh giao dịch |
| `Type` | `NVARCHAR(50)` | YES | - | - | Loại giao dịch (`'Deposit'`, `'Withdrawal'`, `'Payment'`, `'Refund'`) |
| `Amount` | `DECIMAL(18,2)` | NO | - | - | Số tiền |
| `Description` | `NVARCHAR(MAX)` | YES | - | `NULL` | Nội dung giao dịch |
| `Status` | `NVARCHAR(50)` | YES | - | `'Completed'` | Trạng thái |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời gian giao dịch |

---

### Module 6: AI & Đề xuất nhà ở

#### 6.1. `AILogs`
Ghi nhật ký hội thoại giữa người dùng và HomematchAI.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `LogId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã log AI |
| `UserId` | `INT` | YES | FK (`Users.UserId`) | `NULL` | Người dùng (`NULL` nếu khách vãng lai) |
| `Prompt` | `NVARCHAR(MAX)` | YES | - | `NULL` | Câu hỏi người dùng |
| `Response` | `NVARCHAR(MAX)` | YES | - | `NULL` | Phản hồi từ AI |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời điểm ghi nhận |

#### 6.2. `HouseProposals`
Lưu các phương án nhà ở có cấu trúc do AI Home Advisor tạo ra cho người dùng.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `ProposalId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã phương án |
| `UserId` | `INT` | YES | FK (`Users.UserId`) | `NULL` | Chủ sở hữu phương án |
| `SessionId` | `NVARCHAR(255)` | NO | - | - | Phiên làm việc AI Advisor |
| `Title` | `NVARCHAR(255)` | NO | - | - | Tiêu đề phương án |
| `Version` | `INT` | YES | - | `1` | Phiên bản phương án |
| `ParentProposalId` | `INT` | YES | - | `NULL` | ID phương án gốc khi chỉnh sửa |
| `Goal` | `NVARCHAR(100)` | YES | - | `'BUILD_HOUSE'` | Mục tiêu (`BUILD_HOUSE`, `BUY_HOUSE`, `RENOVATE`, `FIND_LAND`, `EXPLORE_DESIGN`) |
| `Status` | `NVARCHAR(50)` | YES | - | `'Draft'` | Trạng thái (`'Draft'`, `'Saved'`, `'Selected'`, `'Linked'`, `'Archived'`) |
| `UserRequirements` | `NVARCHAR(MAX)` | YES | - | `NULL` | Yêu cầu người dùng (JSON) |
| `SuggestedParams` | `NVARCHAR(MAX)` | YES | - | `NULL` | Thông số AI đề xuất (JSON) |
| `Rooms` | `NVARCHAR(MAX)` | YES | - | `NULL` | Danh sách bố trí phòng (JSON array) |
| `LandArea` | `DECIMAL(10,2)` | YES | - | `NULL` | Diện tích đất (m²) |
| `BuildArea` | `DECIMAL(10,2)` | YES | - | `NULL` | Diện tích xây dựng (m²) |
| `TotalFloorArea` | `DECIMAL(10,2)` | YES | - | `NULL` | Tổng diện tích sàn (m²) |
| `Floors` | `INT` | YES | - | `NULL` | Số tầng |
| `Bedrooms` | `INT` | YES | - | `NULL` | Số phòng ngủ |
| `Bathrooms` | `INT` | YES | - | `NULL` | Số phòng tắm |
| `UserBudget` | `DECIMAL(18,2)` | YES | - | `NULL` | Ngân sách người dùng (VNĐ) |
| `EstimatedCost` | `DECIMAL(18,2)` | YES | - | `NULL` | Chi phí ước tính của AI (VNĐ) |
| `BudgetBreakdown` | `NVARCHAR(MAX)` | YES | - | `NULL` | Chi tiết phân bổ ngân sách (JSON) |
| `ArchStyle` | `NVARCHAR(100)` | YES | - | `NULL` | Phong cách kiến trúc |
| `Location` | `NVARCHAR(255)` | YES | - | `NULL` | Vị trí/khu vực |
| `FamilySize` | `INT` | YES | - | `NULL` | Số thành viên gia đình |
| `Explanation` | `NVARCHAR(MAX)` | YES | - | `NULL` | Giải thích phương án từ AI |
| `Advantages` | `NVARCHAR(MAX)` | YES | - | `NULL` | Ưu điểm (JSON array) |
| `Limitations` | `NVARCHAR(MAX)` | YES | - | `NULL` | Hạn chế (JSON array) |
| `Assumptions` | `NVARCHAR(MAX)` | YES | - | `NULL` | Giả định tính toán (JSON array) |
| `Warnings` | `NVARCHAR(MAX)` | YES | - | `NULL` | Cảnh báo (JSON array) |
| `NextActions` | `NVARCHAR(MAX)` | YES | - | `NULL` | Đề xuất bước tiếp theo (JSON array) |
| `MatchedPropertyIds` | `NVARCHAR(MAX)` | YES | - | `NULL` | Danh sách ID BĐS phù hợp (JSON array) |
| `MatchedDesignIds` | `NVARCHAR(MAX)` | YES | - | `NULL` | Danh sách ID thiết kế phù hợp (JSON array) |
| `MatchScore` | `NVARCHAR(MAX)` | YES | - | `NULL` | Điểm tương thích (JSON) |
| `ProjectId` | `INT` | YES | - | `NULL` | ID dự án gắn kết (nếu có) |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày tạo |
| `UpdatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày cập nhật |

---

### Module 7: Tương tác, Nội dung & Hỗ trợ

#### 7.1. `Favorites`
Lưu danh sách bất động sản hoặc mẫu thiết kế được người dùng yêu thích.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `FavoriteId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã yêu thích |
| `UserId` | `INT` | NO | FK (`Users.UserId`) | - | Người dùng |
| `PropertyId` | `INT` | YES | FK (`Properties.PropertyId`) | `NULL` | BĐS yêu thích |
| `DesignId` | `INT` | YES | FK (`Designs.DesignId`) | `NULL` | Mẫu thiết kế yêu thích |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời điểm lưu |

#### 7.2. `Messages`
Lưu tin nhắn chat trực tiếp (1-1) giữa hai người dùng (kết hợp phát realtime qua Socket.io).

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `MessageId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã tin nhắn |
| `SenderId` | `INT` | NO | FK (`Users.UserId`) | - | Người gửi |
| `ReceiverId` | `INT` | NO | FK (`Users.UserId`) | - | Người nhận |
| `Content` | `NVARCHAR(MAX)` | NO | - | - | Nội dung tin nhắn |
| `IsRead` | `BIT` | YES | - | `0` | Đã đọc hay chưa |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời gian gửi |

#### 7.3. `Notifications`
Lưu thông báo hệ thống gửi tới người dùng (phát realtime qua Socket.io).

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `NotificationId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã thông báo |
| `UserId` | `INT` | NO | FK (`Users.UserId`) | - | Người nhận |
| `Title` | `NVARCHAR(255)` | NO | - | - | Tiêu đề thông báo |
| `Message` | `NVARCHAR(MAX)` | NO | - | - | Nội dung thông báo |
| `Type` | `NVARCHAR(50)` | YES | - | `'System'` | Phân loại thông báo |
| `IsRead` | `BIT` | YES | - | `0` | Trạng thái đã đọc |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời gian tạo |

#### 7.4. `SupportTickets`
Lưu yêu cầu hỗ trợ / khiếu nại gửi từ người dùng tới bộ phận quản trị.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `TicketId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã ticket |
| `UserId` | `INT` | NO | FK (`Users.UserId`) | - | Người gửi |
| `Subject` | `NVARCHAR(255)` | NO | - | - | Tiêu đề vấn đề |
| `Description` | `NVARCHAR(MAX)` | NO | - | - | Mô tả chi tiết |
| `Status` | `NVARCHAR(50)` | YES | - | `'Open'` | Trạng thái (`'Open'`, `'InProgress'`, `'Resolved'`, `'Closed'`) |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày tạo |
| `UpdatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày cập nhật |

#### 7.5. `Articles`
Lưu bài viết tin tức, cẩm nang bất động sản và kiến trúc.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `ArticleId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã bài viết |
| `AuthorId` | `INT` | NO | FK (`Users.UserId`) | - | Tác giả |
| `Title` | `NVARCHAR(255)` | NO | - | - | Tiêu đề bài viết |
| `Content` | `NVARCHAR(MAX)` | NO | - | - | Nội dung bài viết |
| `Category` | `NVARCHAR(100)` | YES | - | `NULL` | Chuyên mục |
| `Tags` | `NVARCHAR(255)` | YES | - | `NULL` | Thẻ phân loại |
| `ThumbnailUrl` | `NVARCHAR(500)` | YES | - | `NULL` | Ảnh đại diện |
| `ViewCount` | `INT` | YES | - | `0` | Lượt xem |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày đăng |

#### 7.6. `Reviews` *(tạo bởi `backend/setup_reviews.js`)*
Lưu đánh giá và xếp hạng sao cho Kiến trúc sư, Bất động sản hoặc Thiết kế.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `ReviewId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã đánh giá |
| `UserId` | `INT` | NO | FK (`Users.UserId`) | - | Người đánh giá |
| `TargetType` | `NVARCHAR(50)` | NO | - | - | Đối tượng đánh giá (`'Architect'`, `'Property'`, `'Design'`) |
| `TargetId` | `INT` | NO | - | - | ID đối tượng |
| `Rating` | `INT` | YES | - | - | Số sao (`1` đến `5`) |
| `Comment` | `NVARCHAR(MAX)` | YES | - | - | Nội dung nhận xét |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày đánh giá |

---

### Module 8: Hệ thống & Quản trị

#### 8.1. `UserSettings`
Lưu tùy chọn cá nhân của từng người dùng (quan hệ 1-1 với `Users`).

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `SettingId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã cài đặt |
| `UserId` | `INT` | NO | UNIQUE, FK (`Users.UserId`) | - | Người dùng |
| `EmailNotifications` | `BIT` | YES | - | `1` | Bật/tắt thông báo Email |
| `PushNotifications` | `BIT` | YES | - | `1` | Bật/tắt thông báo đẩy |
| `Theme` | `NVARCHAR(20)` | YES | - | `'light'` | Giao diện (`light` / `dark`) |
| `Language` | `NVARCHAR(20)` | YES | - | `'vi'` | Ngôn ngữ |
| `UpdatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày cập nhật |

#### 8.2. `SystemSettings` *(tạo bởi `backend/setup_settings.js`)*
Lưu cấu hình chung toàn hệ thống dạng key-value.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `SettingKey` | `NVARCHAR(100)` | NO | PK | - | Tên khóa cấu hình (vd: `SystemName`, `MaintenanceMode`) |
| `SettingValue` | `NVARCHAR(MAX)` | YES | - | `NULL` | Giá trị cấu hình |
| `UpdatedAt` | `DATETIME` | YES | - | `GETDATE()` | Ngày cập nhật |

#### 8.3. `AuditLogs` *(tạo bởi `backend/setup_audit_logs.js`)*
Lưu nhật ký thao tác của quản trị viên trên hệ thống.

| Tên cột | Kiểu dữ liệu | Null? | Khóa | Mặc định | Ý nghĩa |
|---|---|---|---|---|---|
| `LogId` | `INT` | NO | PK (`IDENTITY(1,1)`) | - | Mã nhật ký |
| `AdminId` | `INT` | YES | - | `NULL` | ID quản trị viên thực hiện |
| `AdminName` | `NVARCHAR(255)` | YES | - | `NULL` | Tên quản trị viên |
| `Action` | `NVARCHAR(255)` | YES | - | `NULL` | Hành động (`LOGIN`, `UPDATE_STATUS`, `DELETE_USER`...) |
| `Target` | `NVARCHAR(255)` | YES | - | `NULL` | Đối tượng bị tác động |
| `Details` | `NVARCHAR(MAX)` | YES | - | `NULL` | Chi tiết thay đổi |
| `IpAddress` | `NVARCHAR(50)` | YES | - | `NULL` | Địa chỉ IP |
| `CreatedAt` | `DATETIME` | YES | - | `GETDATE()` | Thời điểm ghi nhận |

---

## 3. Quan hệ Khóa ngoại (Foreign Keys)

| Bảng con | Cột FK | Bảng cha | Cột tham chiếu | Quan hệ |
|---|---|---|---|---|
| `WebAuthnCredentials` | `UserId` | `Users` | `UserId` | 1-n |
| `Properties` | `SellerId` | `Users` | `UserId` | 1-n |
| `Properties` | `AreaId` | `Areas` | `AreaId` | 1-n |
| `PropertyImages` | `PropertyId` | `Properties` | `PropertyId` | 1-n |
| `Lands` | `SellerId` | `Users` | `UserId` | 1-n |
| `Lands` | `AreaId` | `Areas` | `AreaId` | 1-n |
| `LandImages` *(suy luận)* | `LandId` | `Lands` | `LandId` | 1-n |
| `Designs` | `ArchitectId` | `Users` | `UserId` | 1-n |
| `DesignImages` | `DesignId` | `Designs` | `DesignId` | 1-n |
| `ArchitectProfiles` *(suy luận)* | `UserId` | `Users` | `UserId` | 1-1 |
| `ArchitectFollows` | `UserId` | `Users` | `UserId` | n-n (qua bảng trung gian) |
| `ArchitectFollows` | `ArchitectId` | `Users` | `UserId` | n-n (qua bảng trung gian) |
| `ConsultationRequests` | `UserId` | `Users` | `UserId` | 1-n |
| `ConsultationRequests` | `PropertyId` | `Properties` | `PropertyId` | 1-n (nullable) |
| `ConsultationRequests` | `DesignId` | `Designs` | `DesignId` | 1-n (nullable) |
| `Projects` | `UserId` | `Users` | `UserId` | 1-n |
| `Tasks` | `ProjectId` | `Projects` | `ProjectId` | 1-n |
| `ProjectMembers` | `ProjectId` | `Projects` | `ProjectId` | n-n (qua bảng trung gian) |
| `ProjectMembers` | `UserId` | `Users` | `UserId` | n-n (qua bảng trung gian) |
| `Homes` | `UserId` | `Users` | `UserId` | 1-n |
| `MyJourney` | `UserId` | `Users` | `UserId` | 1-n |
| `Carts` | `UserId` | `Users` | `UserId` | 1-1 (`UNIQUE`) |
| `CartItems` | `CartId` | `Carts` | `CartId` | 1-n |
| `Orders` | `UserId` | `Users` | `UserId` | 1-n |
| `OrderItems` | `OrderId` | `Orders` | `OrderId` | 1-n |
| `OrderStatusHistory` | `OrderId` | `Orders` | `OrderId` | 1-n |
| `Payments` | `OrderId` | `Orders` | `OrderId` | 1-1 (`UNIQUE`) |
| `Wallets` | `UserId` | `Users` | `UserId` | 1-1 (`UNIQUE`) |
| `Transactions` | `WalletId` | `Wallets` | `WalletId` | 1-n |
| `Favorites` | `UserId` | `Users` | `UserId` | 1-n |
| `Favorites` | `PropertyId` | `Properties` | `PropertyId` | 1-n (nullable) |
| `Favorites` | `DesignId` | `Designs` | `DesignId` | 1-n (nullable) |
| `Messages` | `SenderId` | `Users` | `UserId` | 1-n |
| `Messages` | `ReceiverId` | `Users` | `UserId` | 1-n |
| `Notifications` | `UserId` | `Users` | `UserId` | 1-n |
| `SupportTickets` | `UserId` | `Users` | `UserId` | 1-n |
| `Articles` | `AuthorId` | `Users` | `UserId` | 1-n |
| `Reviews` | `UserId` | `Users` | `UserId` | 1-n |
| `AILogs` | `UserId` | `Users` | `UserId` | 1-n (nullable) |
| `HouseProposals` | `UserId` | `Users` | `UserId` | 1-n (nullable) |
| `UserSettings` | `UserId` | `Users` | `UserId` | 1-1 (`UNIQUE`) |

---

## 4. Index, Constraint, View, Stored Procedure & Trigger

### 4.1. Indexes (ngoài Primary Key)
- `Users`:
  - `UQ_Users_GoogleId`: Unique nonclustered index trên `GoogleId` (`WHERE GoogleId IS NOT NULL`)
  - `UQ_Users_FacebookId`: Unique nonclustered index trên `FacebookId` (`WHERE FacebookId IS NOT NULL`)
- `WebAuthnCredentials`:
  - `IX_WebAuthnCredentials_CredentialID`: Nonclustered index trên `CredentialID`
- `Properties`:
  - `IX_Properties_AreaId`: Index trên `AreaId`
- `Lands`:
  - `IX_Lands_AreaId`: Index trên `AreaId`
- `ArchitectFollows`:
  - `IX_ArchitectFollows_UserId`: Index trên `(UserId, CreatedAt DESC)`
- `HouseProposals`:
  - `IX_HouseProposals_UserId` (hoặc `IX_HP_UserId` trong `run_migration.js`): Index trên `UserId`
  - `IX_HouseProposals_SessionId` (hoặc `IX_HP_SessionId` trong `run_migration.js`): Index trên `SessionId`
  - `IX_HouseProposals_Status`: Index trên `Status`

### 4.2. Constraints tiêu biểu
- **CHECK constraints:**
  - `Users.Role IN ('User', 'Admin', 'Architect', 'Seller')`
  - `Users.Status IN ('Active', 'Locked')` (trong `migration_users.sql`)
  - `Properties.Status IN ('Available', 'Sold', 'Pending')`
  - `ConsultationRequests.Status IN ('Pending', 'Approved', 'Rejected', 'Completed')`
  - `CartItems.ProductType IN ('Design', 'Service')`
  - `Orders.OrderStatus IN ('PendingPayment', 'Paid', 'Cancelled', 'Completed')`
  - `Projects.Status IN ('Planning', 'InProgress', 'Completed', 'OnHold')`
  - `Tasks.Status IN ('Todo', 'InProgress', 'Review', 'Done')`
  - `ProjectMembers.Role IN ('Owner', 'Editor', 'Viewer')`
  - `SupportTickets.Status IN ('Open', 'InProgress', 'Resolved', 'Closed')`
  - `MyJourney.Status IN ('Pending', 'Completed', 'Skipped')`
  - `Transactions.Type IN ('Deposit', 'Withdrawal', 'Payment', 'Refund')`
  - `HouseProposals.Status IN ('Draft', 'Saved', 'Selected', 'Linked', 'Archived')`
  - `Reviews.Rating >= 1 AND Rating <= 5`
  - `CK_ArchitectFollows_DifferentUsers`: `UserId <> ArchitectId`
- **UNIQUE constraints:** `Users.Email`, `Areas.Slug`, `Carts.UserId`, `Orders`↔`Payments.OrderId`, `Wallets.UserId`, `UserSettings.UserId`, `UQ_ArchitectFollows_User_Architect (UserId, ArchitectId)`.

### 4.3. View, Stored Procedure, Trigger
- **Không có** View, Stored Procedure hay Trigger nào được định nghĩa trong các file `.sql` hoặc script khởi tạo của dự án. Toàn bộ logic truy vấn được thực thi thông qua parameterized queries trong các file `*.service.js` của backend.

---

## 5. Sơ đồ ERD (Entity Relationship Diagram)

### 5.1. Sơ đồ ERD tổng quát

```mermaid
erDiagram
    Users ||--o{ WebAuthnCredentials : has
    Users ||--o| UserSettings : configures
    Users ||--o| Wallets : owns
    Wallets ||--o{ Transactions : records
    Users ||--o| Carts : owns
    Carts ||--o{ CartItems : contains
    Users ||--o{ Orders : places
    Orders ||--o{ OrderItems : includes
    Orders ||--o{ OrderStatusHistory : tracks
    Orders ||--o| Payments : paid_by

    Users ||--o{ Properties : sells
    Areas ||--o{ Properties : locates
    Properties ||--o{ PropertyImages : has
    Users ||--o{ Lands : sells
    Areas ||--o{ Lands : locates
    Lands ||--o{ LandImages : has

    Users ||--o{ Designs : creates
    Designs ||--o{ DesignImages : has
    Users ||--o| ArchitectProfiles : profile
    Users ||--o{ ArchitectFollows : follows

    Users ||--o{ ConsultationRequests : submits
    Properties ||--o{ ConsultationRequests : about
    Designs ||--o{ ConsultationRequests : about

    Users ||--o{ Projects : owns
    Projects ||--o{ Tasks : has
    Projects ||--o{ ProjectMembers : includes
    Users ||--o{ Homes : owns
    Users ||--o{ MyJourney : tracks

    Users ||--o{ AILogs : logs
    Users ||--o{ HouseProposals : generates
    Users ||--o{ Favorites : saves
    Users ||--o{ Messages : sends_receives
    Users ||--o{ Notifications : receives
    Users ||--o{ SupportTickets : opens
    Users ||--o{ Articles : writes
    Users ||--o{ Reviews : writes
```

### 5.2. Sơ đồ chi tiết theo nhóm module chính

#### Nhóm Bất động sản, Thiết kế & Virtual Tour 360

```mermaid
erDiagram
    Areas ||--o{ Properties : "AreaId"
    Areas ||--o{ Lands : "AreaId"
    Properties ||--o{ PropertyImages : "PropertyId"
    Lands ||--o{ LandImages : "LandId"
    Designs ||--o{ DesignImages : "DesignId"
    VirtualTours ||--o{ VirtualTourScenes : "TourId (logic)"
    VirtualTourScenes ||--o{ VirtualTourHotspots : "SceneId (logic)"
    Properties ||--o{ VirtualTours : "PropertyId (logic)"
    Designs ||--o{ VirtualTours : "DesignId (logic)"
```

#### Nhóm Thương mại điện tử & Thanh toán

```mermaid
erDiagram
    Users ||--o| Carts : "UserId"
    Carts ||--o{ CartItems : "CartId"
    Users ||--o{ Orders : "UserId"
    Orders ||--o{ OrderItems : "OrderId"
    Orders ||--o{ OrderStatusHistory : "OrderId"
    Orders ||--o| Payments : "OrderId"
    Users ||--o| Wallets : "UserId"
    Wallets ||--o{ Transactions : "WalletId"
```

---

## 6. Thống kê & Các điểm chưa xác định

### Thống kê tổng quan
- **Tổng số bảng:** **39 bảng** (37 bảng có `CREATE TABLE` trong `.sql`/script JS; 2 bảng `ArchitectProfiles`, `LandImages` được tham chiếu trong code `*.service.js`).
- **Tổng số cột đã xác định rõ từ `.sql`/script:** ~**260 cột** (cộng thêm các cột bổ sung của `Properties`, `Lands`, `Designs`, `PropertyImages`, `LandImages`, `ArchitectProfiles` được dùng trong service JS nâng tổng số cột lên khoảng **310+ cột**).

### Danh sách chỗ chưa xác định
1. **Thiếu file `CREATE TABLE` cho `ArchitectProfiles` và `LandImages`:** Hai bảng này được truy vấn trực tiếp trong `architects.service.js`, `lands.service.js`, `cart.service.js`, `orders.service.js` nhưng không có script tạo bảng trong `backend/database/`. Kiểu dữ liệu và ràng buộc khóa của hai bảng này trong tài liệu được suy ra từ các tham số `sql.*` trong code.
2. **Các cột mở rộng trên `Properties`, `Lands`, `Designs`, `PropertyImages`:** Nhiều cột (như `District`, `Ward`, `LegalStatus`, `Image`, `FloorPlans`, `Amenities`, `Has360`, `VirtualTourUrl`...) được code backend đọc/ghi nhưng không có lệnh `ALTER TABLE` tương ứng trong thư mục `backend/database/`. Có khả năng các cột này được thêm trực tiếp trên SQL Server Studio trong quá trình phát triển *(chưa xác định chính xác kiểu/độ dài của từng cột)*.
3. **Liên kết logic không khai báo Foreign Key cứng:**
   - `VirtualTours.PropertyId`, `VirtualTours.DesignId`, `VirtualTourScenes.TourId`, `VirtualTourHotspots.SceneId` không khai báo `FOREIGN KEY` trong `migration_virtual_tours.sql`.
   - `HouseProposals.ProjectId` không khai báo `FOREIGN KEY` tới `Projects.ProjectId`.
   - `OrderItems.ProductId` và `CartItems.ProductId` liên kết đa hình (tùy theo `ProductType` là `Design`, `Property`, `Land` hay `Service`).
4. **Dữ liệu `Reviews`:** `Reviews.TargetId` liên kết đa hình theo `TargetType` (`Architect`, `Property`, `Design`).
