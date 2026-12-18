ALTER TABLE Users ADD Status NVARCHAR(20) DEFAULT 'Active' CHECK (Status IN ('Active', 'Locked'));
