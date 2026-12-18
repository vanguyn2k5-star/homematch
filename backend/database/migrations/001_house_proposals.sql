-- =============================================
-- Migration 001: House Proposals Table
-- Bảng lưu trữ phương án nhà ở do AI tạo ra
-- Liên kết với Users (chủ sở hữu) và Projects (dự án)
-- =============================================

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'HouseProposals')
BEGIN
  CREATE TABLE HouseProposals (
    ProposalId INT IDENTITY(1,1) PRIMARY KEY,
    UserId INT NULL FOREIGN KEY REFERENCES Users(UserId),
    SessionId NVARCHAR(255) NOT NULL,
    
    -- Thông tin chung
    Title NVARCHAR(255) NOT NULL,
    Version INT DEFAULT 1,
    ParentProposalId INT NULL, -- Để theo dõi lịch sử chỉnh sửa
    Goal NVARCHAR(100) DEFAULT 'BUILD_HOUSE', -- BUILD_HOUSE, BUY_HOUSE, RENOVATE, FIND_LAND, EXPLORE_DESIGN
    Status NVARCHAR(50) DEFAULT 'Draft' CHECK (Status IN ('Draft', 'Saved', 'Selected', 'Linked', 'Archived')),
    
    -- Yêu cầu người dùng (JSON) — phân biệt rõ nguồn dữ liệu
    UserRequirements NVARCHAR(MAX), -- {"budget": 2000000000, "bedrooms": 3, "source": "user"}
    
    -- Thông số AI đề xuất (JSON)
    SuggestedParams NVARCHAR(MAX), -- {"floors": 3, "style": "Modern", "source": "ai_suggested"}
    
    -- Bố trí phòng (JSON array)
    Rooms NVARCHAR(MAX), -- [{"name": "Phòng khách", "area": 25, "floor": 1}, ...]
    
    -- Quy hoạch diện tích
    LandArea DECIMAL(10,2) NULL,
    BuildArea DECIMAL(10,2) NULL,
    TotalFloorArea DECIMAL(10,2) NULL,
    Floors INT NULL,
    Bedrooms INT NULL,
    Bathrooms INT NULL,
    
    -- Ngân sách
    UserBudget DECIMAL(18,2) NULL,
    EstimatedCost DECIMAL(18,2) NULL,
    BudgetBreakdown NVARCHAR(MAX) NULL, -- JSON: chi tiết phần thô, hoàn thiện, nội thất...
    
    -- Phong cách & vị trí
    ArchStyle NVARCHAR(100) NULL,
    Location NVARCHAR(255) NULL,
    FamilySize INT NULL,
    
    -- Phân tích AI (JSON)
    Explanation NVARCHAR(MAX) NULL,
    Advantages NVARCHAR(MAX) NULL,  -- JSON array
    Limitations NVARCHAR(MAX) NULL, -- JSON array
    Assumptions NVARCHAR(MAX) NULL, -- JSON array
    Warnings NVARCHAR(MAX) NULL,    -- JSON array
    NextActions NVARCHAR(MAX) NULL, -- JSON array
    
    -- Kết quả đối chiếu
    MatchedPropertyIds NVARCHAR(MAX) NULL, -- JSON array [1, 5, 12]
    MatchedDesignIds NVARCHAR(MAX) NULL,   -- JSON array [3, 7]
    MatchScore NVARCHAR(MAX) NULL,         -- JSON: điểm phù hợp cho từng kết quả
    
    -- Liên kết dự án (nếu người dùng gắn vào project)
    ProjectId INT NULL,
    
    -- Metadata
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
  );

  CREATE INDEX IX_HouseProposals_UserId ON HouseProposals(UserId);
  CREATE INDEX IX_HouseProposals_SessionId ON HouseProposals(SessionId);
  CREATE INDEX IX_HouseProposals_Status ON HouseProposals(Status);

  PRINT 'Created table HouseProposals successfully.';
END
ELSE
BEGIN
  PRINT 'Table HouseProposals already exists. Skipping.';
END
GO
