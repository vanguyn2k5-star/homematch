const { getDb } = require('../../config/database');

const getDashboardStats = async () => {
  const pool = await getDb();
  
  const usersCount = await pool.request().query("SELECT COUNT(*) as count FROM Users");
  const propertiesCount = await pool.request().query("SELECT COUNT(*) as count FROM Properties");
  let landsCount = { recordset: [{ count: 0 }] };
  try { landsCount = await pool.request().query("SELECT COUNT(*) as count FROM Lands"); } catch(e) {}
  let designsCount = { recordset: [{ count: 0 }] };
  try { designsCount = await pool.request().query("SELECT COUNT(*) as count FROM Designs"); } catch(e) {}
  
  const ordersCount = await pool.request().query("SELECT COUNT(*) as count FROM Orders");
  // Revenue must include both Paid and Completed orders to be consistent with Orders & Payments modules
  const rev = await pool.request().query("SELECT ISNULL(SUM(TotalAmount), 0) as total FROM Orders WHERE OrderStatus IN ('Paid', 'Completed')");

  let recentActivities = { recordset: [] };
  try {
    const activitiesQuery = `
      SELECT TOP 5 
        'USER' as Type, 
        FullName as Title, 
        N'vừa tạo tài khoản mới' as Subtitle, 
        CreatedAt as Time 
      FROM Users 
      UNION ALL 
      SELECT TOP 5 
        'ORDER' as Type, 
        N'Đơn hàng #' + CAST(OrderId AS VARCHAR) as Title, 
        N'Giá trị: ' + CAST(TotalAmount AS VARCHAR) + ' đ' as Subtitle, 
        CreatedAt as Time 
      FROM Orders 
      ORDER BY Time DESC
    `;
    recentActivities = await pool.request().query(activitiesQuery);
  } catch(e) {
    console.warn('Could not fetch recent activities:', e.message);
  }

  const consReq = await pool.request().query("SELECT COUNT(*) as total, SUM(CASE WHEN Status='Pending' THEN 1 ELSE 0 END) as pending FROM ConsultationRequests");
  const suppReq = await pool.request().query("SELECT COUNT(*) as total, SUM(CASE WHEN Status='Open' THEN 1 ELSE 0 END) as pending FROM SupportTickets");
  const aiReq = await pool.request().query("SELECT COUNT(*) as total, SUM(CASE WHEN CAST(CreatedAt AS DATE) = CAST(GETDATE() AS DATE) THEN 1 ELSE 0 END) as today FROM AILogs");
  const archReq = await pool.request().query("SELECT COUNT(*) as total, SUM(CASE WHEN DATEDIFF(day, CreatedAt, GETDATE()) <= 7 THEN 1 ELSE 0 END) as recent FROM Users WHERE Role='Architect'");
  let artReq = { recordset: [{ total: 0, pending: 0 }] };
  try { artReq = await pool.request().query("SELECT COUNT(*) as total, SUM(CASE WHEN Status='Pending' THEN 1 ELSE 0 END) as pending FROM Articles"); } catch(e) {}
  const msgReq = await pool.request().query("SELECT COUNT(*) as unread FROM Messages WHERE IsRead = 0");

  return {
    stats: {
      users: usersCount.recordset[0].count,
      properties: propertiesCount.recordset[0].count,
      lands: landsCount.recordset[0].count,
      designs: designsCount.recordset[0].count,
      orders: ordersCount.recordset[0].count,
      revenue: rev.recordset[0].total,
      consultations: consReq.recordset[0].total || 0,
      consultationsPending: consReq.recordset[0].pending || 0,
      support: suppReq.recordset[0].total || 0,
      supportPending: suppReq.recordset[0].pending || 0,
      aiLogs: aiReq.recordset[0].total || 0,
      aiLogsToday: aiReq.recordset[0].today || 0,
      architects: archReq.recordset[0].total || 0,
      architectsRecent: archReq.recordset[0].recent || 0,
      articles: artReq.recordset[0].total || 0,
      articlesPending: artReq.recordset[0].pending || 0,
      unreadMessages: msgReq.recordset[0].unread || 0
    },
    activities: recentActivities.recordset.slice(0, 5)
  };
};

const getAdvancedReports = async () => {
  const pool = await getDb();
  
  const orderStatusRes = await pool.request().query(`
    SELECT OrderStatus as Status, COUNT(*) as Count 
    FROM Orders 
    GROUP BY OrderStatus
  `);
  
  const revenueRes = await pool.request().query(`
    SELECT TOP 7
      CONVERT(varchar, CreatedAt, 103) as DateStr,
      SUM(TotalAmount) as Revenue
    FROM Orders
    WHERE OrderStatus IN ('Paid', 'Completed')
    GROUP BY CONVERT(varchar, CreatedAt, 103), CAST(CreatedAt AS DATE)
    ORDER BY CAST(CreatedAt AS DATE) ASC
  `);


  const userRoleRes = await pool.request().query(`
    SELECT Role, COUNT(*) as Count
    FROM Users
    GROUP BY Role
  `);
  
  const topPropertiesRes = await pool.request().query(`
    SELECT TOP 5 
      p.PropertyId, p.Title, p.City, p.Price,
      ISNULL((SELECT TOP 1 ImageUrl FROM PropertyImages pi WHERE pi.PropertyId = p.PropertyId AND pi.IsPrimary = 1), 
             (SELECT TOP 1 ImageUrl FROM PropertyImages pi WHERE pi.PropertyId = p.PropertyId)) as ImageUrl
    FROM Properties p
    ORDER BY p.PropertyId DESC
  `);

  const recentConsultationsRes = await pool.request().query(`
    SELECT TOP 5
      c.RequestId, c.Notes, c.Status, c.CreatedAt,
      u.FullName, u.AvatarUrl
    FROM ConsultationRequests c
    LEFT JOIN Users u ON c.UserId = u.UserId
    ORDER BY c.CreatedAt DESC
  `);
  
  return {
    orderStatusData: orderStatusRes.recordset,
    revenueData: revenueRes.recordset,
    userRoleData: userRoleRes.recordset,
    topProperties: topPropertiesRes.recordset,
    recentConsultations: recentConsultationsRes.recordset
  };
};

module.exports = {
  getDashboardStats,
  getAdvancedReports
};

