const { getPool, sql, getDb } = require('../../config/database');
const config = require('../../config/env');
const cartService = require('../cart/cart.service');

// Bank transfer instruction generator (VietQR format)
const getPaymentInstructions = (order) => {
  const bankAccount = config.payment.bankAccount;
  const bankName = config.payment.bankName;
  const bankCode = config.payment.bankCode;
  const accountHolder = config.payment.accountHolder;
  const transferContent = `HM${order.OrderId}`;
  const amount = Number(order.TotalAmount);
  const qrCodeUrl = `https://img.vietqr.io/image/${bankCode}-${bankAccount}-compact2.png?amount=${amount}&addInfo=${transferContent}&accountName=${encodeURIComponent(accountHolder)}`;

  return {
    bankName,
    bankCode,
    bankAccount,
    accountHolder,
    transferContent,
    amount,
    qrCodeUrl
  };
};

// Official backend voucher validator
const validateVoucher = (code, totalAmount) => {
  if (!code || typeof code !== 'string') {
    return { valid: false, discountAmount: 0, message: 'Vui lòng nhập mã giảm giá' };
  }
  const normalized = code.trim().toUpperCase();
  const subtotal = Number(totalAmount) || 0;

  if (normalized === 'HOMEMATCH10') {
    const discount = Math.min(Math.round(subtotal * 0.1), 5000000);
    return {
      valid: true,
      code: normalized,
      discountAmount: discount,
      finalAmount: Math.max(0, subtotal - discount),
      message: 'Áp dụng thành công mã HOMEMATCH10: Giảm 10% (tối đa 5.000.000đ)'
    };
  }
  if (normalized === 'WELCOME2026') {
    const discount = Math.min(1000000, subtotal);
    return {
      valid: true,
      code: normalized,
      discountAmount: discount,
      finalAmount: Math.max(0, subtotal - discount),
      message: 'Áp dụng thành công mã WELCOME2026: Giảm ngay 1.000.000đ'
    };
  }
  if (normalized === 'KIENTRUCVIP') {
    if (subtotal < 10000000) {
      return {
        valid: false,
        code: normalized,
        discountAmount: 0,
        message: 'Mã KIENTRUCVIP chỉ áp dụng cho đơn hàng từ 10.000.000đ trở lên'
      };
    }
    const discount = 2000000;
    return {
      valid: true,
      code: normalized,
      discountAmount: discount,
      finalAmount: Math.max(0, subtotal - discount),
      message: 'Áp dụng thành công mã KIENTRUCVIP: Giảm ngay 2.000.000đ'
    };
  }

  return {
    valid: false,
    discountAmount: 0,
    message: 'Mã giảm giá không tồn tại hoặc đã hết hạn sử dụng'
  };
};

const getOrdersByUser = async (userId) => {
  const pool = await getDb();
  const res = await pool.request()
    .input('userId', sql.Int, userId)
    .query(`
      SELECT o.*, 
        (SELECT COUNT(*) FROM OrderItems oi WHERE oi.OrderId = o.OrderId) as ItemCount,
        (SELECT TOP 1 p.PaymentStatus FROM Payments p WHERE p.OrderId = o.OrderId) as PaymentStatus,
        (SELECT TOP 1 p.TransactionId FROM Payments p WHERE p.OrderId = o.OrderId) as TransactionId
      FROM Orders o 
      WHERE o.UserId = @userId 
      ORDER BY o.CreatedAt DESC
    `);
  return res.recordset;
};

const getOrderById = async (userId, orderId, userRole = 'User') => {
  const pool = await getDb();
  
  let dbOrderId = parseInt(orderId, 10);
  if (isNaN(dbOrderId) && typeof orderId === 'string' && orderId.startsWith('HM')) {
    dbOrderId = parseInt(orderId.replace(/\D/g, ''), 10);
  }

  if (isNaN(dbOrderId) || dbOrderId <= 0) {
    throw new Error('Mã đơn hàng không hợp lệ');
  }

  // Fetch Order
  const orderReq = pool.request();
  orderReq.input('orderId', sql.Int, dbOrderId);
  
  let query = `
    SELECT o.*, u.FullName as CustomerName, u.Email, u.Phone as CustomerPhone, u.AvatarUrl as CustomerAvatar
    FROM Orders o
    LEFT JOIN Users u ON o.UserId = u.UserId
    WHERE o.OrderId = @orderId
  `;
  if (userRole !== 'Admin') {
    orderReq.input('userId', sql.Int, userId);
    query += ' AND o.UserId = @userId';
  }

  const orderRes = await orderReq.query(query);
  if (orderRes.recordset.length === 0) {
    throw new Error('Đơn hàng không tồn tại hoặc bạn không có quyền truy cập');
  }
  const order = orderRes.recordset[0];

  // Fetch Items with comprehensive product details (Designs, Properties, Lands)
  const itemsRes = await pool.request()
    .input('orderId', sql.Int, dbOrderId)
    .query(`
      SELECT 
        oi.OrderItemId,
        oi.OrderId,
        oi.ProductId,
        oi.ProductType,
        oi.Quantity,
        oi.UnitPrice,
        (oi.Quantity * oi.UnitPrice) as LineTotal,
        -- Product Name
        CASE 
          WHEN (oi.ProductType = 'Design' OR oi.ProductType = 'design') THEN COALESCE(d.Title, N'Thiết kế kiến trúc #' + CAST(oi.ProductId AS NVARCHAR))
          WHEN (oi.ProductType = 'Property' OR oi.ProductType = 'House' OR oi.ProductType = 'Service') AND p.Title IS NOT NULL THEN p.Title
          WHEN oi.ProductType = 'Land' AND l.Title IS NOT NULL THEN l.Title
          ELSE N'Gói dịch vụ kiến trúc #' + CAST(oi.ProductId AS NVARCHAR)
        END as ProductName,
        -- Product Image
        CASE 
          WHEN (oi.ProductType = 'Design' OR oi.ProductType = 'design') THEN COALESCE(di.ImageUrl, d.Image, '/images/thiet-ke/design-1.jpg')
          WHEN (oi.ProductType = 'Property' OR oi.ProductType = 'House' OR oi.ProductType = 'Service') AND (pi.ImageUrl IS NOT NULL OR p.Image IS NOT NULL) THEN COALESCE(pi.ImageUrl, p.Image)
          WHEN oi.ProductType = 'Land' AND (li.ImageUrl IS NOT NULL OR l.Image IS NOT NULL) THEN COALESCE(li.ImageUrl, l.Image)
          ELSE '/images/thiet-ke/design-1.jpg'
        END as ProductImage,
        -- Product Category/Style
        CASE 
          WHEN (oi.ProductType = 'Design' OR oi.ProductType = 'design') THEN COALESCE(d.Style, N'Thiết kế kiến trúc')
          WHEN (oi.ProductType = 'Property' OR oi.ProductType = 'House' OR oi.ProductType = 'Service') THEN COALESCE(p.PropertyType, N'Bất động sản')
          WHEN oi.ProductType = 'Land' THEN N'Đất nền'
          ELSE N'Dịch vụ kiến trúc'
        END as ProductCategory,
        -- Architect Info
        COALESCE(arch.FullName, N'KTS. Nguyễn Hoàng Nam') as ArchitectName,
        COALESCE(arch.AvatarUrl, '/images/avatar/architect-nam.png') as ArchitectAvatar,
        d.ArchitectId
      FROM OrderItems oi
      LEFT JOIN Designs d ON (oi.ProductType = 'Design' OR oi.ProductType = 'design') AND oi.ProductId = d.DesignId
      LEFT JOIN (
        SELECT DesignId, MIN(ImageUrl) as ImageUrl FROM DesignImages GROUP BY DesignId
      ) di ON d.DesignId = di.DesignId
      LEFT JOIN Users arch ON d.ArchitectId = arch.UserId
      LEFT JOIN Properties p ON (oi.ProductType = 'Property' OR oi.ProductType = 'House' OR oi.ProductType = 'Service') AND oi.ProductId = p.PropertyId
      LEFT JOIN (
        SELECT PropertyId, MIN(ImageUrl) as ImageUrl FROM PropertyImages GROUP BY PropertyId
      ) pi ON p.PropertyId = pi.PropertyId
      LEFT JOIN Lands l ON oi.ProductType = 'Land' AND oi.ProductId = l.LandId
      LEFT JOIN (
        SELECT LandId, MIN(ImageUrl) as ImageUrl FROM LandImages GROUP BY LandId
      ) li ON l.LandId = li.LandId
      WHERE oi.OrderId = @orderId
    `);

  order.items = itemsRes.recordset;

  // Fetch Payment
  const paymentRes = await pool.request()
    .input('orderId', sql.Int, dbOrderId)
    .query('SELECT TOP 1 * FROM Payments WHERE OrderId = @orderId ORDER BY PaymentDate DESC');
  order.payment = paymentRes.recordset.length > 0 ? paymentRes.recordset[0] : null;

  // Fetch History
  try {
    const historyRes = await pool.request()
      .input('orderId', sql.Int, dbOrderId)
      .query('SELECT * FROM OrderStatusHistory WHERE OrderId = @orderId ORDER BY CreatedAt ASC');
    order.history = historyRes.recordset;
  } catch(e) {
    order.history = [];
  }

  // Attach payment instructions
  order.paymentInstructions = getPaymentInstructions(order);

  return order;
};

const checkout = async (userId, checkoutData) => {
  const pool = await getDb();
  const transaction = new sql.Transaction(pool);
  
  try {
    await transaction.begin();

    // 1. Get items either from explicit checkoutData.items OR from user's database cart
    let cart = null;
    let checkoutItems = [];
    if (Array.isArray(checkoutData.items) && checkoutData.items.length > 0) {
      checkoutItems = checkoutData.items;
      try {
        cart = await cartService.getCartByUser(userId);
      } catch(e) {}
    } else {
      cart = await cartService.getCartByUser(userId);
      if (cart && cart.items && cart.items.length > 0) {
        checkoutItems = cart.items;
        // Filter selected items if specified
        if (Array.isArray(checkoutData.selectedItemIds) && checkoutData.selectedItemIds.length > 0) {
          const filtered = cart.items.filter(it => 
            checkoutData.selectedItemIds.includes(it.productId) || 
            checkoutData.selectedItemIds.includes(it.cartItemId) ||
            checkoutData.selectedItemIds.includes(String(it.productId)) ||
            checkoutData.selectedItemIds.includes(String(it.cartItemId))
          );
          if (filtered.length > 0) {
            checkoutItems = filtered;
          }
        }
      }
    }

    if (!checkoutItems || checkoutItems.length === 0) {
      throw new Error('Giỏ hàng của bạn đang trống! Vui lòng chọn sản phẩm trước khi thanh toán.');
    }

    // 3. Re-verify each product and official price from database
    let calculatedSubtotal = 0;
    const verifiedItems = [];

    for (const item of checkoutItems) {
      let officialUnitPrice = 0;
      const numericProductId = parseInt(item.productId, 10);
      const isDesign = item.productType === 'Design' || item.productType === 'design';

      const priceReq = new sql.Request(transaction);
      if (isDesign) {
        priceReq.input('id', sql.Int, numericProductId);
        const dRes = await priceReq.query('SELECT EstimatedCost, Title, Status FROM Designs WHERE DesignId = @id');
        if (dRes.recordset.length > 0 && dRes.recordset[0].EstimatedCost) {
          officialUnitPrice = Number(dRes.recordset[0].EstimatedCost);
        } else {
          officialUnitPrice = Number(item.price) || 12000000;
        }
      } else {
        priceReq.input('id', sql.Int, numericProductId);
        const pRes = await priceReq.query('SELECT Price, Title FROM Properties WHERE PropertyId = @id');
        if (pRes.recordset.length > 0 && pRes.recordset[0].Price) {
          officialUnitPrice = Number(pRes.recordset[0].Price);
        } else {
          officialUnitPrice = Number(item.price) || 5000000;
        }
      }

      const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
      calculatedSubtotal += (officialUnitPrice * qty);

      verifiedItems.push({
        productId: numericProductId,
        productType: isDesign ? 'Design' : 'Service',
        quantity: qty,
        unitPrice: officialUnitPrice,
        cartItemId: item.cartItemId
      });
    }

    if (calculatedSubtotal <= 0) {
      throw new Error('Tổng giá trị đơn hàng không hợp lệ.');
    }

    // 4. Calculate discount if voucher provided
    let discountAmount = 0;
    if (checkoutData.voucherCode) {
      const voucherResult = validateVoucher(checkoutData.voucherCode, calculatedSubtotal);
      if (voucherResult.valid) {
        discountAmount = voucherResult.discountAmount;
      }
    }

    const finalTotal = Math.max(0, calculatedSubtotal - discountAmount);

    // 5. Insert Order
    const insertReq = new sql.Request(transaction);
    insertReq.input('userId', sql.Int, userId);
    insertReq.input('totalAmount', sql.Decimal(18,2), finalTotal);
    insertReq.input('shippingAddress', sql.NVarChar(500), checkoutData.shippingAddress || '');
    insertReq.input('paymentMethod', sql.NVarChar(100), checkoutData.paymentMethod || 'bank_transfer');

    const insertOrderQ = `
      INSERT INTO Orders (UserId, TotalAmount, ShippingAddress, PaymentMethod, OrderStatus, CreatedAt)
      OUTPUT INSERTED.OrderId
      VALUES (@userId, @totalAmount, @shippingAddress, @paymentMethod, 'PendingPayment', GETDATE());
    `;
    const orderRes = await insertReq.query(insertOrderQ);
    const orderId = orderRes.recordset[0].OrderId;

    // 6. Insert OrderItems with snapshot prices
    for (const item of verifiedItems) {
      const itemReq = new sql.Request(transaction);
      itemReq.input('orderId', sql.Int, orderId);
      itemReq.input('productId', sql.Int, item.productId);
      itemReq.input('productType', sql.NVarChar(50), item.productType);
      itemReq.input('quantity', sql.Int, item.quantity);
      itemReq.input('unitPrice', sql.Decimal(18,2), item.unitPrice);
      await itemReq.query(`
        INSERT INTO OrderItems (OrderId, ProductId, ProductType, Quantity, UnitPrice)
        VALUES (@orderId, @productId, @productType, @quantity, @unitPrice)
      `);
    }

    // 7. Insert Payment record (Pending)
    const payReq = new sql.Request(transaction);
    const txId = 'TXN-HM' + orderId + '-' + Date.now();
    payReq.input('orderId', sql.Int, orderId);
    payReq.input('amount', sql.Decimal(18,2), finalTotal);
    payReq.input('txId', sql.NVarChar(255), txId);
    await payReq.query(`
      INSERT INTO Payments (OrderId, Amount, TransactionId, PaymentStatus, PaymentDate)
      VALUES (@orderId, @amount, @txId, 'Pending', GETDATE())
    `);

    // 8. Insert OrderStatusHistory
    const histReq = new sql.Request(transaction);
    histReq.input('orderId', sql.Int, orderId);
    histReq.input('status', sql.NVarChar(50), 'PendingPayment');
    histReq.input('notes', sql.NVarChar(sql.MAX), 'Đơn hàng được khởi tạo thành công. Chờ xác nhận thanh toán.');
    await histReq.query(`
      INSERT INTO OrderStatusHistory (OrderId, Status, Notes, CreatedAt)
      VALUES (@orderId, @status, @notes, GETDATE())
    `);

    // 9. Remove checked-out items from Cart
    for (const item of verifiedItems) {
      if (item.cartItemId) {
        const delReq = new sql.Request(transaction);
        delReq.input('cartItemId', sql.Int, item.cartItemId);
        await delReq.query('DELETE FROM CartItems WHERE CartItemId = @cartItemId');
      }
    }

    // Recalculate remaining Cart Total if cart existed
    if (cart && cart.cartId) {
      const cartTotalReq = new sql.Request(transaction);
      cartTotalReq.input('cartId', sql.Int, cart.cartId);
      const sumRes = await cartTotalReq.query('SELECT ISNULL(SUM(Quantity * Price), 0) as Total FROM CartItems WHERE CartId = @cartId');
      const newCartTotal = sumRes.recordset[0].Total || 0;
      cartTotalReq.input('newTotal', sql.Decimal(18,2), newCartTotal);
      await cartTotalReq.query('UPDATE Carts SET TotalAmount = @newTotal, UpdatedAt = GETDATE() WHERE CartId = @cartId');
    }

    await transaction.commit();

    return await getOrderById(userId, orderId, 'User');

  } catch (err) {
    await transaction.rollback();
    throw err;
  }
};

const payOrder = async (userId, orderId) => {
  const pool = await getDb();
  const transaction = new sql.Transaction(pool);
  
  let dbOrderId = parseInt(orderId, 10);
  if (isNaN(dbOrderId) && typeof orderId === 'string' && orderId.startsWith('HM')) {
    dbOrderId = parseInt(orderId.replace(/\D/g, ''), 10);
  }

  if (isNaN(dbOrderId) || dbOrderId <= 0) {
    throw new Error('Mã đơn hàng không hợp lệ');
  }

  try {
    await transaction.begin();
    const req = new sql.Request(transaction);
    req.input('orderId', sql.Int, dbOrderId);
    req.input('userId', sql.Int, userId);

    const orderRes = await req.query('SELECT * FROM Orders WHERE OrderId = @orderId AND UserId = @userId');
    if (orderRes.recordset.length === 0) throw new Error('Không tìm thấy đơn hàng hoặc bạn không có quyền');
    
    const order = orderRes.recordset[0];
    if (order.OrderStatus === 'Paid' || order.OrderStatus === 'Completed') {
      await transaction.rollback();
      return await getOrderById(userId, dbOrderId, 'User');
    }
    if (order.OrderStatus === 'Cancelled') {
      throw new Error('Đơn hàng đã bị hủy, không thể thực hiện thanh toán');
    }

    // Update Order Status
    await req.query(`UPDATE Orders SET OrderStatus = 'Paid' WHERE OrderId = @orderId`);

    // Upsert Payment Record
    const txId = 'TXN-HM' + dbOrderId + '-' + Date.now();
    req.input('amount', sql.Decimal(18,2), order.TotalAmount);
    req.input('txId', sql.NVarChar(255), txId);

    const existPay = await req.query('SELECT PaymentId FROM Payments WHERE OrderId = @orderId');
    if (existPay.recordset.length > 0) {
      await req.query(`
        UPDATE Payments 
        SET PaymentStatus = 'Success', Amount = @amount, TransactionId = @txId, PaymentDate = GETDATE() 
        WHERE OrderId = @orderId
      `);
    } else {
      await req.query(`
        INSERT INTO Payments (OrderId, Amount, TransactionId, PaymentStatus, PaymentDate)
        VALUES (@orderId, @amount, @txId, 'Success', GETDATE())
      `);
    }

    // Add History
    req.input('status', sql.NVarChar(50), 'Paid');
    req.input('notes', sql.NVarChar(sql.MAX), 'Xác nhận thanh toán thành công. Đơn hàng đang được triển khai.');
    await req.query(`
      INSERT INTO OrderStatusHistory (OrderId, Status, Notes, CreatedAt)
      VALUES (@orderId, @status, @notes, GETDATE())
    `);

    await transaction.commit();
    return await getOrderById(userId, dbOrderId, 'User');
  } catch(err) {
    await transaction.rollback();
    throw err;
  }
};

const cancelOrder = async (userId, orderId, reason) => {
  const pool = await getDb();
  const transaction = new sql.Transaction(pool);
  
  let dbOrderId = parseInt(orderId, 10);
  if (isNaN(dbOrderId) && typeof orderId === 'string' && orderId.startsWith('HM')) {
    dbOrderId = parseInt(orderId.replace(/\D/g, ''), 10);
  }

  if (isNaN(dbOrderId) || dbOrderId <= 0) {
    throw new Error('Mã đơn hàng không hợp lệ');
  }

  try {
    await transaction.begin();
    const req = new sql.Request(transaction);
    req.input('orderId', sql.Int, dbOrderId);
    req.input('userId', sql.Int, userId);

    const orderRes = await req.query('SELECT * FROM Orders WHERE OrderId = @orderId AND UserId = @userId');
    if (orderRes.recordset.length === 0) throw new Error('Không tìm thấy đơn hàng hoặc bạn không có quyền');
    
    const order = orderRes.recordset[0];
    if (order.OrderStatus === 'Cancelled') {
      await transaction.rollback();
      return await getOrderById(userId, dbOrderId, 'User');
    }
    if (order.OrderStatus === 'Completed') {
      throw new Error('Không thể hủy đơn hàng đã hoàn tất');
    }

    // Update Order Status
    await req.query(`UPDATE Orders SET OrderStatus = 'Cancelled' WHERE OrderId = @orderId`);

    // Add History
    req.input('status', sql.NVarChar(50), 'Cancelled');
    req.input('notes', sql.NVarChar(sql.MAX), 'Đơn hàng bị hủy bởi khách hàng. Lý do: ' + (reason || 'Người dùng yêu cầu hủy'));
    await req.query(`
      INSERT INTO OrderStatusHistory (OrderId, Status, Notes, CreatedAt)
      VALUES (@orderId, @status, @notes, GETDATE())
    `);

    await transaction.commit();
    return await getOrderById(userId, dbOrderId, 'User');
  } catch(err) {
    await transaction.rollback();
    throw err;
  }
};

const verifyPayment = async (userId, orderId, userRole = 'User') => {
  const order = await getOrderById(userId, orderId, userRole);
  const isPaid = order.OrderStatus === 'Paid' || order.OrderStatus === 'Completed';
  return {
    orderId: order.OrderId,
    orderStatus: order.OrderStatus,
    paymentStatus: order.payment ? order.payment.PaymentStatus : 'Pending',
    isPaid,
    totalAmount: order.TotalAmount,
    paymentMethod: order.PaymentMethod,
    payment: order.payment,
    paymentInstructions: order.paymentInstructions
  };
};

// ================= ADMIN METHODS =================

const getOrderStats = async () => {
  const pool = await getDb();
  
  const totalRes = await pool.request().query('SELECT COUNT(*) as total FROM Orders');
  const total = totalRes.recordset[0].total;

  const pendingRes = await pool.request().query("SELECT COUNT(*) as cnt FROM Orders WHERE OrderStatus = 'PendingPayment'");
  const pending = pendingRes.recordset[0].cnt;

  const paidRes = await pool.request().query("SELECT COUNT(*) as cnt FROM Orders WHERE OrderStatus = 'Paid'");
  const paid = paidRes.recordset[0].cnt;

  const completedRes = await pool.request().query("SELECT COUNT(*) as cnt FROM Orders WHERE OrderStatus = 'Completed'");
  const completed = completedRes.recordset[0].cnt;

  const cancelledRes = await pool.request().query("SELECT COUNT(*) as cnt FROM Orders WHERE OrderStatus = 'Cancelled'");
  const cancelled = cancelledRes.recordset[0].cnt;

  const revenueRes = await pool.request().query("SELECT ISNULL(SUM(TotalAmount), 0) as revenue FROM Orders WHERE OrderStatus IN ('Paid', 'Completed')");
  const totalRevenue = revenueRes.recordset[0].revenue;

  const todayRes = await pool.request().query("SELECT COUNT(*) as cnt FROM Orders WHERE CAST(CreatedAt AS DATE) = CAST(GETDATE() AS DATE)");
  const todayOrders = todayRes.recordset[0].cnt;

  const todayRevRes = await pool.request().query("SELECT ISNULL(SUM(TotalAmount), 0) as revenue FROM Orders WHERE OrderStatus IN ('Paid', 'Completed') AND CAST(CreatedAt AS DATE) = CAST(GETDATE() AS DATE)");
  const todayRevenue = todayRevRes.recordset[0].revenue;

  return {
    total,
    pending,
    paid,
    completed,
    cancelled,
    totalRevenue,
    todayOrders,
    todayRevenue
  };
};

const getAllOrdersAdmin = async (search, status, page = 1, limit = 20) => {
  const pool = await getDb();
  const offset = (page - 1) * limit;
  
  let whereClause = ' WHERE 1=1 ';
  const request = pool.request();
  
  if (search) {
    request.input('search', sql.NVarChar, `%${search}%`);
    whereClause += ` AND (CAST(o.OrderId AS NVARCHAR) LIKE @search OR u.FullName LIKE @search OR u.Email LIKE @search)`;
  }
  if (status && status !== 'All') {
    request.input('filterStatus', sql.NVarChar, status);
    whereClause += ` AND o.OrderStatus = @filterStatus`;
  }
  
  const countQuery = `
    SELECT COUNT(*) as total 
    FROM Orders o 
    LEFT JOIN Users u ON o.UserId = u.UserId
    ${whereClause}
  `;
  const countRes = await request.query(countQuery);
  const totalCount = countRes.recordset[0].total;
  
  const request2 = pool.request();
  if (search) request2.input('search', sql.NVarChar, `%${search}%`);
  if (status && status !== 'All') request2.input('filterStatus', sql.NVarChar, status);
  request2.input('offset', sql.Int, offset);
  request2.input('limit', sql.Int, limit);
  
  const query = `
    SELECT o.*, u.FullName as CustomerName, u.Email, u.Phone as CustomerPhone, u.AvatarUrl as CustomerAvatar,
      (SELECT COUNT(*) FROM OrderItems oi WHERE oi.OrderId = o.OrderId) as ItemCount,
      (SELECT TOP 1 p.PaymentStatus FROM Payments p WHERE p.OrderId = o.OrderId) as PaymentStatus,
      (SELECT TOP 1 p.TransactionId FROM Payments p WHERE p.OrderId = o.OrderId) as TransactionId
    FROM Orders o
    LEFT JOIN Users u ON o.UserId = u.UserId
    ${whereClause}
    ORDER BY o.CreatedAt DESC
    OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
  `;
  
  const result = await request2.query(query);
  
  return {
    orders: result.recordset,
    pagination: {
      total: totalCount,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(totalCount / limit)
    }
  };
};

const getOrderByIdAdmin = async (orderId) => {
  const pool = await getDb();
  
  const orderRes = await pool.request()
    .input('orderId', sql.Int, orderId)
    .query(`
      SELECT o.*, u.FullName as CustomerName, u.Email, u.Phone as CustomerPhone, u.AvatarUrl as CustomerAvatar
      FROM Orders o
      LEFT JOIN Users u ON o.UserId = u.UserId
      WHERE o.OrderId = @orderId
    `);
  
  if (orderRes.recordset.length === 0) {
    throw new Error('Đơn hàng không tồn tại');
  }
  const order = orderRes.recordset[0];

  const itemsRes = await pool.request()
    .input('orderId', sql.Int, orderId)
    .query(`
      SELECT oi.*, 
        CASE 
          WHEN oi.ProductType = 'Design' THEN (SELECT d.Title FROM Designs d WHERE d.DesignId = oi.ProductId)
          ELSE N'Dịch vụ #' + CAST(oi.ProductId AS NVARCHAR)
        END as ProductName,
        CASE 
          WHEN oi.ProductType = 'Design' THEN (SELECT TOP 1 di.ImageUrl FROM DesignImages di WHERE di.DesignId = oi.ProductId)
          ELSE NULL
        END as ProductImage,
        CASE 
          WHEN oi.ProductType = 'Design' THEN (SELECT d.Style FROM Designs d WHERE d.DesignId = oi.ProductId)
          ELSE NULL
        END as ProductStyle
      FROM OrderItems oi 
      WHERE oi.OrderId = @orderId
    `);
  order.items = itemsRes.recordset;

  const paymentRes = await pool.request()
    .input('orderId', sql.Int, orderId)
    .query('SELECT * FROM Payments WHERE OrderId = @orderId');
  order.payment = paymentRes.recordset.length > 0 ? paymentRes.recordset[0] : null;

  try {
    const historyRes = await pool.request()
      .input('orderId', sql.Int, orderId)
      .query('SELECT * FROM OrderStatusHistory WHERE OrderId = @orderId ORDER BY CreatedAt DESC');
    order.history = historyRes.recordset;
  } catch (e) {
    order.history = [];
  }

  order.paymentInstructions = getPaymentInstructions(order);

  return order;
};

const changeOrderStatusAdmin = async (id, status, notes) => {
  const pool = await getDb();
  
  await pool.request()
    .input('Id', sql.Int, id)
    .input('Status', sql.NVarChar, status)
    .query('UPDATE Orders SET OrderStatus = @Status WHERE OrderId = @Id');
  
  try {
    const defaultNotes = {
      'PendingPayment': 'Đơn hàng chuyển về trạng thái chờ thanh toán.',
      'Paid': 'Admin xác nhận đã thanh toán đối soát hợp lệ.',
      'Completed': 'Đơn hàng đã hoàn thành.',
      'Cancelled': 'Đơn hàng bị hủy bởi Admin.'
    };
    
    await pool.request()
      .input('orderId', sql.Int, id)
      .input('status', sql.NVarChar, status)
      .input('notes', sql.NVarChar(sql.MAX), notes || defaultNotes[status] || `Trạng thái chuyển thành: ${status}`)
      .query(`
        INSERT INTO OrderStatusHistory (OrderId, Status, Notes, CreatedAt)
        VALUES (@orderId, @status, @notes, GETDATE())
      `);
  } catch (e) {
    console.log('Could not insert order status history:', e.message);
  }

  // If status is Paid, upsert payment record as Success
  if (status === 'Paid') {
    try {
      const existingPayment = await pool.request()
        .input('orderId', sql.Int, id)
        .query('SELECT PaymentId FROM Payments WHERE OrderId = @orderId');
      
      const orderInfo = await pool.request()
        .input('orderId', sql.Int, id)
        .query('SELECT TotalAmount FROM Orders WHERE OrderId = @orderId');
      
      const totalAmt = orderInfo.recordset.length > 0 ? orderInfo.recordset[0].TotalAmount : 0;

      if (existingPayment.recordset.length === 0) {
        await pool.request()
          .input('orderId', sql.Int, id)
          .input('amount', sql.Decimal(18,2), totalAmt)
          .input('txId', sql.NVarChar, 'ADM-TX-' + Date.now())
          .query(`
            INSERT INTO Payments (OrderId, Amount, TransactionId, PaymentStatus, PaymentDate)
            VALUES (@orderId, @amount, @txId, 'Success', GETDATE())
          `);
      } else {
        await pool.request()
          .input('orderId', sql.Int, id)
          .query(`
            UPDATE Payments 
            SET PaymentStatus = 'Success', PaymentDate = GETDATE()
            WHERE OrderId = @orderId
          `);
      }
    } catch (e) {
      console.log('Could not upsert payment record in admin:', e.message);
    }
  } else if (status === 'Cancelled') {
    try {
      await pool.request()
        .input('orderId', sql.Int, id)
        .query(`
          UPDATE Payments 
          SET PaymentStatus = 'Failed'
          WHERE OrderId = @orderId AND PaymentStatus = 'Pending'
        `);
    } catch (e) {}
  }
};

const addOrderNote = async (orderId, notes) => {
  const pool = await getDb();
  
  const orderRes = await pool.request()
    .input('orderId', sql.Int, orderId)
    .query('SELECT OrderStatus FROM Orders WHERE OrderId = @orderId');
  
  if (orderRes.recordset.length === 0) throw new Error('Đơn hàng không tồn tại');
  
  try {
    await pool.request()
      .input('orderId', sql.Int, orderId)
      .input('status', sql.NVarChar, orderRes.recordset[0].OrderStatus)
      .input('notes', sql.NVarChar(sql.MAX), `[Ghi chú Admin] ${notes}`)
      .query(`
        INSERT INTO OrderStatusHistory (OrderId, Status, Notes, CreatedAt)
        VALUES (@orderId, @status, @notes, GETDATE())
      `);
  } catch (e) {
    console.log('Could not insert order note:', e.message);
  }
};

const deleteOrderAdmin = async (id) => {
  const pool = await getDb();
  
  try {
    await pool.request()
      .input('Id', sql.Int, id)
      .query('DELETE FROM OrderStatusHistory WHERE OrderId = @Id');
  } catch(e) {}
  
  try {
    await pool.request()
      .input('Id', sql.Int, id)
      .query('DELETE FROM Payments WHERE OrderId = @Id');
  } catch(e) {}
  
  await pool.request()
    .input('Id', sql.Int, id)
    .query('DELETE FROM OrderItems WHERE OrderId = @Id');
  
  await pool.request()
    .input('Id', sql.Int, id)
    .query('DELETE FROM Orders WHERE OrderId = @Id');
};

module.exports = {
  checkout,
  getOrdersByUser,
  getOrderById,
  payOrder,
  cancelOrder,
  verifyPayment,
  validateVoucher,
  getOrderStats,
  getAllOrdersAdmin,
  getOrderByIdAdmin,
  changeOrderStatusAdmin,
  addOrderNote,
  deleteOrderAdmin
};
