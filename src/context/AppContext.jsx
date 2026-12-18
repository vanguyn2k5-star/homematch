import React, { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  // --- AUTH STATE ---
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('hm_user');
    if (saved) {
      const parsedUser = JSON.parse(saved);
      if (!parsedUser.avatar) {
        const randomInitial = Math.floor(Math.random() * 10) + 1;
        parsedUser.avatar = `/avatars/anime_${randomInitial}.jpg`;
        localStorage.setItem('hm_user', JSON.stringify(parsedUser));
      }
      return parsedUser;
    } else {
      const randomInitial = Math.floor(Math.random() * 10) + 1;
      return { 
        name: 'Nguyễn Văn An', 
        email: 'annguyen@gmail.com', 
        phone: '0901 234 567', 
        location: 'Thành phố Hồ Chí Minh, Việt Nam',
        avatar: `/avatars/anime_${randomInitial}.jpg`
      };
    }
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('hm_token');
      if (token) {
        try {
          const res = await fetch('http://localhost:5000/api/v1/users/profile', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            const profile = data.data;
            const updatedUser = {
              ...profile,
              name: profile.FullName || profile.name,
              email: profile.Email || profile.email,
              phone: profile.Phone || profile.phone,
              avatar: profile.AvatarUrl ? `http://localhost:5000${profile.AvatarUrl}` : user?.avatar
            };
            updateUser(updatedUser);

            // Kết nối Socket.io
            const newSocket = io('http://localhost:5000');
            newSocket.on('connect', () => {
              newSocket.emit('join_user_room', profile.UserId || profile.id);
            });

            newSocket.on('new_notification', (notif) => {
              addNotification({
                id: notif.NotificationId,
                title: notif.Title,
                message: notif.Message,
                type: 'system',
                time: notif.CreatedAt,
                badgeType: 'blue'
              });
            });

            // Clean up old socket connection if any
            return () => newSocket.close();
          }
        } catch (error) {
          console.error('Failed to fetch profile', error);
        }
      }
    };
    fetchProfile();
  }, []);

  const login = (userData) => {
    const avatarToUse = userData.avatar || `/avatars/anime_${Math.floor(Math.random() * 10) + 1}.jpg`;
    const userWithAvatar = { ...userData, avatar: avatarToUse };
    setUser(userWithAvatar);
    localStorage.setItem('hm_user', JSON.stringify(userWithAvatar));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hm_user');
    localStorage.removeItem('hm_token');
  };

  const updateUser = (updates) => {
    setUser(prev => {
      const updated = { ...prev, ...updates };
      localStorage.setItem('hm_user', JSON.stringify(updated));
      return updated;
    });
  };

  // --- THEME STATE ---
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('hm_theme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('hm_theme', theme);
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else if (theme === 'light') {
      document.body.classList.remove('dark-mode');
    } else {
      // System
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add('dark-mode');
      } else {
        document.body.classList.remove('dark-mode');
      }
    }
  }, [theme]);

  // --- CART STATE ---
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('hm_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [isCartLoaded, setIsCartLoaded] = useState(false);

  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem('hm_token');
      if (token) {
        try {
          const res = await fetch('http://localhost:5000/api/v1/cart', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            // Backend returns real items with name, image, category, price, quantity
            const backendItems = data.data?.items || [];
            if (backendItems.length > 0) {
              const frontendCart = backendItems.map(i => ({
                id: i.productId,
                cartItemId: i.cartItemId,
                name: i.name || (i.productType === 'Design' ? `Thiết kế kiến trúc #${i.productId}` : `Dịch vụ #${i.productId}`),
                category: i.category || (i.productType === 'Design' ? 'Thiết kế kiến trúc' : 'Dịch vụ bất động sản'),
                price: Number(i.price) || 0,
                quantity: i.quantity || 1,
                image: i.image || '/images/thiet-ke/design-1.jpg',
                type: i.productType
              }));
              setCart(frontendCart);
              localStorage.setItem('hm_cart', JSON.stringify(frontendCart));
            } else {
              // If backend cart is empty, check if we have local items to sync to backend
              const saved = localStorage.getItem('hm_cart');
              const localItems = saved ? JSON.parse(saved) : [];
              if (localItems.length > 0) {
                for (const item of localItems) {
                  try {
                    await fetch('http://localhost:5000/api/v1/cart/items', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                      },
                      body: JSON.stringify({
                        productId: item.id || item.productId || 1,
                        productType: item.type === 'Design' || item.productType === 'Design' ? 'Design' : 'Service',
                        quantity: item.quantity || 1,
                        price: item.price
                      })
                    });
                  } catch (syncErr) {
                    console.error('Failed to sync local cart item to backend:', syncErr);
                  }
                }
              }
            }
          }
        } catch (err) {
          console.error('Fetch cart error:', err);
        } finally {
          setIsCartLoaded(true);
        }
      } else {
        const saved = localStorage.getItem('hm_cart');
        if (saved) setCart(JSON.parse(saved));
        setIsCartLoaded(true);
      }
    };
    fetchCart();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('hm_cart', JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  const addToCart = async (item) => {
    const token = localStorage.getItem('hm_token');
    const isDesign = item.productType === 'Design' || item.type === 'design' || (item.category && item.category.toLowerCase().includes('thiết kế'));
    const resolvedProductId = item.productId || (typeof item.id === 'number' ? item.id : parseInt(item.id, 10)) || 1;
    const resolvedPrice = item.price !== undefined ? Number(item.price) : 799000;

    if (token) {
      try {
        const res = await fetch('http://localhost:5000/api/v1/cart/items', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            productId: resolvedProductId,
            productType: isDesign ? 'Design' : 'Service',
            quantity: item.quantity || 1,
            price: resolvedPrice,
            name: item.name,
            image: item.image,
            category: item.category,
            type: isDesign ? 'design' : 'service'
          })
        });
        if (res.ok) {
          const data = await res.json();
          // Update cart from backend response with real product metadata
          const backendItems = data.data?.items || [];
          const frontendCart = backendItems.map(i => ({
            id: i.productId,
            cartItemId: i.cartItemId,
            name: i.name || item.name || (i.productType === 'Design' ? `Thiết kế kiến trúc #${i.productId}` : `Dịch vụ #${i.productId}`),
            category: i.category || item.category || (i.productType === 'Design' ? 'Thiết kế kiến trúc' : 'Dịch vụ bất động sản'),
            price: Number(i.price) || resolvedPrice,
            quantity: i.quantity,
            image: i.image || item.image || '/images/thiet-ke/design-1.jpg',
            type: i.productType
          }));
          setCart(frontendCart);
          return;
        }
      } catch (err) {
        console.error('Error adding to cart on backend:', err);
      }
    }
    
    // Fallback local cart handling
    setCart(prev => {
      const existing = prev.find(i => i.id === resolvedProductId || i.id === item.id);
      if (existing) {
        return prev.map(i => (i.id === resolvedProductId || i.id === item.id) ? { 
          ...i, 
          quantity: i.quantity + (item.quantity || 1),
          price: resolvedPrice,
          name: item.name || i.name,
          image: item.image || i.image,
          category: item.category || i.category
        } : i);
      }
      return [...prev, { 
        ...item, 
        id: resolvedProductId,
        name: item.name || `Thiết kế #${resolvedProductId}`,
        price: resolvedPrice,
        quantity: item.quantity || 1,
        image: item.image || '/images/thiet-ke/design-1.jpg',
        category: item.category || 'Bản vẽ thiết kế'
      }];
    });
  };

  const removeFromCart = async (id) => {
    const token = localStorage.getItem('hm_token');
    const item = cart.find(i => i.id === id);
    if (token && item && item.cartItemId) {
      try {
        const res = await fetch(`http://localhost:5000/api/v1/cart/items/${item.cartItemId}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          if (data.data?.items) {
            const frontendCart = data.data.items.map(i => ({
              id: i.productId,
              cartItemId: i.cartItemId,
              name: i.name,
              category: i.category,
              price: Number(i.price),
              quantity: i.quantity,
              image: i.image || '/images/thiet-ke/design-1.jpg',
              type: i.productType
            }));
            setCart(frontendCart);
            return;
          }
        }
      } catch (err) {}
    }
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateCartQuantity = async (id, quantity) => {
    const token = localStorage.getItem('hm_token');
    const item = cart.find(i => i.id === id);
    if (token && item && item.cartItemId) {
      try {
        const res = await fetch(`http://localhost:5000/api/v1/cart/items/${item.cartItemId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ quantity })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.data?.items) {
            const frontendCart = data.data.items.map(i => ({
              id: i.productId,
              cartItemId: i.cartItemId,
              name: i.name,
              category: i.category,
              price: Number(i.price),
              quantity: i.quantity,
              image: i.image || '/images/thiet-ke/design-1.jpg',
              type: i.productType
            }));
            setCart(frontendCart);
            return;
          }
        }
      } catch (err) {}
    }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
  };

  const clearCart = () => {
    setCart([]);
    try {
      localStorage.removeItem('hm_cart');
      localStorage.removeItem('hm_cart_selected');
    } catch(e) {}
  };

  const [selectedCartItemIds, setSelectedCartItemIds] = useState(() => {
    const saved = localStorage.getItem('hm_cart_selected');
    // Default to empty array if no saved state. CartMain will handle auto-select if needed.
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('hm_cart_selected', JSON.stringify(selectedCartItemIds));
  }, [selectedCartItemIds]);

  // --- ORDERS STATE ---
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('hm_token');
      if (token) {
        try {
          // This should fetch from the order history API (which we may need to create if it doesn't exist, but we assume it does under /api/v1/orders)
          const res = await fetch('http://localhost:5000/api/v1/orders/my-orders', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            const frontendOrders = data.data.map(o => ({
              id: o.OrderId.toString(),
              orderId: o.OrderId,
              date: new Date(o.CreatedAt).toLocaleDateString('vi-VN'),
              status: o.Status === 'Pending' ? 'Đang xử lý' : o.Status,
              totalAmount: new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(o.TotalAmount),
              items: [], // we would populate items here if API returns it
              paymentMethod: o.PaymentMethod
            }));
            setOrders(frontendOrders);
          }
        } catch (err) {}
      } else {
        const saved = localStorage.getItem('hm_orders');
        if (saved) setOrders(JSON.parse(saved));
      }
    };
    fetchOrders();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('hm_token');
    if (!token) {
      localStorage.setItem('hm_orders', JSON.stringify(orders));
    }
  }, [orders]);

  const addOrder = (order) => {
    setOrders(prev => [order, ...prev]);
  };

  // --- FAVORITES STATE ---
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('hm_favorites');
    let parsed = saved ? JSON.parse(saved) : [];
    
    // Fix image for existing mock data in user's localStorage
    parsed = parsed.map(item => {
      if (item.id === 'h1' && item.image && item.image.includes('unsplash')) {
        return { ...item, image: '/images/trang-chu/modern-house-024.jpg' };
      }
      return item;
    });

    if (parsed.length === 0) {
      // Return mock data so the Favorites page has something to interact with
      return [
        { id: 'h1', type: 'house', title: 'Nhà phố 3 tầng hiện đại', location: 'Quận 9, TP. Hồ Chí Minh', size: '5x20m', price: '5.850.000.000đ', oldPrice: '6.500.000.000đ', discount: '-10%', image: '/images/trang-chu/modern-house-024.jpg', url: '/chi-tiet-nha/1', createdAt: new Date().toISOString() },
        { id: 'h2', type: 'house', title: 'Biệt thự vườn mái Nhật', location: 'Thủ Đức, TP. Hồ Chí Minh', size: '12x25m', price: '12.800.000.000đ', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400', url: '/chi-tiet-nha/2', createdAt: new Date(Date.now() - 86400000).toISOString() },
        { id: 'l1', type: 'land', title: 'Đất thổ cư đường 12m', location: 'Long An', size: '10x20m - 200m²', price: '1.850.000.000đ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=400', url: '/mua-dat/1', createdAt: new Date(Date.now() - 172800000).toISOString() },
        { id: 'l2', type: 'land', title: 'Đất nền khu dân cư', location: 'Nhơn Trạch, Đồng Nai', size: '25x40m - 1000m²', price: '4.800.000.000đ', image: 'https://images.unsplash.com/photo-1629196914207-6b0800bba9ee?auto=format&fit=crop&q=80&w=400', url: '/mua-dat/2', createdAt: new Date(Date.now() - 259200000).toISOString() },
        { id: 'd1', type: 'design', title: 'Thiết kế nhà phố 3 tầng', style: 'Hiện đại', size: '5x20m', price: '12.000.000đ', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400', url: '/thiet-ke/1', createdAt: new Date(Date.now() - 345600000).toISOString() },
        { id: 'arc_003', type: 'architect', name: 'KTS. Nguyễn Hoàng Nam', verified: true, rating: 4.9, reviews: 156, projects: 150, experience: '10 năm kinh nghiệm', image: '/avatars/arch3.png', url: '/kien-truc-su/arc_003', createdAt: new Date().toISOString() },
      ];
    }
    return parsed;
  });

  useEffect(() => {
    localStorage.setItem('hm_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Migration for old mock data (force update KTS Nguyễn Hoàng Nam)
  useEffect(() => {
    const hasOldData = favorites.some(f => f.id === 'a1' && f.type === 'architect');
    if (hasOldData) {
      setFavorites(prev => prev.map(f => {
        if (f.id === 'a1' && f.type === 'architect') {
          return {
            ...f,
            id: 'arc_003',
            name: 'KTS. Nguyễn Hoàng Nam',
            image: '/avatars/arch3.png',
            experience: '10 năm kinh nghiệm',
            projects: 150,
            url: '/kien-truc-su/arc_003'
          };
        }
        return f;
      }));
    }
  }, []);

  const toggleFavorite = (item) => {
    setFavorites(prev => {
      const isFav = prev.some(f => f.id === item.id);
      if (isFav) return prev.filter(f => f.id !== item.id);
      return [...prev, { ...item, createdAt: new Date().toISOString() }];
    });
  };

  const removeFavorite = (id) => setFavorites(prev => prev.filter(f => f.id !== id));
  const clearFavorites = () => setFavorites([]);

  const isFavorite = (id) => favorites.some(f => f.id === id);

  // --- RECENTLY VIEWED STATE ---
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = localStorage.getItem('hm_recently_viewed');
    let parsed = saved ? JSON.parse(saved) : [];
    
    // Fix image for existing mock data in user's localStorage
    parsed = parsed.map(item => {
      if (item.id === 'h1' && item.image && item.image.includes('unsplash')) {
        return { ...item, image: '/images/trang-chu/modern-house-024.jpg' };
      }
      return item;
    });

    if (parsed.length === 0) {
      // Mock data for Recently Viewed
      return [
        { id: 'h1', type: 'house', title: 'Nhà phố 3 tầng hiện đại', location: 'Quận 9, TP. Hồ Chí Minh', size: '5x20m', price: '5.850.000.000đ', oldPrice: '6.500.000.000đ', discount: '-10%', image: '/images/trang-chu/modern-house-024.jpg', url: '/chi-tiet-nha/1', viewedAt: new Date(Date.now() - 600000).toISOString() },
        { id: 'd1', type: 'design', title: 'Thiết kế nhà phố 3 tầng', style: 'Hiện đại', size: '5x20m', price: '12.000.000đ', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400', url: '/thiet-ke/1', viewedAt: new Date(Date.now() - 3600000).toISOString() },
        { id: 'arc_002', type: 'architect', name: 'KTS. Lê Hoàng Nam', verified: true, rating: 4.8, reviews: 96, projects: 95, experience: '7 năm kinh nghiệm', image: '/avatars/arch2.png', url: '/kien-truc-su/arc_002', viewedAt: new Date(Date.now() - 7200000).toISOString() },
      ];
    }
    return parsed;
  });

  useEffect(() => {
    localStorage.setItem('hm_recently_viewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const addRecentlyViewed = (item) => {
    setRecentlyViewed(prev => {
      // Remove if already exists, then add to top
      const filtered = prev.filter(i => i.id !== item.id);
      return [{ ...item, viewedAt: new Date().toISOString() }, ...filtered].slice(0, 50); // Keep max 50 items
    });
  };

  const removeRecentlyViewed = (id) => setRecentlyViewed(prev => prev.filter(i => i.id !== id));
  const clearRecentlyViewed = () => setRecentlyViewed([]);

  // --- COMPARE STATE ---
  const [compareList, setCompareList] = useState(() => {
    const saved = localStorage.getItem('hm_compare');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure it's an array of IDs, mapping existing objects if needed
        return parsed.map(item => typeof item === 'object' && item !== null ? item.id : item);
      } catch(e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('hm_compare', JSON.stringify(compareList));
  }, [compareList]);

  const addToCompare = (item) => {
    setCompareList(prev => {
      if (prev.length >= 4) return prev; // Max 4 items
      const id = typeof item === 'object' && item !== null ? item.id : item;
      if (prev.includes(id)) return prev;
      return [...prev, id];
    });
  };

  const removeFromCompare = (id) => {
    setCompareList(prev => prev.filter(cId => cId !== id));
  };

  const clearCompare = () => setCompareList([]);
  
  const isCompared = (id) => compareList.includes(id);

  // --- SAVED SEARCHES STATE ---
  const [savedSearches, setSavedSearches] = useState(() => {
    const saved = localStorage.getItem('hm_saved_searches');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('hm_saved_searches', JSON.stringify(savedSearches));
  }, [savedSearches]);

  const addSavedSearch = (searchData) => {
    setSavedSearches(prev => [searchData, ...prev]);
  };

  // --- NOTIFICATIONS STATE ---
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifs = async () => {
      const token = localStorage.getItem('hm_token');
      if (token) {
        try {
          const res = await fetch('http://localhost:5000/api/v1/notifications', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            const frontendNotifs = data.data.map(n => ({
              id: n.NotificationId,
              title: n.Title,
              message: n.Message,
              type: 'system',
              time: n.CreatedAt,
              read: n.IsRead,
              badgeType: n.IsRead ? 'gray' : 'blue'
            }));
            setNotifications(frontendNotifs);
          }
        } catch (err) {}
      } else {
        const saved = localStorage.getItem('hm_notifications');
        if (saved) setNotifications(JSON.parse(saved));
      }
    };
    fetchNotifs();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('hm_token');
    if (!token) {
      localStorage.setItem('hm_notifications', JSON.stringify(notifications));
    }
  }, [notifications]);

  const addNotification = (notif) => {
    const newNotif = {
      ...notif,
      id: notif.id || `notif_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      time: notif.time || new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
    return newNotif;
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const [notifCategory, setNotifCategory] = useState('Tất cả');
  const [notifFilter, setNotifFilter] = useState('Mới nhất');

  // --- MY HOMES STATE ---
  const [myHomes, setMyHomes] = useState([]);

  useEffect(() => {
    const fetchHomes = async () => {
      const token = localStorage.getItem('hm_token');
      if (token) {
        try {
          const res = await fetch('http://localhost:5000/api/v1/homes', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            const formatted = data.data.map(h => ({
              id: h.HomeId,
              name: h.Name,
              address: h.Address,
              propertyType: h.PropertyType,
              purchasePrice: h.PurchasePrice,
              createdAt: h.CreatedAt
            }));
            setMyHomes(formatted);
          }
        } catch (err) {}
      } else {
        const saved = localStorage.getItem('hm_my_homes');
        if (saved) setMyHomes(JSON.parse(saved));
      }
    };
    fetchHomes();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('hm_token');
    if (!token) {
      localStorage.setItem('hm_my_homes', JSON.stringify(myHomes));
    }
  }, [myHomes]);

  const addMyHome = async (home) => {
    const newHome = {
      ...home,
      id: home.id || `home_${Date.now()}_temp`,
      createdAt: new Date().toISOString()
    };
    setMyHomes(prev => [newHome, ...prev]);

    const token = localStorage.getItem('hm_token');
    if (token) {
      try {
        const res = await fetch('http://localhost:5000/api/v1/homes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({ name: home.name, address: home.address || '', propertyType: home.propertyType || 'House', purchasePrice: 0 })
        });
        if (res.ok) {
          const data = await res.json();
          // Update the temp id with real id
          setMyHomes(prev => prev.map(h => h.id === newHome.id ? { ...h, id: data.data.HomeId } : h));
          return data.data;
        }
      } catch (err) {}
    }
    return newHome;
  };

  const updateMyHome = (homeId, updates) => {
    setMyHomes(prev => prev.map(h => h.id === homeId ? { ...h, ...updates, updatedAt: new Date().toISOString() } : h));
  };

  const removeMyHome = (homeId) => {
    setMyHomes(prev => prev.filter(h => h.id !== homeId));
  };

  // --- MY PROJECTS STATE ---
  const [myProjects, setMyProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      const token = localStorage.getItem('hm_token');
      if (token) {
        try {
          const res = await fetch('http://localhost:5000/api/v1/projects', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            const formatted = data.data.map(p => ({
              id: p.ProjectId,
              name: p.Title,
              description: p.Description,
              status: p.Status,
              budget: p.Budget,
              createdAt: p.CreatedAt
            }));
            setMyProjects(formatted);
          }
        } catch (err) {}
      } else {
        const saved = localStorage.getItem('hm_my_projects');
        if (saved) setMyProjects(JSON.parse(saved));
      }
    };
    fetchProjects();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('hm_token');
    if (!token) {
      localStorage.setItem('hm_my_projects', JSON.stringify(myProjects));
    }
  }, [myProjects]);

  const addMyProject = async (project) => {
    const newProject = {
      ...project,
      id: project.id || `proj_${Date.now()}_temp`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setMyProjects(prev => [newProject, ...prev]);

    const token = localStorage.getItem('hm_token');
    if (token) {
      try {
        const res = await fetch('http://localhost:5000/api/v1/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({ title: project.name, description: '', status: project.status || 'Planning', budget: 0 })
        });
        if (res.ok) {
          const data = await res.json();
          setMyProjects(prev => prev.map(p => p.id === newProject.id ? { ...p, id: data.data.ProjectId } : p));
          return data.data;
        }
      } catch (err) {}
    }
    return newProject;
  };

  const updateMyProject = (id, updates) => {
    setMyProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p));
  };

  const removeMyProject = (id) => {
    setMyProjects(prev => prev.filter(p => p.id !== id));
  };

  const value = {
    user, login, logout, updateUser,
    theme, setTheme,
    cart, isCartLoaded, addToCart, removeFromCart, updateCartQuantity, clearCart,
    selectedCartItemIds, setSelectedCartItemIds,
    orders, addOrder,
    favorites, toggleFavorite, removeFavorite, clearFavorites, isFavorite,
    recentlyViewed, addRecentlyViewed, removeRecentlyViewed, clearRecentlyViewed,
    compareList, addToCompare, removeFromCompare, clearCompare, isCompared,
    savedSearches, addSavedSearch,
    notifications, setNotifications, addNotification, markNotificationRead, markAllNotificationsRead, deleteNotification, unreadNotifications,
    notifCategory, setNotifCategory, notifFilter, setNotifFilter,
    myHomes, addMyHome, updateMyHome, removeMyHome,
    myProjects, addMyProject, updateMyProject, removeMyProject
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
