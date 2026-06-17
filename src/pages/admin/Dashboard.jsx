export default function Dashboard() {
  const stats = [
    { label: '💰 Doanh thu tháng này', value: '128.900.000đ', color: '#2ecc71' },
    { label: '📦 Đơn hàng mới', value: '12 đơn', color: '#3498db' },
    { label: '💻 Laptop trong kho', value: '42 cái', color: '#e67e22' },
    { label: '👥 Khách hàng mới', value: '158 user', color: '#9b59b6' },
  ];

  return (
    <div>
      <h2 style={{ margin: '0 0 25px 0', color: '#2c3e50' }}>Thống kê tổng quan tình hình kinh doanh</h2>
      
      {/* Khối thẻ Thống kê */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        {stats.map((item, idx) => (
          <div key={idx} style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', borderLeft: `5px solid ${item.color}` }}>
            <span style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: 'bold' }}>{item.label}</span>
            <h2 style={{ margin: '10px 0 0 0', color: '#2c3e50' }}>{item.value}</h2>
          </div>
        ))}
      </div>

      {/* Lịch sử hoạt động gần đây */}
      <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <h3 style={{ marginTop: 0, color: '#2c3e50', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Đơn hàng vừa phát sinh</h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li style={{ padding: '12px 0', borderBottom: '1px solid #f5f5f5', display: 'flex', justify: 'between' }}>
            <span>🛒 Khách hàng <strong>Nguyễn Tiến Vương</strong> đã đặt mua <em>Asus ROG Strix G16</em></span>
            <span style={{ color: '#888', fontSize: '13px' }}>Vừa xong</span>
          </li>
          <li style={{ padding: '12px 0', borderBottom: '1px solid #f5f5f5', display: 'flex', justify: 'between' }}>
            <span>🛒 Khách hàng <strong>Phạm Hoàng Long</strong> đã đặt mua <em>MacBook Air M3</em></span>
            <span style={{ color: '#888', fontSize: '13px' }}>15 phút trước</span>
          </li>
        </ul>
      </div>
    </div>
  );
}