import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Wallet, ArrowDownCircle, ArrowUpCircle, Clock, FileText, CheckCircle, ChevronDown, Plus, Download, ShieldCheck, Settings } from 'lucide-react';
import './WalletContent.css';

const summaryCards = [
  {
    title: 'Số dư ví của bạn',
    value: '2.680.000đ',
    action: 'Nạp tiền',
    subText: 'Ví HomeMatch **** 1234',
    icon: Wallet,
    color: 'blue'
  },
  {
    title: 'Tổng chi tiêu',
    value: '24.850.000đ',
    subText: 'Tháng này',
    trend: '+12%',
    trendText: 'so với tháng trước',
    icon: ArrowDownCircle,
    color: 'orange'
  },
  {
    title: 'Giao dịch tháng này',
    value: '8 giao dịch',
    subText: 'Thành công: 6 | Đang xử lý: 2',
    icon: FileText,
    color: 'blue'
  },
  {
    title: 'Hoàn tiền đang chờ',
    value: '1.200.000đ',
    subText: '2 yêu cầu hoàn tiền',
    icon: Clock,
    color: 'green'
  }
];

const pieData = [
  { name: 'Bản vẽ & Thiết kế', value: 35, color: '#4F46E5', amount: '8.697.900đ' },
  { name: 'Tư vấn', value: 20, color: '#38BDF8', amount: '4.970.000đ' },
  { name: 'Kiến trúc sư', value: 15, color: '#34D399', amount: '3.727.500đ' },
  { name: 'Dự án', value: 12, color: '#FBBF24', amount: '2.982.000đ' },
  { name: 'Dịch vụ khác', value: 10, color: '#FB923C', amount: '2.485.000đ' },
  { name: 'Khác', value: 8, color: '#9CA3AF', amount: '1.977.000đ' }
];

const transactionHistory = [
  {
    id: 'tx1',
    title: 'Mua bản vẽ thiết kế nhà phố',
    desc: 'Bản vẽ kiến trúc + kết cấu + điện nước',
    date: '28/08/2026 - 09:42',
    amount: '- 5.000.000đ',
    method: 'Thẻ ngân hàng **** 4242',
    status: 'Thành công',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'tx2',
    title: 'Đặt cọc tư vấn KTS. Nguyễn Minh Tuấn',
    desc: 'Tư vấn thiết kế nhà phố',
    date: '26/08/2026 - 15:20',
    amount: '- 1.000.000đ',
    method: 'Ví MoMo',
    status: 'Đang xử lý',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'tx3',
    title: 'Thanh toán dịch vụ thiết kế nội thất',
    desc: 'Gói thiết kế 3D nội thất',
    date: '20/08/2026 - 10:16',
    amount: '- 12.000.000đ',
    method: 'Thẻ ngân hàng **** 4242',
    status: 'Thành công',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'tx4',
    title: 'Hoàn tiền đơn hàng #HD12345',
    desc: 'Bản vẽ thiết kế nhà cấp 4',
    date: '18/08/2026 - 14:33',
    amount: '+ 3.000.000đ',
    method: 'Ví ZaloPay',
    status: 'Hoàn tiền',
    image: null,
    icon: CheckCircle
  },
  {
    id: 'tx5',
    title: 'Mua đất nền',
    desc: 'Dự án Green Valley',
    date: '15/08/2026 - 09:12',
    amount: '- 8.500.000đ',
    method: 'Thẻ ngân hàng **** 4242',
    status: 'Thành công',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=100'
  }
];

const paymentMethods = [
  { id: 'pm1', name: 'Thẻ ngân hàng', type: 'Visa', number: '**** 4242', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/1200px-Visa_Inc._logo.svg.png', isDefault: true },
  { id: 'pm2', name: 'Ví MoMo', type: 'Liên kết tài khoản', logo: 'https://upload.wikimedia.org/wikipedia/vi/f/fe/MoMo_Logo.png' },
  { id: 'pm3', name: 'ZaloPay', type: 'Liên kết tài khoản', logo: 'https://cdn.haitrieu.com/wp-content/uploads/2022/10/Logo-ZaloPay-Square.png' },
  { id: 'pm4', name: 'Tài khoản ngân hàng', type: 'Vietcombank', number: '**** 5678', logo: 'https://cdn.haitrieu.com/wp-content/uploads/2022/02/Logo-Vietcombank.png' }
];

const invoices = [
  { id: 'inv1', code: '#HD12345', date: '28/08/2026', type: 'Bản vẽ thiết kế', amount: '5.000.000đ' },
  { id: 'inv2', code: '#HD12344', date: '20/08/2026', type: 'Thiết kế nội thất', amount: '12.000.000đ' },
  { id: 'inv3', code: '#HD12343', date: '15/08/2026', type: 'Mua đất nền', amount: '8.500.000đ' },
  { id: 'inv4', code: '#HD12342', date: '10/08/2026', type: 'Tư vấn KTS', amount: '2.000.000đ' },
];

const pendingTransactions = [
  { id: 'pt1', title: 'Đặt cọc tư vấn KTS. Nguyễn Minh Tuấn', amount: '1.000.000đ', date: '26/08/2026 15:20', type: 'Đang xử lý' },
  { id: 'pt2', title: 'Thanh toán dịch vụ thiết kế nội thất', amount: '12.000.000đ', date: '20/08/2026 10:16', type: 'Đang xử lý' }
];

const cashbackRequests = [
  { id: 'cb1', title: 'Hoàn tiền đơn hàng #HD12345', amount: '3.000.000đ', date: '18/08/2026', type: 'Đang xử lý' },
  { id: 'cb2', title: 'Hoàn tiền dịch vụ tư vấn', amount: '1.500.000đ', date: '12/08/2026', type: 'Đã hoàn tiền' }
];

const WalletContent = () => {
  const [activeTab, setActiveTab] = useState('all');
  
  const filteredTransactions = transactionHistory.filter(tx => {
    if (activeTab === 'all') return true;
    if (activeTab === 'Mua bản vẽ' && tx.title.includes('bản vẽ')) return true;
    if (activeTab === 'Dịch vụ tư vấn' && tx.title.includes('tư vấn')) return true;
    if (activeTab === 'Thuê kiến trúc sư' && tx.title.includes('kiến trúc sư')) return true;
    if (activeTab === 'Dự án' && tx.title.includes('đất')) return true;
    if (activeTab === 'Khác' && tx.title.includes('nội thất')) return true;
    return false;
  });
  
  return (
    <main className="wallet-content">
      {/* Top Banner */}
      <div className="wallet-banner">
        <div className="wb-content">
          <div className="wb-badge">
            <ShieldCheck size={16} />
            <span>Ví & Lịch sử giao dịch</span>
          </div>
          <h1 className="wb-title">Quản lý tài chính<br/>của bạn tại HomeMatch</h1>
          <p className="wb-desc">Theo dõi chi tiêu, xem lịch sử giao dịch, quản lý hóa đơn<br/>và tận hưởng các phương thức thanh toán an toàn, tiện lợi.</p>
        </div>
        <div className="wb-image-wrapper">
          <img src="https://cdni.iconscout.com/illustration/premium/thumb/digital-wallet-illustration-download-in-svg-png-gif-file-formats--online-payment-technology-pack-business-illustrations-4819777.png" alt="Wallet Illustration" className="wb-image" />
          <div className="wb-quote">
            <p>"Mọi giao dịch đều được bảo mật và minh bạch"</p>
            <span>- HomeMatch</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="wallet-summary-cards">
        {summaryCards.map((card, idx) => (
          <div className="wsc-card" key={idx}>
            <div className="wsc-header">
              <div className={`wsc-icon-wrapper ${card.color}`}>
                <card.icon size={20} />
              </div>
              <span className="wsc-title">{card.title}</span>
            </div>
            <div className="wsc-body">
              <span className="wsc-value">{card.value}</span>
              {card.action && <button className="wsc-action-btn" onClick={(e) => { e.preventDefault(); alert(`Đang chuyển đến cổng thanh toán để ${card.action}...`); }}>{card.action}</button>}
            </div>
            <div className="wsc-footer">
              <span className="wsc-subtext">{card.subText}</span>
              {card.trend && (
                <span className="wsc-trend">
                  <span className="trend-up">{card.trend}</span> {card.trendText}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="wallet-main-layout">
        <div className="wallet-left-col">
          {/* Spending Analysis */}
          <div className="wallet-box">
            <div className="box-header">
              <h3 className="box-title">Phân tích chi tiêu</h3>
              <button className="box-filter" onClick={(e) => { e.preventDefault(); alert('Đang mở bộ lọc thời gian...'); }}>Tháng này <ChevronDown size={16}/></button>
            </div>
            <div className="spending-analysis-content">
              <div className="spending-chart">
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="chart-center-text">
                  <span className="cct-val">24.850.000đ</span>
                  <span className="cct-lbl">Tổng chi tiêu</span>
                </div>
              </div>
              <div className="spending-legend">
                {pieData.map((item, idx) => (
                  <div className="legend-item" key={idx}>
                    <div className="li-left">
                      <span className="li-dot" style={{ backgroundColor: item.color }}></span>
                      <span className="li-name">{item.name}</span>
                    </div>
                    <div className="li-right">
                      <span className="li-percent">{item.value}%</span>
                      <span className="li-amount">{item.amount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <div className="wallet-box">
            <div className="box-header">
              <h3 className="box-title">Lịch sử giao dịch</h3>
              <span className="box-date-range">01/08/2026 - 31/08/2026</span>
            </div>
            <div className="tx-tabs">
              {['Tất cả', 'Mua bản vẽ', 'Dịch vụ tư vấn', 'Thuê kiến trúc sư', 'Dự án', 'Khác'].map(tab => (
                <button 
                  key={tab} 
                  className={`tx-tab ${activeTab === (tab === 'Tất cả' ? 'all' : tab) ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab === 'Tất cả' ? 'all' : tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="tx-list">
              {filteredTransactions.map((tx) => (
                <div className="tx-item" key={tx.id}>
                  <div className="tx-left">
                    {tx.image ? (
                      <img src={tx.image} alt={tx.title} className="tx-image" />
                    ) : (
                      <div className="tx-icon-fallback">
                        <tx.icon size={24} className="text-blue-500" />
                      </div>
                    )}
                    <div className="tx-info">
                      <h4 className="tx-item-title">{tx.title}</h4>
                      <p className="tx-item-desc">{tx.desc}</p>
                      <span className="tx-item-date">{tx.date}</span>
                    </div>
                  </div>
                  <div className="tx-right">
                    <div className="tx-amount-col">
                      <span className={`tx-amount ${tx.amount.startsWith('+') ? 'positive' : 'negative'}`}>{tx.amount}</span>
                      <span className="tx-method">{tx.method}</span>
                    </div>
                    <div className="tx-status-col">
                      <span className={`tx-status ${tx.status === 'Thành công' ? 'success' : tx.status === 'Đang xử lý' ? 'pending' : 'refund'}`}>
                        {tx.status === 'Thành công' && <CheckCircle size={14}/>}
                        {tx.status === 'Đang xử lý' && <Clock size={14}/>}
                        {tx.status === 'Hoàn tiền' && <ArrowDownCircle size={14}/>}
                        {tx.status}
                      </span>
                    </div>
                    <button className="tx-details-btn" onClick={(e) => { e.preventDefault(); alert('Đang tải chi tiết giao dịch ' + tx.title); }}>Xem chi tiết <ArrowUpCircle size={14} className="rotate-45" /></button>
                  </div>
                </div>
              ))}
            </div>
            <button className="view-all-link" onClick={(e) => { e.preventDefault(); alert('Đang tải thêm giao dịch...'); }}>Xem thêm giao dịch <ArrowUpCircle size={16} className="rotate-45" /></button>
          </div>
        </div>

        <div className="wallet-right-col">
          {/* Payment Methods */}
          <div className="wallet-box">
            <div className="box-header-compact">
              <h3 className="box-title">Phương thức thanh toán</h3>
              <button className="box-link" onClick={(e) => { e.preventDefault(); alert('Mở quản lý phương thức thanh toán'); }}>Quản lý <ChevronDown size={14} className="-rotate-90"/></button>
            </div>
            <div className="pm-list">
              {paymentMethods.map(pm => (
                <div className="pm-item" key={pm.id}>
                  <img src={pm.logo} alt={pm.name} className="pm-logo" />
                  <div className="pm-info">
                    <span className="pm-name">{pm.name}</span>
                    <span className="pm-type">{pm.type} {pm.number}</span>
                  </div>
                  {pm.isDefault && <span className="pm-default"><CheckCircle size={12}/> Mặc định</span>}
                </div>
              ))}
              <button className="pm-add-btn" onClick={(e) => { e.preventDefault(); alert('Chuyển hướng đến form thêm phương thức thanh toán...'); }}><Plus size={16} /> Thêm phương thức mới</button>
            </div>
          </div>

          {/* Invoices */}
          <div className="wallet-box">
            <div className="box-header-compact">
              <h3 className="box-title">Hóa đơn của tôi</h3>
              <button className="box-link" onClick={(e) => { e.preventDefault(); alert('Đang chuyển đến trang quản lý Hóa đơn...'); }}>Xem tất cả <ChevronDown size={14} className="-rotate-90"/></button>
            </div>
            <div className="inv-list">
              {invoices.map(inv => (
                <div className="inv-item" key={inv.id}>
                  <div className="inv-icon"><FileText size={18}/></div>
                  <div className="inv-info">
                    <span className="inv-code">{inv.code}</span>
                    <span className="inv-date">{inv.date} - {inv.type}</span>
                  </div>
                  <div className="inv-amount">{inv.amount}</div>
                  <button className="inv-download" onClick={(e) => { e.preventDefault(); alert('Đang tải xuống hóa đơn ' + inv.code); }}><Download size={16}/></button>
                </div>
              ))}
            </div>
            <button className="view-all-link text-sm mt-3" onClick={(e) => { e.preventDefault(); alert('Đang tải thêm hóa đơn...'); }}>Xem tất cả hóa đơn <ArrowUpCircle size={14} className="rotate-45" /></button>
          </div>

          {/* Pending Transactions */}
          <div className="wallet-box">
            <div className="box-header-compact">
              <h3 className="box-title">Giao dịch đang xử lý</h3>
              <button className="box-link" onClick={(e) => { e.preventDefault(); alert('Đang mở danh sách giao dịch đang xử lý...'); }}>Xem tất cả <ChevronDown size={14} className="-rotate-90"/></button>
            </div>
            <div className="pt-list">
              {pendingTransactions.map(pt => (
                <div className="pt-item" key={pt.id}>
                  <div className="pt-icon"><Settings size={18}/></div>
                  <div className="pt-info">
                    <span className="pt-title">{pt.title}</span>
                    <span className="pt-date">{pt.amount} - {pt.date}</span>
                  </div>
                  <span className="pt-status">{pt.type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cashback Requests */}
          <div className="wallet-box">
            <div className="box-header-compact">
              <h3 className="box-title">Yêu cầu hoàn tiền</h3>
              <button className="box-link" onClick={(e) => { e.preventDefault(); alert('Đang mở danh sách yêu cầu hoàn tiền...'); }}>Xem tất cả <ChevronDown size={14} className="-rotate-90"/></button>
            </div>
            <div className="pt-list">
              {cashbackRequests.map(cb => (
                <div className="pt-item" key={cb.id}>
                  <div className="pt-icon"><Clock size={18}/></div>
                  <div className="pt-info">
                    <span className="pt-title">{cb.title}</span>
                    <span className="pt-date">{cb.amount} - {cb.date}</span>
                  </div>
                  <span className={`pt-status ${cb.type === 'Đã hoàn tiền' ? 'success' : ''}`}>{cb.type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="wallet-bottom-banner">
        <div className="wbb-bg-image" style={{backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200')"}}></div>
        <div className="wbb-overlay"></div>
        <div className="wbb-content">
          <div className="wbb-icon"><ShieldCheck size={32}/></div>
          <div className="wbb-text">
            <h2>Giao dịch an toàn - Minh bạch - Tiện lợi</h2>
            <p>HomeMatch cam kết bảo vệ thông tin cá nhân và tài chính của bạn với hệ thống thanh toán<br/>bảo mật, đối tác uy tín và chính sách hỗ trợ linh hoạt.</p>
          </div>
          <button className="wbb-btn" onClick={(e) => { e.preventDefault(); window.location.href='/ve-chung-toi'; }}>Tìm hiểu thêm <ChevronDown size={16} className="-rotate-90"/></button>
        </div>
      </div>
    </main>
  );
};

export default WalletContent;
