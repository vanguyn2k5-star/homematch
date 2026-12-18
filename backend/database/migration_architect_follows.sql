IF OBJECT_ID(N'dbo.ArchitectFollows', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.ArchitectFollows (
        FollowId INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        UserId INT NOT NULL,
        ArchitectId INT NOT NULL,
        CreatedAt DATETIME2 NOT NULL CONSTRAINT DF_ArchitectFollows_CreatedAt DEFAULT SYSUTCDATETIME(),
        CONSTRAINT FK_ArchitectFollows_User FOREIGN KEY (UserId) REFERENCES dbo.Users(UserId),
        CONSTRAINT FK_ArchitectFollows_Architect FOREIGN KEY (ArchitectId) REFERENCES dbo.Users(UserId),
        CONSTRAINT UQ_ArchitectFollows_User_Architect UNIQUE (UserId, ArchitectId),
        CONSTRAINT CK_ArchitectFollows_DifferentUsers CHECK (UserId <> ArchitectId)
    );
END;
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_ArchitectFollows_UserId' AND object_id = OBJECT_ID(N'dbo.ArchitectFollows'))
BEGIN
    CREATE INDEX IX_ArchitectFollows_UserId ON dbo.ArchitectFollows(UserId, CreatedAt DESC);
END;
GO