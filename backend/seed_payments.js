const { connectDB } = require('./src/config/database'); 
async function run() { 
  const pool = await connectDB(); 
  const users = await pool.request().query('SELECT TOP 1 UserId FROM Users'); 
  if(users.recordset.length > 0) { 
    const u1 = users.recordset[0].UserId; 
    
    // Seed Orders first
    await pool.request().query(`
      INSERT INTO Orders (UserId, TotalAmount, ShippingAddress, PaymentMethod, OrderStatus, CreatedAt)
      VALUES 
      (${u1}, 15000000, N'123 Nguyễn Văn Linh', 'CreditCard', 'Paid', GETDATE() - 2),
      (${u1}, 500000, N'456 Lê Lợi', 'BankTransfer', 'PendingPayment', GETDATE() - 1)
    `);
    
    // Get OrderIds
    const orders = await pool.request().query('SELECT TOP 2 OrderId, TotalAmount FROM Orders ORDER BY OrderId DESC');
    
    if (orders.recordset.length >= 2) {
      const o1 = orders.recordset[1];
      const o2 = orders.recordset[0];
      
      // Seed Payments
      await pool.request().query(`
        INSERT INTO Payments (OrderId, Amount, TransactionId, PaymentStatus, PaymentDate)
        VALUES
        (${o1.OrderId}, ${o1.TotalAmount}, 'TXN-99882211', 'Success', GETDATE() - 2),
        (${o2.OrderId}, ${o2.TotalAmount}, 'TXN-77665544', 'Pending', GETDATE() - 1)
      `);
      console.log('Inserted Orders and Payments!');
    }
  } else { 
    console.log('No users found'); 
  } 
  process.exit(0); 
} 
run();
