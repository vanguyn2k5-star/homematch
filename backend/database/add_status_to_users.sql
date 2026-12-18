ALTER TABLE Users ADD Status NVARCHAR(50) DEFAULT 'Active';
GO
UPDATE Users SET Status = 'Active' WHERE Status IS NULL;
GO
