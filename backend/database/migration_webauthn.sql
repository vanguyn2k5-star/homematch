USE HomeMatch;
GO

-- Thêm cột CurrentChallenge vào bảng Users để lưu challenge tạo từ server
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'CurrentChallenge')
BEGIN
    ALTER TABLE Users
    ADD CurrentChallenge NVARCHAR(500) NULL;
END
GO

-- Tạo bảng WebAuthnCredentials lưu trữ thông tin Passkey
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'WebAuthnCredentials')
BEGIN
    CREATE TABLE WebAuthnCredentials (
        Id INT IDENTITY(1,1) PRIMARY KEY,
        CredentialID NVARCHAR(500) NOT NULL, -- Đổi thành 500 để có thể tạo index hoặc query nhanh
        UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
        PublicKey NVARCHAR(MAX) NOT NULL,
        Counter INT DEFAULT 0,
        DeviceType NVARCHAR(100) DEFAULT 'single-device',
        DeviceName NVARCHAR(255) NULL,
        Transports NVARCHAR(255) NULL,
        CreatedAt DATETIME DEFAULT GETDATE(),
        LastUsedAt DATETIME DEFAULT GETDATE()
    );

    -- Tạo index trên CredentialID để tìm kiếm khi login nhanh hơn
    CREATE NONCLUSTERED INDEX IX_WebAuthnCredentials_CredentialID 
    ON WebAuthnCredentials (CredentialID);
END
GO
