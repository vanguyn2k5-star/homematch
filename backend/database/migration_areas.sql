IF OBJECT_ID(N'dbo.Areas', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Areas (
        AreaId INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        Slug NVARCHAR(255) NOT NULL UNIQUE,
        Name NVARCHAR(255) NOT NULL,
        City NVARCHAR(255) NULL,
        Description NVARCHAR(MAX) NULL,
        Latitude DECIMAL(9,6) NULL,
        Longitude DECIMAL(9,6) NULL,
        Population INT NULL,
        AreaKm2 DECIMAL(12,3) NULL,
        CreatedAt DATETIME2 NOT NULL CONSTRAINT DF_Areas_CreatedAt DEFAULT SYSUTCDATETIME(),
        UpdatedAt DATETIME2 NOT NULL CONSTRAINT DF_Areas_UpdatedAt DEFAULT SYSUTCDATETIME()
    );
END;
GO

IF COL_LENGTH(N'dbo.Properties', N'AreaId') IS NULL
    ALTER TABLE dbo.Properties ADD AreaId INT NULL;
GO
IF COL_LENGTH(N'dbo.Lands', N'AreaId') IS NULL
    ALTER TABLE dbo.Lands ADD AreaId INT NULL;
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = N'FK_Properties_Areas')
    ALTER TABLE dbo.Properties ADD CONSTRAINT FK_Properties_Areas FOREIGN KEY (AreaId) REFERENCES dbo.Areas(AreaId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = N'FK_Lands_Areas')
    ALTER TABLE dbo.Lands ADD CONSTRAINT FK_Lands_Areas FOREIGN KEY (AreaId) REFERENCES dbo.Areas(AreaId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_Properties_AreaId' AND object_id = OBJECT_ID(N'dbo.Properties'))
    CREATE INDEX IX_Properties_AreaId ON dbo.Properties(AreaId);
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_Lands_AreaId' AND object_id = OBJECT_ID(N'dbo.Lands'))
    CREATE INDEX IX_Lands_AreaId ON dbo.Lands(AreaId);
GO