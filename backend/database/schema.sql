-- HomeMatch Database Schema Master
CREATE DATABASE HomeMatch;
GO
USE HomeMatch;
GO

-- =========================================
-- 1. TÀI KHOẢN VÀ BẢO MẬT
-- =========================================
CREATE TABLE Users (
    UserId INT IDENTITY(1,1) PRIMARY KEY,
    Email NVARCHAR(255) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(255) NOT NULL,
    FullName NVARCHAR(255) NOT NULL,
    Phone NVARCHAR(20),
    Role NVARCHAR(50) DEFAULT 'User' CHECK (Role IN ('User', 'Admin', 'Architect', 'Seller')),
    AvatarUrl NVARCHAR(500),
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
);

-- =========================================
-- 2. BẤT ĐỘNG SẢN VÀ ĐẤT ĐAI
-- =========================================
CREATE TABLE Properties (
    PropertyId INT IDENTITY(1,1) PRIMARY KEY,
    SellerId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
    Title NVARCHAR(255) NOT NULL,
    Description NVARCHAR(MAX),
    Price DECIMAL(18,2) NOT NULL,
    Area DECIMAL(10,2) NOT NULL,
    Bedrooms INT,
    Bathrooms INT,
    Address NVARCHAR(500),
    City NVARCHAR(100),
    Status NVARCHAR(50) DEFAULT 'Available' CHECK (Status IN ('Available', 'Sold', 'Pending')),
    PropertyType NVARCHAR(50) DEFAULT 'House',
    CreatedAt DATETIME DEFAULT GETDATE()
);

CREATE TABLE PropertyImages (
    ImageId INT IDENTITY(1,1) PRIMARY KEY,
    PropertyId INT NOT NULL FOREIGN KEY REFERENCES Properties(PropertyId),
    ImageUrl NVARCHAR(500) NOT NULL,
    IsPrimary BIT DEFAULT 0
);

CREATE TABLE Lands (
    LandId INT IDENTITY(1,1) PRIMARY KEY,
    SellerId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
    Title NVARCHAR(255) NOT NULL,
    Price DECIMAL(18,2) NOT NULL,
    Area DECIMAL(10,2) NOT NULL,
    City NVARCHAR(100),
    Status NVARCHAR(50) DEFAULT 'Available',
    ApprovalStatus NVARCHAR(50) NOT NULL DEFAULT 'Pending'
);

-- =========================================
-- 3. THIẾT KẾ VÀ KIẾN TRÚC SƯ
-- =========================================
CREATE TABLE Designs (
    DesignId INT IDENTITY(1,1) PRIMARY KEY,
    ArchitectId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
    Title NVARCHAR(255) NOT NULL,
    Style NVARCHAR(100),
    EstimatedCost DECIMAL(18,2),
    CreatedAt DATETIME DEFAULT GETDATE()
);

CREATE TABLE DesignImages (
    ImageId INT IDENTITY(1,1) PRIMARY KEY,
    DesignId INT NOT NULL FOREIGN KEY REFERENCES Designs(DesignId),
    ImageUrl NVARCHAR(500) NOT NULL
);

-- =========================================
-- 4. TƯ VẤN & LỊCH HẸN (CONSULTATIONS)
-- =========================================
CREATE TABLE ConsultationRequests (
    RequestId INT IDENTITY(1,1) PRIMARY KEY,
    UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
    PropertyId INT NULL FOREIGN KEY REFERENCES Properties(PropertyId),
    DesignId INT NULL FOREIGN KEY REFERENCES Designs(DesignId),
    Notes NVARCHAR(MAX),
    Status NVARCHAR(50) DEFAULT 'Pending' CHECK (Status IN ('Pending', 'Approved', 'Rejected', 'Completed')),
    CreatedAt DATETIME DEFAULT GETDATE()
);

-- =========================================
-- 5. GIỎ HÀNG VÀ ĐƠN HÀNG (COMMERCE)
-- =========================================
CREATE TABLE Carts (
    CartId INT IDENTITY(1,1) PRIMARY KEY,
    UserId INT NOT NULL UNIQUE FOREIGN KEY REFERENCES Users(UserId),
    TotalAmount DECIMAL(18,2) DEFAULT 0,
    UpdatedAt DATETIME DEFAULT GETDATE()
);

CREATE TABLE CartItems (
    CartItemId INT IDENTITY(1,1) PRIMARY KEY,
    CartId INT NOT NULL FOREIGN KEY REFERENCES Carts(CartId),
    ProductId INT NOT NULL,
    ProductType NVARCHAR(50) NOT NULL CHECK (ProductType IN ('Design', 'Service')),
    Quantity INT DEFAULT 1,
    Price DECIMAL(18,2) NOT NULL
);

CREATE TABLE Orders (
    OrderId INT IDENTITY(1,1) PRIMARY KEY,
    UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
    TotalAmount DECIMAL(18,2) NOT NULL,
    ShippingAddress NVARCHAR(500),
    PaymentMethod NVARCHAR(100) DEFAULT 'BankTransfer',
    OrderStatus NVARCHAR(50) DEFAULT 'PendingPayment' CHECK (OrderStatus IN ('PendingPayment', 'Paid', 'Cancelled', 'Completed')),
    CreatedAt DATETIME DEFAULT GETDATE()
);

CREATE TABLE OrderItems (
    OrderItemId INT IDENTITY(1,1) PRIMARY KEY,
    OrderId INT NOT NULL FOREIGN KEY REFERENCES Orders(OrderId),
    ProductId INT NOT NULL,
    ProductType NVARCHAR(50) NOT NULL,
    Quantity INT NOT NULL,
    UnitPrice DECIMAL(18,2) NOT NULL
);

CREATE TABLE Payments (
    PaymentId INT IDENTITY(1,1) PRIMARY KEY,
    OrderId INT NOT NULL UNIQUE FOREIGN KEY REFERENCES Orders(OrderId),
    Amount DECIMAL(18,2) NOT NULL,
    TransactionId NVARCHAR(255),
    PaymentStatus NVARCHAR(50) DEFAULT 'Success',
    PaymentDate DATETIME DEFAULT GETDATE()
);

-- =========================================
-- 6. TƯƠNG TÁC NGƯỜI DÙNG & AI
-- =========================================
CREATE TABLE Favorites (
    FavoriteId INT IDENTITY(1,1) PRIMARY KEY,
    UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
    PropertyId INT NULL FOREIGN KEY REFERENCES Properties(PropertyId),
    DesignId INT NULL FOREIGN KEY REFERENCES Designs(DesignId),
    CreatedAt DATETIME DEFAULT GETDATE()
);

CREATE TABLE Messages (
    MessageId INT IDENTITY(1,1) PRIMARY KEY,
    SenderId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
    ReceiverId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
    Content NVARCHAR(MAX) NOT NULL,
    IsRead BIT DEFAULT 0,
    CreatedAt DATETIME DEFAULT GETDATE()
);

CREATE TABLE AILogs (
    LogId INT IDENTITY(1,1) PRIMARY KEY,
    UserId INT NULL FOREIGN KEY REFERENCES Users(UserId),
    Prompt NVARCHAR(MAX),
    Response NVARCHAR(MAX),
    CreatedAt DATETIME DEFAULT GETDATE()
);
