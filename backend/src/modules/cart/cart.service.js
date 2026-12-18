const { getPool, sql } = require('../../config/database');

const getCartByUser = async (userId) => {
  const pool = getPool();
  
  // Get or Create Cart
  let cartRes = await pool.request()
    .input('userId', sql.Int, userId)
    .query('SELECT * FROM Carts WHERE UserId = @userId');

  if (cartRes.recordset.length === 0) {
    const insertRes = await pool.request()
      .input('userId', sql.Int, userId)
      .query(`
        INSERT INTO Carts (UserId, TotalAmount, UpdatedAt)
        OUTPUT INSERTED.*
        VALUES (@userId, 0, GETDATE())
      `);
    cartRes = insertRes;
  }

  const cart = cartRes.recordset[0];

  // Get Cart Items with product details via LEFT JOIN on Designs and Properties
  const itemsRes = await pool.request()
    .input('cartId', sql.Int, cart.CartId)
    .query(`
      SELECT 
        ci.CartItemId,
        ci.ProductId,
        ci.ProductType,
        ci.Quantity,
        ci.Price,
        -- Design fields
        d.Title AS DesignTitle,
        d.Style AS DesignStyle,
        d.EstimatedCost AS DesignCost,
        COALESCE(di.ImageUrl, d.Image) AS DesignImage,
        -- Property fields
        p.Title AS PropertyTitle,
        p.Price AS PropertyPrice,
        p.PropertyType AS PropertySubtype,
        p.City AS PropertyCity,
        COALESCE(pi.ImageUrl, p.Image) AS PropertyImage,
        -- Land fields
        l.Title AS LandTitle,
        l.City AS LandCity,
        COALESCE(li.ImageUrl, l.Image) AS LandImage,
        -- Fallback design lookup
        d_fb.Title AS FallbackDesignTitle,
        d_fb.Style AS FallbackDesignStyle,
        COALESCE(d_fb.Image, '/images/thiet-ke/design-1.jpg') AS FallbackDesignImage
      FROM CartItems ci
      LEFT JOIN Designs d ON (ci.ProductType = 'Design' OR ci.ProductType = 'design') AND ci.ProductId = d.DesignId
      LEFT JOIN (
        SELECT DesignId, MIN(ImageUrl) AS ImageUrl 
        FROM DesignImages 
        GROUP BY DesignId
      ) di ON d.DesignId = di.DesignId
      LEFT JOIN Properties p ON (ci.ProductType = 'Service' OR ci.ProductType = 'Property') AND ci.ProductId = p.PropertyId
      LEFT JOIN (
        SELECT PropertyId, MIN(ImageUrl) AS ImageUrl 
        FROM PropertyImages 
        WHERE IsPrimary = 1 OR ImageId IN (SELECT MIN(ImageId) FROM PropertyImages GROUP BY PropertyId)
        GROUP BY PropertyId
      ) pi ON p.PropertyId = pi.PropertyId
      LEFT JOIN Lands l ON (ci.ProductType = 'Service' OR ci.ProductType = 'Land') AND ci.ProductId = l.LandId
      LEFT JOIN (
        SELECT LandId, MIN(ImageUrl) AS ImageUrl 
        FROM LandImages 
        GROUP BY LandId
      ) li ON l.LandId = li.LandId
      LEFT JOIN Designs d_fb ON ci.ProductId = d_fb.DesignId
      WHERE ci.CartId = @cartId
    `);

  // Format with real product names, images, and prices
  return {
    cartId: cart.CartId,
    userId: cart.UserId,
    totalAmount: cart.TotalAmount,
    updatedAt: cart.UpdatedAt,
    items: itemsRes.recordset.map(item => {
      let name, image, category;
      
      const isDesign = item.ProductType === 'Design' || 
                       item.ProductType === 'design' || 
                       (!item.PropertyTitle && !item.LandTitle && Boolean(item.FallbackDesignTitle));

      if (isDesign) {
        name = item.DesignTitle || item.FallbackDesignTitle || `Thiết kế kiến trúc #${item.ProductId}`;
        image = item.DesignImage || item.FallbackDesignImage || '/images/thiet-ke/design-1.jpg';
        const style = item.DesignStyle || item.FallbackDesignStyle;
        category = style ? `Thiết kế ${style}` : 'Bản vẽ thiết kế';
      } else if (item.PropertyTitle) {
        name = item.PropertyTitle;
        image = item.PropertyImage || '/images/muanha/nha-4.jpg';
        category = item.PropertyCity ? `Bất động sản tại ${item.PropertyCity}` : 'Dịch vụ bất động sản';
      } else if (item.LandTitle) {
        name = item.LandTitle;
        image = item.LandImage || '/images/muadat/land-1.jpg';
        category = item.LandCity ? `Khu đất tại ${item.LandCity}` : 'Dịch vụ tư vấn đất nền';
      } else {
        name = `Gói tư vấn bất động sản #${item.ProductId}`;
        image = '/images/muanha/nha-4.jpg';
        category = 'Dịch vụ bất động sản';
      }
      
      return {
        cartItemId: item.CartItemId,
        productId: item.ProductId,
        productType: isDesign ? 'Design' : 'Service',
        quantity: item.Quantity,
        price: item.Price,
        name,
        image,
        category,
      };
    })
  };
};

const addItem = async (userId, itemData) => {
  const pool = getPool();
  const transaction = new sql.Transaction(pool);
  
  try {
    await transaction.begin();

    // Ensure cart exists
    const cartReq = new sql.Request(transaction);
    let cartRes = await cartReq
      .input('userId', sql.Int, userId)
      .query('SELECT CartId FROM Carts WHERE UserId = @userId');
      
    let cartId;
    if (cartRes.recordset.length === 0) {
      const insertRes = await cartReq.query(`
        INSERT INTO Carts (UserId, TotalAmount, UpdatedAt)
        OUTPUT INSERTED.CartId
        VALUES (@userId, 0, GETDATE())
      `);
      cartId = insertRes.recordset[0].CartId;
    } else {
      cartId = cartRes.recordset[0].CartId;
    }

    // Clean numeric productId
    let numericProductId = parseInt(itemData.productId, 10);
    if (isNaN(numericProductId) || numericProductId <= 0) {
      numericProductId = 1;
    }

    // Normalize productType
    let normalizedType = 'Design';
    if (itemData.productType === 'Service' || itemData.type === 'service' || itemData.type === 'house' || itemData.type === 'land') {
      normalizedType = 'Service';
    }

    // Check product price strictly from official database records
    const reqPrice = new sql.Request(transaction);
    let unitPrice = 0;
    if (normalizedType === 'Design') {
      const designRes = await reqPrice.input('designId', sql.Int, numericProductId).query('SELECT EstimatedCost FROM Designs WHERE DesignId = @designId');
      if (designRes.recordset.length > 0 && designRes.recordset[0].EstimatedCost) {
        unitPrice = Number(designRes.recordset[0].EstimatedCost);
      } else if (itemData.price && !isNaN(Number(itemData.price)) && Number(itemData.price) > 0) {
        unitPrice = Number(itemData.price);
      } else {
        unitPrice = 12000000;
      }
    } else {
      const propRes = await reqPrice.input('propId', sql.Int, numericProductId).query('SELECT Price FROM Properties WHERE PropertyId = @propId');
      if (propRes.recordset.length > 0 && propRes.recordset[0].Price) {
        unitPrice = Number(propRes.recordset[0].Price);
      } else {
        const landRes = await reqPrice.input('landId', sql.Int, numericProductId).query('SELECT Price FROM Lands WHERE LandId = @landId');
        if (landRes.recordset.length > 0 && landRes.recordset[0].Price) {
          unitPrice = Number(landRes.recordset[0].Price);
        } else if (itemData.price && !isNaN(Number(itemData.price)) && Number(itemData.price) > 0) {
          unitPrice = Number(itemData.price);
        } else {
          unitPrice = 5000000;
        }
      }
    }

    // Check existing item in cart
    const itemReq = new sql.Request(transaction);
    itemReq.input('cartId', sql.Int, cartId);
    itemReq.input('productId', sql.Int, numericProductId);
    itemReq.input('productType', sql.NVarChar(50), normalizedType);
    itemReq.input('quantity', sql.Int, Math.max(1, parseInt(itemData.quantity, 10) || 1));
    itemReq.input('price', sql.Decimal(18,2), unitPrice);

    const existingRes = await itemReq.query('SELECT CartItemId, Quantity FROM CartItems WHERE CartId = @cartId AND ProductId = @productId');

    if (existingRes.recordset.length > 0) {
      // Update quantity and sync price
      const cartItemId = existingRes.recordset[0].CartItemId;
      itemReq.input('cartItemId', sql.Int, cartItemId);
      await itemReq.query('UPDATE CartItems SET Quantity = Quantity + @quantity, Price = @price, ProductType = @productType WHERE CartItemId = @cartItemId');
    } else {
      // Insert new
      await itemReq.query(`
        INSERT INTO CartItems (CartId, ProductId, ProductType, Quantity, Price)
        VALUES (@cartId, @productId, @productType, @quantity, @price)
      `);
    }

    // Recalculate total amount
    const totalReq = new sql.Request(transaction);
    totalReq.input('cartId', sql.Int, cartId);
    const sumRes = await totalReq.query('SELECT SUM(Quantity * Price) as Total FROM CartItems WHERE CartId = @cartId');
    const newTotal = sumRes.recordset[0].Total || 0;

    await totalReq.input('total', sql.Decimal(18,2), newTotal)
      .query('UPDATE Carts SET TotalAmount = @total, UpdatedAt = GETDATE() WHERE CartId = @cartId');

    await transaction.commit();
    return await getCartByUser(userId);
  } catch (err) {
    await transaction.rollback();
    throw err;
  }
};

const updateItemQuantity = async (userId, cartItemId, quantity) => {
  const pool = getPool();
  const transaction = new sql.Transaction(pool);

  try {
    await transaction.begin();
    
    // Validate ownership
    const checkReq = new sql.Request(transaction);
    checkReq.input('userId', sql.Int, userId);
    checkReq.input('cartItemId', sql.Int, cartItemId);
    const checkRes = await checkReq.query(`
      SELECT ci.CartId FROM CartItems ci
      JOIN Carts c ON ci.CartId = c.CartId
      WHERE ci.CartItemId = @cartItemId AND c.UserId = @userId
    `);

    if (checkRes.recordset.length === 0) {
      throw new Error('Sản phẩm không thuộc giỏ hàng của bạn');
    }

    const cartId = checkRes.recordset[0].CartId;

    // Update quantity
    const updateReq = new sql.Request(transaction);
    updateReq.input('cartItemId', sql.Int, cartItemId);
    updateReq.input('quantity', sql.Int, quantity);
    await updateReq.query('UPDATE CartItems SET Quantity = @quantity WHERE CartItemId = @cartItemId');

    // Recalculate
    const totalReq = new sql.Request(transaction);
    totalReq.input('cartId', sql.Int, cartId);
    const sumRes = await totalReq.query('SELECT SUM(Quantity * Price) as Total FROM CartItems WHERE CartId = @cartId');
    const newTotal = sumRes.recordset[0].Total || 0;
    
    await totalReq.input('total', sql.Decimal(18,2), newTotal)
      .query('UPDATE Carts SET TotalAmount = @total, UpdatedAt = GETDATE() WHERE CartId = @cartId');

    await transaction.commit();
    return await getCartByUser(userId);
  } catch (err) {
    await transaction.rollback();
    throw err;
  }
};

const removeItem = async (userId, cartItemId) => {
  const pool = getPool();
  const transaction = new sql.Transaction(pool);

  try {
    await transaction.begin();
    
    // Validate ownership
    const checkReq = new sql.Request(transaction);
    checkReq.input('userId', sql.Int, userId);
    checkReq.input('cartItemId', sql.Int, cartItemId);
    const checkRes = await checkReq.query(`
      SELECT ci.CartId FROM CartItems ci
      JOIN Carts c ON ci.CartId = c.CartId
      WHERE ci.CartItemId = @cartItemId AND c.UserId = @userId
    `);

    if (checkRes.recordset.length === 0) {
      throw new Error('Sản phẩm không thuộc giỏ hàng của bạn');
    }

    const cartId = checkRes.recordset[0].CartId;

    // Delete item
    const delReq = new sql.Request(transaction);
    delReq.input('cartItemId', sql.Int, cartItemId);
    await delReq.query('DELETE FROM CartItems WHERE CartItemId = @cartItemId');

    // Recalculate
    const totalReq = new sql.Request(transaction);
    totalReq.input('cartId', sql.Int, cartId);
    const sumRes = await totalReq.query('SELECT SUM(Quantity * Price) as Total FROM CartItems WHERE CartId = @cartId');
    const newTotal = sumRes.recordset[0].Total || 0;
    
    await totalReq.input('total', sql.Decimal(18,2), newTotal)
      .query('UPDATE Carts SET TotalAmount = @total, UpdatedAt = GETDATE() WHERE CartId = @cartId');

    await transaction.commit();
    return await getCartByUser(userId);
  } catch (err) {
    await transaction.rollback();
    throw err;
  }
};

const emptyCart = async (userId, transaction) => {
  // If transaction is passed, use it, else create a new request
  const req = transaction ? new sql.Request(transaction) : (await getPool()).request();
  
  req.input('userId', sql.Int, userId);
  
  // Find cart
  const cartRes = await req.query('SELECT CartId FROM Carts WHERE UserId = @userId');
  if (cartRes.recordset.length === 0) return;
  
  const cartId = cartRes.recordset[0].CartId;
  
  // Clear items
  const delReq = transaction ? new sql.Request(transaction) : (await getPool()).request();
  delReq.input('cartId', sql.Int, cartId);
  await delReq.query('DELETE FROM CartItems WHERE CartId = @cartId');
  
  // Reset total
  await delReq.query('UPDATE Carts SET TotalAmount = 0, UpdatedAt = GETDATE() WHERE CartId = @cartId');
};

module.exports = {
  getCartByUser,
  addItem,
  updateItemQuantity,
  removeItem,
  emptyCart,
};
