USE HomeMatch;
GO

IF NOT EXISTS (SELECT * FROM Lands)
BEGIN
    INSERT INTO Lands (SellerId, Title, Price, Area, City, Status)
    VALUES 
    (1, N'Đất thổ cư đường 12m', 1850000000, 200, N'Hồ Chí Minh', 'Available'),
    (1, N'Đất nền khu dân cư Nhơn Trạch', 4800000000, 1000, N'Đồng Nai', 'Available'),
    (1, N'Đất đồi sinh thái', 1500000000, 500, N'Lâm Đồng', 'Available');
END
GO
