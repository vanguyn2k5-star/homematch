USE HomeMatch;
GO

IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[OrderStatusHistory]') AND type in (N'U'))
BEGIN
    CREATE TABLE OrderStatusHistory (
        HistoryId INT IDENTITY(1,1) PRIMARY KEY,
        OrderId INT NOT NULL FOREIGN KEY REFERENCES Orders(OrderId),
        Status NVARCHAR(50) NOT NULL,
        Notes NVARCHAR(MAX),
        CreatedAt DATETIME DEFAULT GETDATE()
    );
    PRINT 'Created OrderStatusHistory table.';
END
ELSE
BEGIN
    PRINT 'OrderStatusHistory table already exists.';
END
GO
