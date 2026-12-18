const { getDb } = require('../../config/database');
const sql = require('mssql');

const getAllArticles = async (category, search, page = 1, limit = 10) => {
  const pool = await getDb();
  let query = `
    SELECT a.*, u.FullName as AuthorName, u.AvatarUrl as AuthorAvatar
    FROM Articles a
    LEFT JOIN Users u ON a.AuthorId = u.UserId
    WHERE 1=1
  `;
  const req = pool.request();

  if (category && category !== 'Tất cả') {
    req.input('cat', sql.NVarChar, category);
    query += ` AND a.Category = @cat`;
  }
  if (search) {
    req.input('search', sql.NVarChar, `%${search}%`);
    query += ` AND (a.Title LIKE @search OR a.Content LIKE @search)`;
  }

  query += ` ORDER BY a.CreatedAt DESC`;
  const res = await req.query(query);
  return res.recordset;
};

const getArticleById = async (id) => {
  const pool = await getDb();
  const req = pool.request().input('id', sql.Int, id);
  
  // Increment view count
  await req.query('UPDATE Articles SET ViewCount = ViewCount + 1 WHERE ArticleId = @id');

  const res = await pool.request()
    .input('id', sql.Int, id)
    .query(`
      SELECT a.*, u.FullName as AuthorName, u.AvatarUrl as AuthorAvatar
      FROM Articles a
      LEFT JOIN Users u ON a.AuthorId = u.UserId
      WHERE a.ArticleId = @id
    `);

  if (res.recordset.length === 0) throw new Error('Bài viết không tồn tại');
  return res.recordset[0];
};

const getAllArticlesAdmin = async (search, status, category) => {
  const pool = await getDb();
  let query = `
    SELECT a.*, u.FullName as AuthorName, u.AvatarUrl as AuthorAvatar, u.Email as AuthorEmail
    FROM Articles a
    LEFT JOIN Users u ON a.AuthorId = u.UserId
    WHERE 1=1
  `;
  const req = pool.request();

  if (search) {
    req.input('search', sql.NVarChar, `%${search}%`);
    query += ` AND (a.Title LIKE @search OR a.Content LIKE @search OR u.FullName LIKE @search)`;
  }
  if (status && status !== 'All') {
    req.input('status', sql.NVarChar, status);
    query += ` AND a.Status = @status`;
  }
  if (category && category !== 'All') {
    req.input('cat', sql.NVarChar, category);
    query += ` AND a.Category = @cat`;
  }

  query += ` ORDER BY a.CreatedAt DESC`;
  const res = await req.query(query);
  return res.recordset;
};

const createArticleAdmin = async (authorId, articleData) => {
  const pool = await getDb();
  const { title, content, category, tags, thumbnailUrl, status = 'Published' } = articleData;

  const res = await pool.request()
    .input('authorId', sql.Int, authorId || 1)
    .input('title', sql.NVarChar, title)
    .input('content', sql.NVarChar(sql.MAX), content || '')
    .input('category', sql.NVarChar, category || 'Tin tức')
    .input('tags', sql.NVarChar, tags || '')
    .input('thumb', sql.NVarChar, thumbnailUrl || '/images/News/featured-article.png')
    .input('status', sql.NVarChar, status)
    .query(`
      INSERT INTO Articles (AuthorId, Title, Content, Category, Tags, ThumbnailUrl, ViewCount, Status, CreatedAt)
      OUTPUT INSERTED.ArticleId
      VALUES (@authorId, @title, @content, @category, @tags, @thumb, 0, @status, GETDATE())
    `);

  return res.recordset[0];
};

const updateArticleAdmin = async (id, articleData) => {
  const pool = await getDb();
  const { title, content, category, tags, thumbnailUrl, status } = articleData;

  await pool.request()
    .input('id', sql.Int, id)
    .input('title', sql.NVarChar, title)
    .input('content', sql.NVarChar(sql.MAX), content || '')
    .input('category', sql.NVarChar, category || 'Tin tức')
    .input('tags', sql.NVarChar, tags || '')
    .input('thumb', sql.NVarChar, thumbnailUrl || '')
    .input('status', sql.NVarChar, status || 'Published')
    .query(`
      UPDATE Articles
      SET Title = @title,
          Content = @content,
          Category = @category,
          Tags = @tags,
          ThumbnailUrl = CASE WHEN @thumb <> '' THEN @thumb ELSE ThumbnailUrl END,
          Status = @status
      WHERE ArticleId = @id
    `);
};

const changeArticleStatusAdmin = async (id, status) => {
  const pool = await getDb();
  await pool.request()
    .input('id', sql.Int, id)
    .input('status', sql.NVarChar, status)
    .query('UPDATE Articles SET Status = @status WHERE ArticleId = @id');
};

const deleteArticleAdmin = async (id) => {
  const pool = await getDb();
  await pool.request()
    .input('id', sql.Int, id)
    .query('DELETE FROM Articles WHERE ArticleId = @id');
};

module.exports = {
  getAllArticles,
  getArticleById,
  getAllArticlesAdmin,
  createArticleAdmin,
  updateArticleAdmin,
  changeArticleStatusAdmin,
  deleteArticleAdmin
};
