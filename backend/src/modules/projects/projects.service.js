const { getPool, sql } = require('../../config/database');

const getMyProjects = async (userId) => {
  const pool = getPool();
  const res = await pool.request()
    .input('userId', sql.Int, userId)
    .query('SELECT * FROM Projects WHERE UserId = @userId ORDER BY CreatedAt DESC');
  return res.recordset;
};

const getProjectById = async (userId, projectId) => {
  const pool = getPool();
  const req = pool.request();
  req.input('userId', sql.Int, userId);
  req.input('projectId', sql.Int, projectId);

  const res = await req.query('SELECT * FROM Projects WHERE ProjectId = @projectId AND UserId = @userId');
  if (res.recordset.length === 0) throw new Error('Không tìm thấy dự án');
  
  const project = res.recordset[0];

  // Get Tasks
  const taskRes = await pool.request()
    .input('projectId', sql.Int, projectId)
    .query('SELECT * FROM Tasks WHERE ProjectId = @projectId ORDER BY DueDate ASC');
  
  project.tasks = taskRes.recordset;

  return project;
};

const createProject = async (userId, projectData) => {
  const pool = getPool();
  const req = pool.request();
  
  req.input('userId', sql.Int, userId);
  req.input('title', sql.NVarChar(255), projectData.title);
  req.input('description', sql.NVarChar(sql.MAX), projectData.description || '');
  req.input('status', sql.NVarChar(50), projectData.status || 'Planning');
  req.input('budget', sql.Decimal(18,2), projectData.budget || 0);

  const res = await req.query(`
    INSERT INTO Projects (UserId, Title, Description, Status, Budget, CreatedAt, UpdatedAt)
    OUTPUT INSERTED.*
    VALUES (@userId, @title, @description, @status, @budget, GETDATE(), GETDATE())
  `);

  return res.recordset[0];
};

const getAllProjectsAdmin = async (search, status) => {
  const pool = getPool();
  let query = `
    SELECT p.*, u.FullName as CustomerName, u.Email 
    FROM Projects p
    LEFT JOIN Users u ON p.UserId = u.UserId
    WHERE 1=1
  `;
  
  if (search) query += ` AND (p.Title LIKE N'%${search}%' OR u.FullName LIKE N'%${search}%')`;
  if (status && status !== 'All') query += ` AND p.Status = '${status}'`;
  
  query += ` ORDER BY p.CreatedAt DESC`;
  
  const result = await pool.request().query(query);
  return result.recordset;
};

const changeProjectStatusAdmin = async (id, status) => {
  const pool = getPool();
  await pool.request()
    .input('Id', sql.Int, id)
    .input('Status', sql.NVarChar, status)
    .query('UPDATE Projects SET Status = @Status, UpdatedAt = GETDATE() WHERE ProjectId = @Id');
};

const deleteProjectAdmin = async (id) => {
  const pool = getPool();
  await pool.request()
    .input('Id', sql.Int, id)
    .query('DELETE FROM Tasks WHERE ProjectId = @Id; DELETE FROM Projects WHERE ProjectId = @Id;');
};

module.exports = {
  getMyProjects,
  getProjectById,
  createProject,
  getAllProjectsAdmin,
  changeProjectStatusAdmin,
  deleteProjectAdmin
};
