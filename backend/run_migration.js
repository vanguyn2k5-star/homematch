const { connectDB, sql } = require('./src/config/database');

(async () => {
  try {
    const pool = await connectDB();
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'HouseProposals')
      BEGIN
        CREATE TABLE HouseProposals (
          ProposalId INT IDENTITY(1,1) PRIMARY KEY,
          UserId INT NULL FOREIGN KEY REFERENCES Users(UserId),
          SessionId NVARCHAR(255) NOT NULL,
          Title NVARCHAR(255) NOT NULL,
          Version INT DEFAULT 1,
          ParentProposalId INT NULL,
          Goal NVARCHAR(100) DEFAULT 'BUILD_HOUSE',
          Status NVARCHAR(50) DEFAULT 'Draft',
          UserRequirements NVARCHAR(MAX),
          SuggestedParams NVARCHAR(MAX),
          Rooms NVARCHAR(MAX),
          LandArea DECIMAL(10,2),
          BuildArea DECIMAL(10,2),
          TotalFloorArea DECIMAL(10,2),
          Floors INT,
          Bedrooms INT,
          Bathrooms INT,
          UserBudget DECIMAL(18,2),
          EstimatedCost DECIMAL(18,2),
          BudgetBreakdown NVARCHAR(MAX),
          ArchStyle NVARCHAR(100),
          Location NVARCHAR(255),
          FamilySize INT,
          Explanation NVARCHAR(MAX),
          Advantages NVARCHAR(MAX),
          Limitations NVARCHAR(MAX),
          Assumptions NVARCHAR(MAX),
          Warnings NVARCHAR(MAX),
          NextActions NVARCHAR(MAX),
          MatchedPropertyIds NVARCHAR(MAX),
          MatchedDesignIds NVARCHAR(MAX),
          MatchScore NVARCHAR(MAX),
          ProjectId INT,
          CreatedAt DATETIME DEFAULT GETDATE(),
          UpdatedAt DATETIME DEFAULT GETDATE()
        );
        CREATE INDEX IX_HP_UserId ON HouseProposals(UserId);
        CREATE INDEX IX_HP_SessionId ON HouseProposals(SessionId);
      END
    `);
    console.log('✅ Migration completed: HouseProposals table ready');
  } catch (e) {
    console.error('❌ Migration error:', e.message);
  }
  process.exit(0);
})();
