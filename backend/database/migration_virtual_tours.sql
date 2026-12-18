-- =============================================
-- Migration: Virtual Tours & 360 System
-- HomeMatch Real 360 Interactive Virtual Tour
-- =============================================
USE HomeMatch;
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'VirtualTours')
BEGIN
    CREATE TABLE VirtualTours (
        TourId INT IDENTITY(1,1) PRIMARY KEY,
        PropertyId INT NULL,
        DesignId INT NULL,
        Title NVARCHAR(255) NOT NULL,
        Provider NVARCHAR(50) DEFAULT 'real-360',
        StartingSceneId NVARCHAR(100) NOT NULL,
        TotalFloors INT DEFAULT 2,
        FloorPlanUrl NVARCHAR(500) NULL,
        CreatedAt DATETIME DEFAULT GETDATE(),
        UpdatedAt DATETIME DEFAULT GETDATE()
    );
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'VirtualTourScenes')
BEGIN
    CREATE TABLE VirtualTourScenes (
        SceneId NVARCHAR(100) PRIMARY KEY,
        TourId INT NOT NULL,
        Name NVARCHAR(255) NOT NULL,
        Type NVARCHAR(50) DEFAULT 'interior',
        FloorId NVARCHAR(50) DEFAULT 'f1',
        FloorName NVARCHAR(100) DEFAULT N'Tầng 1',
        PanoramaUrl NVARCHAR(500) NOT NULL,
        ThumbnailUrl NVARCHAR(500) NULL,
        InitialYaw FLOAT DEFAULT 0,
        InitialPitch FLOAT DEFAULT 0,
        InitialFov FLOAT DEFAULT 75,
        OrderIndex INT DEFAULT 0
    );
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'VirtualTourHotspots')
BEGIN
    CREATE TABLE VirtualTourHotspots (
        HotspotId NVARCHAR(100) PRIMARY KEY,
        SceneId NVARCHAR(100) NOT NULL,
        Type NVARCHAR(50) DEFAULT 'scene',
        Yaw FLOAT NOT NULL,
        Pitch FLOAT NOT NULL,
        TargetSceneId NVARCHAR(100) NULL,
        Title NVARCHAR(255) NOT NULL,
        Description NVARCHAR(MAX) NULL
    );
END
GO
