-- =====================================================
-- HomeMatch OAuth Provider Migration
-- Thêm hỗ trợ đăng nhập Google/Facebook OAuth
-- =====================================================

-- 1. Thêm cột Provider (google, facebook, email)
IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'Provider')
BEGIN
    ALTER TABLE Users ADD Provider NVARCHAR(50) DEFAULT 'email';
    PRINT 'Added column: Provider';
END
GO

-- 2. Thêm cột GoogleId (Google Subject ID - sub claim)
IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'GoogleId')
BEGIN
    ALTER TABLE Users ADD GoogleId NVARCHAR(255) NULL;
    PRINT 'Added column: GoogleId';
END
GO

-- 3. Thêm cột FacebookId (Facebook User ID)
IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'FacebookId')
BEGIN
    ALTER TABLE Users ADD FacebookId NVARCHAR(255) NULL;
    PRINT 'Added column: FacebookId';
END
GO

-- 4. Thêm cột EmailVerified
IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'EmailVerified')
BEGIN
    ALTER TABLE Users ADD EmailVerified BIT DEFAULT 0;
    PRINT 'Added column: EmailVerified';
END
GO

-- 5. Thêm cột LastLoginAt
IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'LastLoginAt')
BEGIN
    ALTER TABLE Users ADD LastLoginAt DATETIME NULL;
    PRINT 'Added column: LastLoginAt';
END
GO

-- 6. Unique constraint trên GoogleId (không trùng provider identity)
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID('Users') AND name = 'UQ_Users_GoogleId')
BEGIN
    CREATE UNIQUE NONCLUSTERED INDEX UQ_Users_GoogleId ON Users(GoogleId) WHERE GoogleId IS NOT NULL;
    PRINT 'Added unique index: UQ_Users_GoogleId';
END
GO

-- 7. Unique constraint trên FacebookId
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID('Users') AND name = 'UQ_Users_FacebookId')
BEGIN
    CREATE UNIQUE NONCLUSTERED INDEX UQ_Users_FacebookId ON Users(FacebookId) WHERE FacebookId IS NOT NULL;
    PRINT 'Added unique index: UQ_Users_FacebookId';
END
GO

-- 8. Cho phép PasswordHash nullable cho social login users
-- (Social login users không có password)
IF EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'PasswordHash' AND is_nullable = 0)
BEGIN
    ALTER TABLE Users ALTER COLUMN PasswordHash NVARCHAR(255) NULL;
    PRINT 'Made PasswordHash nullable for social login users';
END
GO

-- 9. Cập nhật users hiện tại: set Provider = 'email' nếu chưa có
UPDATE Users SET Provider = 'email' WHERE Provider IS NULL;
PRINT 'Updated existing users with Provider = email';
GO

-- 10. Cập nhật users có marker password thành provider phù hợp
UPDATE Users SET Provider = 'google' WHERE PasswordHash = 'SOCIAL_GOOGLE_LOGIN' AND GoogleId IS NULL;
UPDATE Users SET Provider = 'facebook' WHERE PasswordHash = 'SOCIAL_FACEBOOK_LOGIN' AND FacebookId IS NULL;
PRINT 'Updated social login marker users';
GO

PRINT '=== Migration completed successfully ===';
GO
