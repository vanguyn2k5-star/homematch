-- =========================================
-- MIGRATION: THÊM CÁC BẢNG DỮ LIỆU CÒN THIẾU
-- =========================================
USE HomeMatch;
GO

-- 1. QUẢN LÝ DỰ ÁN & MY HOME (PROJECTS & HOMES)
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Projects')
BEGIN
    CREATE TABLE Projects (
        ProjectId INT IDENTITY(1,1) PRIMARY KEY,
        UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
        Title NVARCHAR(255) NOT NULL,
        Description NVARCHAR(MAX),
        Status NVARCHAR(50) DEFAULT 'Planning' CHECK (Status IN ('Planning', 'InProgress', 'Completed', 'OnHold')),
        Budget DECIMAL(18,2) DEFAULT 0,
        StartDate DATETIME,
        EndDate DATETIME,
        CreatedAt DATETIME DEFAULT GETDATE(),
        UpdatedAt DATETIME DEFAULT GETDATE()
    );
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Tasks')
BEGIN
    CREATE TABLE Tasks (
        TaskId INT IDENTITY(1,1) PRIMARY KEY,
        ProjectId INT NOT NULL FOREIGN KEY REFERENCES Projects(ProjectId),
        Title NVARCHAR(255) NOT NULL,
        Description NVARCHAR(MAX),
        Status NVARCHAR(50) DEFAULT 'Todo' CHECK (Status IN ('Todo', 'InProgress', 'Review', 'Done')),
        DueDate DATETIME,
        CreatedAt DATETIME DEFAULT GETDATE()
    );
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'ProjectMembers')
BEGIN
    CREATE TABLE ProjectMembers (
        MemberId INT IDENTITY(1,1) PRIMARY KEY,
        ProjectId INT NOT NULL FOREIGN KEY REFERENCES Projects(ProjectId),
        UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
        Role NVARCHAR(50) DEFAULT 'Viewer' CHECK (Role IN ('Owner', 'Editor', 'Viewer')),
        JoinedAt DATETIME DEFAULT GETDATE()
    );
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Homes')
BEGIN
    CREATE TABLE Homes (
        HomeId INT IDENTITY(1,1) PRIMARY KEY,
        UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
        Name NVARCHAR(255) NOT NULL,
        Address NVARCHAR(500),
        PropertyType NVARCHAR(50),
        PurchaseDate DATETIME,
        PurchasePrice DECIMAL(18,2),
        CreatedAt DATETIME DEFAULT GETDATE()
    );
END
GO

-- 2. TƯƠNG TÁC: THÔNG BÁO, TICKETS, BÀI VIẾT, HÀNH TRÌNH
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Notifications')
BEGIN
    CREATE TABLE Notifications (
        NotificationId INT IDENTITY(1,1) PRIMARY KEY,
        UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
        Title NVARCHAR(255) NOT NULL,
        Message NVARCHAR(MAX) NOT NULL,
        Type NVARCHAR(50) DEFAULT 'System',
        IsRead BIT DEFAULT 0,
        CreatedAt DATETIME DEFAULT GETDATE()
    );
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'SupportTickets')
BEGIN
    CREATE TABLE SupportTickets (
        TicketId INT IDENTITY(1,1) PRIMARY KEY,
        UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
        Subject NVARCHAR(255) NOT NULL,
        Description NVARCHAR(MAX) NOT NULL,
        Status NVARCHAR(50) DEFAULT 'Open' CHECK (Status IN ('Open', 'InProgress', 'Resolved', 'Closed')),
        CreatedAt DATETIME DEFAULT GETDATE(),
        UpdatedAt DATETIME DEFAULT GETDATE()
    );
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Articles')
BEGIN
    CREATE TABLE Articles (
        ArticleId INT IDENTITY(1,1) PRIMARY KEY,
        AuthorId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
        Title NVARCHAR(255) NOT NULL,
        Content NVARCHAR(MAX) NOT NULL,
        Category NVARCHAR(100),
        Tags NVARCHAR(255),
        ThumbnailUrl NVARCHAR(500),
        ViewCount INT DEFAULT 0,
        CreatedAt DATETIME DEFAULT GETDATE()
    );
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'MyJourney')
BEGIN
    CREATE TABLE MyJourney (
        JourneyId INT IDENTITY(1,1) PRIMARY KEY,
        UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
        MilestoneName NVARCHAR(255) NOT NULL,
        Description NVARCHAR(MAX),
        Status NVARCHAR(50) DEFAULT 'Pending' CHECK (Status IN ('Pending', 'Completed', 'Skipped')),
        CompletedAt DATETIME,
        CreatedAt DATETIME DEFAULT GETDATE()
    );
END
GO

-- 3. TÀI CHÍNH: VÍ VÀ GIAO DỊCH
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Wallets')
BEGIN
    CREATE TABLE Wallets (
        WalletId INT IDENTITY(1,1) PRIMARY KEY,
        UserId INT NOT NULL UNIQUE FOREIGN KEY REFERENCES Users(UserId),
        Balance DECIMAL(18,2) DEFAULT 0,
        Currency NVARCHAR(10) DEFAULT 'VND',
        UpdatedAt DATETIME DEFAULT GETDATE()
    );
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
BEGIN
    CREATE TABLE Transactions (
        TransactionId INT IDENTITY(1,1) PRIMARY KEY,
        WalletId INT NOT NULL FOREIGN KEY REFERENCES Wallets(WalletId),
        Type NVARCHAR(50) CHECK (Type IN ('Deposit', 'Withdrawal', 'Payment', 'Refund')),
        Amount DECIMAL(18,2) NOT NULL,
        Description NVARCHAR(MAX),
        Status NVARCHAR(50) DEFAULT 'Completed',
        CreatedAt DATETIME DEFAULT GETDATE()
    );
END
GO

-- 4. CÀI ĐẶT NGƯỜI DÙNG
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'UserSettings')
BEGIN
    CREATE TABLE UserSettings (
        SettingId INT IDENTITY(1,1) PRIMARY KEY,
        UserId INT NOT NULL UNIQUE FOREIGN KEY REFERENCES Users(UserId),
        EmailNotifications BIT DEFAULT 1,
        PushNotifications BIT DEFAULT 1,
        Theme NVARCHAR(20) DEFAULT 'light',
        Language NVARCHAR(20) DEFAULT 'vi',
        UpdatedAt DATETIME DEFAULT GETDATE()
    );
END
GO
