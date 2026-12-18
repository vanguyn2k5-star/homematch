import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, ChevronDown, Download, MessageSquare, Star, MoreVertical } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import './OrdersMain.css';

const mockOrders = [
  {
    id: 'HM240831015',
    date: '2024-08-31T10:30:00Z',
    status: 'completed',
    items: [{ name: 'Thiết kế kiến trúc nhà phố 3 tầng hiện đại', image: '/images/thiet-ke/design-1.jpg' }],
    total: 75000000,
    archName: 'KTS. Nguyễn Hoàng Nam',
    archAvatar: '/images/avatar/architect-nam.png'
  },
  {
    id: 'HM240828097',
    date: '2024-08-28T14:20:00Z',
    status: 'designing',
    progress: 60,
    items: [{ name: 'Thiết kế nội thất biệt thự vườn nghỉ dưỡng', image: '/images/thiet-ke/design-2.jpg' }],
    total: 40000000,
    archName: 'KTS. Trần Minh Đức',
    archAvatar: '/images/avatar/architect_duc.png'
  },
  {
    id: 'HM240825063',
    date: '2024-08-25T09:15:00Z',
    status: 'deploying',
    progress: 30,
    items: [{ name: 'Hồ sơ triển khai & bản vẽ kỹ thuật', image: '/images/thiet-ke/design-3.jpg' }],
    total: 15000000,
    archName: 'KTS. Phạm Gia Hưng',
    archAvatar: '/images/avatar/architect_hung.png'
  },
];

const OrdersMain = () => {
  const { orders: contextOrders } = useAppContext();
  const [activeTab, setActiveTab] = useState('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState('Tất cả');
  const [sortBy, setSortBy] = useState('Mới nhất');
  const [apiOrders, setApiOrders] = useState([]);
  
  // States for dropdowns
  const [showTimeFilter, setShowTimeFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [activeActionMenu, setActiveActionMenu] = useState(null); // id of the order
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('hm_token');
        const res = await fetch('http://localhost:5000/api/v1/orders/my-orders', {
          headers: { 'Authorization': token ? `Bearer ${token}` : '' }
        });
        if (res.ok) {
          const data = await res.json();
          const formatted = (data.data || []).map(o => ({
            id: o.OrderId,
            orderCode: `HM${o.OrderId}`,
            date: o.CreatedAt,
            status: (o.OrderStatus || 'pending').toLowerCase(),
            items: [{ name: o.Notes || 'Đơn thiết kế & dịch vụ #' + o.OrderId, image: '/images/thiet-ke/design-1.jpg' }],
            total: o.TotalAmount,
            archName: 'Đội ngũ KTS HomeMatch',
            archAvatar: '/avatars/anime_1.jpg'
          }));
          setApiOrders(formatted);
        }
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      }
    };
    fetchOrders();
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };
  
  // Merge API orders with context orders and mock orders as fallback
  const allOrders = [...apiOrders, ...contextOrders, ...(apiOrders.length === 0 ? mockOrders : [])];
  
  const filteredOrders = allOrders.filter(order => {
    if (activeTab === 'Đang xử lý' && !(order.status === 'pending' || order.status === 'processing')) return false;
    if (activeTab === 'Đang thiết kế' && order.status !== 'designing') return false;
    if (activeTab === 'Đang triển khai' && order.status !== 'deploying') return false;
    if (activeTab === 'Đã hoàn thành' && order.status !== 'completed') return false;
    if (activeTab === 'Đã hủy / Hoàn tiền' && order.status !== 'cancelled') return false;
    
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchId = order.id.toLowerCase().includes(q);
      const matchName = order.items?.some(item => (item.name || item.title || '').toLowerCase().includes(q));
      if (!matchId && !matchName) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'Mới nhất') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'Cũ nhất') return new Date(a.date) - new Date(b.date);
    return 0;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('vi-VN');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending': return <span className="om-status badge-blue">Chờ xử lý</span>;
      case 'processing': return <span className="om-status badge-blue">Đang xử lý</span>;
      case 'designing': return <span className="om-status badge-purple">Đang thiết kế</span>;
      case 'deploying': return <span className="om-status badge-orange">Đang triển khai</span>;
      case 'completed': return <span className="om-status badge-success">Đã hoàn thành</span>;
      case 'cancelled': return <span className="om-status badge-red">Đã hủy</span>;
      default: return <span className="om-status badge-blue">Đang xử lý</span>;
    }
  };

  return (
    <div className="om-container">
      <div className="om-header">
        <h1>Đơn mua & Dịch vụ</h1>
        <p>Quản lý tất cả đơn hàng, dịch vụ và sản phẩm đã mua.</p>
      </div>

      <div className="om-tabs">
        {['Tất cả', 'Đang xử lý', 'Đang thiết kế', 'Đang triển khai', 'Đã hoàn thành', 'Đã hủy / Hoàn tiền'].map(tab => {
          let count = 0;
          if (tab === 'Tất cả') count = allOrders.length;
          else if (tab === 'Đang xử lý') count = allOrders.filter(o => o.status === 'pending' || o.status === 'processing').length;
          else if (tab === 'Đang thiết kế') count = allOrders.filter(o => o.status === 'designing').length;
          else if (tab === 'Đang triển khai') count = allOrders.filter(o => o.status === 'deploying').length;
          else if (tab === 'Đã hoàn thành') count = allOrders.filter(o => o.status === 'completed').length;
          else if (tab === 'Đã hủy / Hoàn tiền') count = allOrders.filter(o => o.status === 'cancelled').length;
          
          return (
            <button 
              key={tab}
              className={`om-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab} <span className={`om-tab-badge ${tab === 'Đã hoàn thành' ? 'success' : tab.includes('hủy') ? 'danger' : ''}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="om-filters-bar">
        <div className="om-search">
          <Search size={16} />
          <input 
            type="text" 
            placeholder="Tìm kiếm đơn hàng, tên dự án..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="om-filters-actions">
          <div className="om-filter-dropdown" onClick={() => setShowTimeFilter(!showTimeFilter)} style={{position: 'relative', cursor: 'pointer'}}>
            <span className="om-fd-label">Thời gian:</span>
            <span className="om-fd-value">{timeFilter} <ChevronDown size={14} /></span>
            {showTimeFilter && (
              <div className="om-dropdown-menu">
                <div className="om-dropdown-item" onClick={() => setTimeFilter('Tất cả')}>Tất cả</div>
                <div className="om-dropdown-item" onClick={() => setTimeFilter('Tháng này')}>Tháng này</div>
                <div className="om-dropdown-item" onClick={() => setTimeFilter('Tháng trước')}>Tháng trước</div>
              </div>
            )}
          </div>
          <div className="om-filter-dropdown" onClick={() => setShowSort(!showSort)} style={{position: 'relative', cursor: 'pointer'}}>
            <span className="om-fd-value">{sortBy} <ChevronDown size={14} /></span>
            {showSort && (
              <div className="om-dropdown-menu">
                <div className="om-dropdown-item" onClick={() => setSortBy('Mới nhất')}>Mới nhất</div>
                <div className="om-dropdown-item" onClick={() => setSortBy('Cũ nhất')}>Cũ nhất</div>
              </div>
            )}
          </div>
          <button className="om-btn-filter" onClick={(e) => { e.preventDefault(); showToast('Bộ lọc mở rộng đã được mở!', 'info'); }}>
            <SlidersHorizontal size={16} /> Bộ lọc
          </button>
        </div>
      </div>

      <div className="om-order-list">
        
        {filteredOrders.map((order) => (
          <div key={order.id} className="om-order-card">
            <div className="om-oc-img">
              <img src={order.items?.[0]?.image || order.items?.[0]?.img || "/images/thiet-ke/design-1.jpg"} alt="Order" />
            </div>
            <div className="om-oc-content">
              <div className="om-oc-top">
                {getStatusBadge(order.status)}
                <Link to={`/dashboard/don-mua-dich-vu/${order.id}`} className="om-btn-outline">Xem chi tiết</Link>
                <div style={{position: 'relative'}}>
                  <button className="om-btn-icon" onClick={(e) => { e.preventDefault(); setActiveActionMenu(activeActionMenu === order.id ? null : order.id); }}>
                    <MoreVertical size={16} />
                  </button>
                  {activeActionMenu === order.id && (
                    <div className="om-dropdown-menu right-aligned">
                      <div className="om-dropdown-item" onClick={() => { showToast('Đã sao chép mã đơn hàng!'); setActiveActionMenu(null); }}>Sao chép mã đơn</div>
                      <div className="om-dropdown-item text-red" onClick={() => { showToast('Đã gửi yêu cầu hủy đơn hàng', 'warning'); setActiveActionMenu(null); }}>Yêu cầu hủy</div>
                    </div>
                  )}
                </div>
              </div>
              <h3 className="om-oc-title">
                {order.items?.length > 1 
                    ? `${order.items[0].name} và ${order.items.length - 1} sản phẩm khác` 
                    : (order.items?.[0]?.name || order.items?.[0]?.title || 'Đơn hàng mới')}
              </h3>
              <div className="om-oc-meta">
                <span>Mã đơn hàng: {order.id}</span>
                <span className="om-dot">•</span>
                <span>Ngày đặt: {formatDate(order.date)}</span>
              </div>
              <div className="om-oc-bottom">
                <div className="om-oc-architect">
                  <img src={order.archAvatar || "/images/avatar/architect-nam.png"} alt="Avatar" />
                  <span>{order.archName || 'KTS. Nguyễn Hoàng Nam'}</span>
                </div>
                <div className="om-oc-price green">{formatPrice(order.total)}</div>
                
                {order.status === 'designing' || order.status === 'deploying' ? (
                  <div className="om-oc-progress-wrap">
                    <div className="om-oc-progress-labels">
                      <span>{order.status === 'designing' ? 'Tiến độ thiết kế' : 'Tiến độ triển khai'}</span>
                      <span>{order.progress || 0}%</span>
                    </div>
                    <div className="om-oc-progress-bar"><div className={`om-oc-progress-fill ${order.status === 'designing' ? 'purple' : 'orange'}`} style={{width: `${order.progress || 0}%`}}></div></div>
                  </div>
                ) : (
                  <div className="om-oc-actions">
                    <button className="om-action-btn" onClick={(e) => { e.preventDefault(); showToast('Đang tải xuống bộ hồ sơ của đơn hàng ' + order.id); }}><Download size={16} /></button>
                    <button className="om-action-btn" onClick={(e) => { e.preventDefault(); showToast('Mở cửa sổ chat với ' + order.archName); }}><MessageSquare size={16} /></button>
                    {order.status === 'completed' && (
                      <>
                        <button className="om-action-btn" onClick={(e) => { e.preventDefault(); showToast('Cảm ơn bạn đã đánh giá 5 sao cho ' + order.archName + '!'); }}><Star size={16} /></button>
                        <div className="om-oc-rating" onClick={() => showToast('Cảm ơn bạn đã đánh giá 5 sao!')} style={{cursor: 'pointer'}}>
                          Đánh giá
                          <div className="om-stars">
                            <Star size={14} fill="#F97316" color="#F97316" />
                            <Star size={14} fill="#F97316" color="#F97316" />
                            <Star size={14} fill="#F97316" color="#F97316" />
                            <Star size={14} fill="#F97316" color="#F97316" />
                            <Star size={14} fill="#F97316" color="#F97316" />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {toast && (
        <div className={`hm-toast hm-toast-${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default OrdersMain;
