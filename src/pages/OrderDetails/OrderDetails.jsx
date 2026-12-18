import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import OrderDetailsMain from './components/OrderDetailsMain';
import OrderDetailsRight from './components/OrderDetailsRight';
import { getOrderById } from '../../services/orderService';
import './OrderDetails.css';

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const data = await getOrderById(id);
        setOrder(data);
      } catch (err) {
        setError(err.message || 'Lỗi tải chi tiết đơn hàng');
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      fetchOrder();
    }
  }, [id]);

  const handleOrderUpdate = (updatedOrder) => {
    setOrder(updatedOrder);
  };

  return (
    <div className="order-details-page">
      <DashboardHeader />
      <div className="order-details-body">
        <DashboardSidebar />
        
        {loading ? (
          <div style={{ flex: 1, padding: '40px', textAlign: 'center', fontSize: '16px', color: '#64748b' }}>Đang tải dữ liệu đơn hàng...</div>
        ) : error ? (
          <div style={{ flex: 1, padding: '40px', textAlign: 'center', fontSize: '16px', color: '#ef4444' }}>{error}</div>
        ) : !order ? (
          <div style={{ flex: 1, padding: '40px', textAlign: 'center', fontSize: '16px', color: '#64748b' }}>Không tìm thấy đơn hàng</div>
        ) : (
          <>
            <OrderDetailsMain order={order} onUpdate={handleOrderUpdate} />
            <OrderDetailsRight order={order} onUpdate={handleOrderUpdate} />
          </>
        )}
      </div>
    </div>
  );
};

export default OrderDetails;
