const { getPool, sql } = require('../../config/database');

const runSourceQuery = async (pool, query, userId) => {
  try {
    return await pool.request().input('UserId', sql.Int, userId).query(query);
  } catch (error) {
    // Optional modules or older databases must not make the journey unavailable.
    return { recordset: [] };
  }
};

const getMyJourney = async (userId, options = {}) => {
  const pool = getPool();
  const page = Math.max(1, options.page || 1);
  const pageSize = Math.min(100, Math.max(1, options.pageSize || 20));

  const [milestones, projects, consultations, orders, favorites, follows] = await Promise.all([
    runSourceQuery(pool, `
      SELECT JourneyId AS EventId, 'milestone' AS EventType, MilestoneName AS Title,
             Description, Status, NULL AS EntityId, CreatedAt AS EventDate
      FROM MyJourney WHERE UserId = @UserId
    `, userId),
    runSourceQuery(pool, `
      SELECT ProjectId AS EntityId, 'project' AS EventType, Title,
             Description, Status, ProjectId AS RelatedId, CreatedAt AS EventDate
      FROM Projects WHERE UserId = @UserId
    `, userId),
    runSourceQuery(pool, `
      SELECT c.RequestId AS EntityId, 'consultation' AS EventType,
             CASE WHEN c.PropertyId IS NOT NULL THEN CONCAT(N'Tư vấn bất động sản #', c.PropertyId)
                  WHEN c.DesignId IS NOT NULL THEN CONCAT(N'Tư vấn thiết kế #', c.DesignId)
                  ELSE N'Yêu cầu tư vấn' END AS Title,
             c.Notes AS Description, c.Status, COALESCE(c.PropertyId, c.DesignId) AS RelatedId,
             c.CreatedAt AS EventDate
      FROM ConsultationRequests c WHERE c.UserId = @UserId
    `, userId),
    runSourceQuery(pool, `
      SELECT OrderId AS EntityId, 'order' AS EventType,
             CONCAT(N'Đơn hàng #', OrderId) AS Title, NULL AS Description,
             OrderStatus AS Status, OrderId AS RelatedId, CreatedAt AS EventDate
      FROM Orders WHERE UserId = @UserId
    `, userId),
    runSourceQuery(pool, `
      SELECT f.FavoriteId AS EntityId, CASE WHEN f.PropertyId IS NOT NULL THEN 'property' ELSE 'design' END AS EventType,
             CASE WHEN f.PropertyId IS NOT NULL THEN p.Title ELSE d.Title END AS Title,
             NULL AS Description, 'Completed' AS Status,
             COALESCE(f.PropertyId, f.DesignId) AS RelatedId, f.CreatedAt AS EventDate
      FROM Favorites f
      LEFT JOIN Properties p ON p.PropertyId = f.PropertyId
      LEFT JOIN Designs d ON d.DesignId = f.DesignId
      WHERE f.UserId = @UserId AND (f.PropertyId IS NOT NULL OR f.DesignId IS NOT NULL)
    `, userId),
    runSourceQuery(pool, `
      SELECT af.FollowId AS EntityId, 'architect' AS EventType,
             CONCAT(N'Theo dõi ', a.FullName) AS Title, NULL AS Description,
             'Completed' AS Status, a.UserId AS RelatedId, af.CreatedAt AS EventDate
      FROM ArchitectFollows af
      INNER JOIN Users a ON a.UserId = af.ArchitectId
      WHERE af.UserId = @UserId
    `, userId)
  ]);

  const allEvents = [milestones, projects, consultations, orders, favorites, follows]
    .flatMap(result => result.recordset)
    .map(event => ({
      eventId: event.EventId,
      type: event.EventType,
      title: event.Title,
      description: event.Description,
      status: event.Status,
      entityId: event.RelatedId || event.EntityId,
      occurredAt: event.EventDate
    }))
    .filter(event => event.title && event.occurredAt)
    .sort((left, right) => new Date(right.occurredAt) - new Date(left.occurredAt));

  const filteredEvents = options.type ? allEvents.filter(event => event.type === options.type) : allEvents;
  const start = (page - 1) * pageSize;
  const events = filteredEvents.slice(start, start + pageSize);
  const projectsData = projects.recordset;
  const ordersData = orders.recordset;

  return {
    events,
    summary: {
      totalActivities: filteredEvents.length,
      savedItems: favorites.recordset.length,
      consultations: consultations.recordset.length,
      followedArchitects: follows.recordset.length,
      activeProjects: projectsData.filter(project => project.Status === 'InProgress').length,
      completedOrders: ordersData.filter(order => order.OrderStatus === 'Completed').length,
      completedSteps: milestones.recordset.filter(item => item.Status === 'Completed').length
    },
    nextAction: getNextAction(consultations.recordset, ordersData, projectsData),
    pagination: {
      page,
      pageSize,
      total: filteredEvents.length,
      hasMore: start + pageSize < filteredEvents.length
    }
  };
};

const getNextAction = (consultations, orders, projects) => {
  const pendingConsultation = consultations.find(item => ['Pending', 'Approved'].includes(item.Status));
  if (pendingConsultation) return { type: 'consultation', title: 'Theo dõi yêu cầu tư vấn', entityId: pendingConsultation.RequestId };
  const pendingOrder = orders.find(item => item.OrderStatus === 'PendingPayment');
  if (pendingOrder) return { type: 'order', title: 'Hoàn tất thanh toán đơn hàng', entityId: pendingOrder.OrderId };
  const activeProject = projects.find(item => item.Status === 'InProgress');
  if (activeProject) return { type: 'project', title: 'Xem tiến độ dự án', entityId: activeProject.ProjectId };
  return null;
};

module.exports = { getMyJourney };