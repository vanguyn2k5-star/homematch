const { getDb } = require('../../config/database');
const sql = require('mssql');

const getPaymentStats = async () => {
  const pool = await getDb();

  const totalRes = await pool.request().query('SELECT COUNT(*) as cnt FROM Payments');
  const total = totalRes.recordset[0].cnt;

  const successRes = await pool.request().query("SELECT COUNT(*) as cnt FROM Payments WHERE PaymentStatus = 'Success'");
  const success = successRes.recordset[0].cnt;

  const pendingRes = await pool.request().query("SELECT COUNT(*) as cnt FROM Payments WHERE PaymentStatus = 'Pending'");
  const pending = pendingRes.recordset[0].cnt;

  const failedRes = await pool.request().query("SELECT COUNT(*) as cnt FROM Payments WHERE PaymentStatus IN ('Failed', 'Refunded')");
  const failed = failedRes.recordset[0].cnt;

  const revenueRes = await pool.request().query("SELECT ISNULL(SUM(Amount), 0) as revenue FROM Payments WHERE PaymentStatus = 'Success'");
  const totalRevenue = revenueRes.recordset[0].revenue;

  const todayRevRes = await pool.request().query("SELECT ISNULL(SUM(Amount), 0) as revenue FROM Payments WHERE PaymentStatus = 'Success' AND CAST(PaymentDate AS DATE) = CAST(GETDATE() AS DATE)");
  const todayRevenue = todayRevRes.recordset[0].revenue;

  const todayCountRes = await pool.request().query("SELECT COUNT(*) as cnt FROM Payments WHERE CAST(PaymentDate AS DATE) = CAST(GETDATE() AS DATE)");
  const todayCount = todayCountRes.recordset[0].cnt;

  return {
    total,
    success,
    pending,
    failed,
    totalRevenue,
    todayRevenue,
    todayCount
  };
};

const getAllPaymentsAdmin = async (search, status, method, page = 1, limit = 20) => {
  const pool = await getDb();
  const offset = (page - 1) * limit;

  let whereClause = ' WHERE 1=1 ';
  const countReq = pool.request();

  if (search) {
    countReq.input('search', sql.NVarChar, `%${search}%`);
    whereClause += ` AND (p.TransactionId LIKE @search OR u.FullName LIKE @search OR u.Email LIKE @search OR CAST(p.OrderId AS NVARCHAR) LIKE @search)`;
  }
  if (status && status !== 'All') {
    countReq.input('status', sql.NVarChar, status);
    whereClause += ` AND p.PaymentStatus = @status`;
  }
  if (method && method !== 'All') {
    countReq.input('method', sql.NVarChar, method);
    whereClause += ` AND o.PaymentMethod = @method`;
  }

  const countQuery = `
    SELECT COUNT(*) as total
    FROM Payments p
    INNER JOIN Orders o ON p.OrderId = o.OrderId
    LEFT JOIN Users u ON o.UserId = u.UserId
    ${whereClause}
  `;
  const countRes = await countReq.query(countQuery);
  const totalCount = countRes.recordset[0].total;

  const dataReq = pool.request();
  if (search) dataReq.input('search', sql.NVarChar, `%${search}%`);
  if (status && status !== 'All') dataReq.input('status', sql.NVarChar, status);
  if (method && method !== 'All') dataReq.input('method', sql.NVarChar, method);
  dataReq.input('offset', sql.Int, offset);
  dataReq.input('limit', sql.Int, limit);

  const query = `
    SELECT p.*, o.UserId, o.PaymentMethod, o.OrderStatus, o.TotalAmount as OrderTotal,
           u.FullName as CustomerName, u.Email, u.Phone as CustomerPhone
    FROM Payments p
    INNER JOIN Orders o ON p.OrderId = o.OrderId
    LEFT JOIN Users u ON o.UserId = u.UserId
    ${whereClause}
    ORDER BY p.PaymentDate DESC
    OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
  `;

  const result = await dataReq.query(query);

  return {
    payments: result.recordset,
    pagination: {
      total: totalCount,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(totalCount / limit)
    }
  };
};

const getPaymentByIdAdmin = async (id) => {
  const pool = await getDb();
  const res = await pool.request()
    .input('id', sql.Int, id)
    .query(`
      SELECT p.*, o.UserId, o.PaymentMethod, o.OrderStatus, o.ShippingAddress, o.CreatedAt as OrderCreatedAt,
             u.FullName as CustomerName, u.Email, u.Phone as CustomerPhone, u.AvatarUrl as CustomerAvatar
      FROM Payments p
      INNER JOIN Orders o ON p.OrderId = o.OrderId
      LEFT JOIN Users u ON o.UserId = u.UserId
      WHERE p.PaymentId = @id
    `);

  if (res.recordset.length === 0) throw new Error('Không tìm thấy giao dịch');
  const payment = res.recordset[0];

  // Get items of the order
  const itemsRes = await pool.request()
    .input('orderId', sql.Int, payment.OrderId)
    .query(`
      SELECT oi.*, 
        CASE 
          WHEN oi.ProductType = 'Design' THEN (SELECT d.Title FROM Designs d WHERE d.DesignId = oi.ProductId)
          ELSE N'Dịch vụ #' + CAST(oi.ProductId AS NVARCHAR)
        END as ProductName
      FROM OrderItems oi 
      WHERE oi.OrderId = @orderId
    `);
  payment.orderItems = itemsRes.recordset;

  return payment;
};

const changePaymentStatusAdmin = async (id, status) => {
  const pool = await getDb();
  
  // Get current payment
  const currRes = await pool.request()
    .input('id', sql.Int, id)
    .query('SELECT OrderId, PaymentStatus FROM Payments WHERE PaymentId = @id');
  
  if (currRes.recordset.length === 0) throw new Error('Không tìm thấy giao dịch');
  const payment = currRes.recordset[0];

  // Update payment status
  await pool.request()
    .input('Id', sql.Int, id)
    .input('Status', sql.NVarChar, status)
    .query('UPDATE Payments SET PaymentStatus = @Status WHERE PaymentId = @Id');

  // Sync with Order status if appropriate
  if (status === 'Success') {
    await pool.request()
      .input('orderId', sql.Int, payment.OrderId)
      .query("UPDATE Orders SET OrderStatus = 'Paid' WHERE OrderId = @orderId AND OrderStatus = 'PendingPayment'");
  } else if (status === 'Refunded') {
    await pool.request()
      .input('orderId', sql.Int, payment.OrderId)
      .query("UPDATE Orders SET OrderStatus = 'Cancelled' WHERE OrderId = @orderId");
  }

  // Log in order history if table exists
  try {
    await pool.request()
      .input('orderId', sql.Int, payment.OrderId)
      .input('status', sql.NVarChar, status === 'Success' ? 'Paid' : (status === 'Refunded' ? 'Cancelled' : status))
      .input('notes', sql.NVarChar(sql.MAX), `Cập nhật giao dịch #${id} sang trạng thái: ${status}`)
      .query(`
        INSERT INTO OrderStatusHistory (OrderId, Status, Notes, CreatedAt)
        VALUES (@orderId, @status, @notes, GETDATE())
      `);
  } catch (e) {
    // history table error ignored
  }
};

const refundPaymentAdmin = async (id, reason) => {
  const pool = await getDb();
  
  const currRes = await pool.request()
    .input('id', sql.Int, id)
    .query('SELECT OrderId, PaymentStatus FROM Payments WHERE PaymentId = @id');
  
  if (currRes.recordset.length === 0) throw new Error('Không tìm thấy giao dịch');
  const payment = currRes.recordset[0];

  await pool.request()
    .input('Id', sql.Int, id)
    .query("UPDATE Payments SET PaymentStatus = 'Refunded' WHERE PaymentId = @Id");

  await pool.request()
    .input('orderId', sql.Int, payment.OrderId)
    .query("UPDATE Orders SET OrderStatus = 'Cancelled' WHERE OrderId = @orderId");

  try {
    await pool.request()
      .input('orderId', sql.Int, payment.OrderId)
      .input('notes', sql.NVarChar(sql.MAX), `[Hoàn tiền] Admin đã hoàn tiền giao dịch #${id}. Lý do: ${reason || 'Yêu cầu của khách'}`)
      .query(`
        INSERT INTO OrderStatusHistory (OrderId, Status, Notes, CreatedAt)
        VALUES (@orderId, 'Cancelled', @notes, GETDATE())
      `);
  } catch (e) {}
};

const exportPaymentsAdmin = async (search, status, method) => {
  const pool = await getDb();
  let whereClause = ' WHERE 1=1 ';
  const req = pool.request();

  if (search) {
    req.input('search', sql.NVarChar, `%${search}%`);
    whereClause += ` AND (p.TransactionId LIKE @search OR u.FullName LIKE @search OR u.Email LIKE @search OR CAST(p.OrderId AS NVARCHAR) LIKE @search)`;
  }
  if (status && status !== 'All') {
    req.input('status', sql.NVarChar, status);
    whereClause += ` AND p.PaymentStatus = @status`;
  }
  if (method && method !== 'All') {
    req.input('method', sql.NVarChar, method);
    whereClause += ` AND o.PaymentMethod = @method`;
  }

  const query = `
    SELECT p.PaymentId, p.TransactionId, p.OrderId, p.Amount, p.PaymentStatus, p.PaymentDate,
           o.PaymentMethod, o.OrderStatus,
           u.FullName as CustomerName, u.Email, u.Phone as CustomerPhone
    FROM Payments p
    INNER JOIN Orders o ON p.OrderId = o.OrderId
    LEFT JOIN Users u ON o.UserId = u.UserId
    ${whereClause}
    ORDER BY p.PaymentDate DESC
  `;

  const result = await req.query(query);
  return result.recordset;
};

module.exports = {
  getPaymentStats,
  getAllPaymentsAdmin,
  getPaymentByIdAdmin,
  changePaymentStatusAdmin,
  refundPaymentAdmin,
  exportPaymentsAdmin
};
