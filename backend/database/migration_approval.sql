IF COL_LENGTH('dbo.Properties', 'ApprovalStatus') IS NULL
  ALTER TABLE dbo.Properties ADD ApprovalStatus NVARCHAR(50) NOT NULL CONSTRAINT DF_Properties_ApprovalStatus DEFAULT 'Pending';
IF COL_LENGTH('dbo.Lands', 'ApprovalStatus') IS NULL
  ALTER TABLE dbo.Lands ADD ApprovalStatus NVARCHAR(50) NOT NULL CONSTRAINT DF_Lands_ApprovalStatus DEFAULT 'Pending';
IF COL_LENGTH('dbo.Designs', 'ApprovalStatus') IS NULL
  ALTER TABLE dbo.Designs ADD ApprovalStatus NVARCHAR(50) NOT NULL CONSTRAINT DF_Designs_ApprovalStatus DEFAULT 'Pending';
