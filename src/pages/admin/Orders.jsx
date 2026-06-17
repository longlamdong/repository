import { useState } from 'react';

export default function Orders() {
  const [orders, setOrders] = useState([
    { id: 'HD-001', customer: 'Nguyễn Tiến Vương', total: '29.990.000đ', status: 'Chờ xử lý', date: '03/06/2026' },
    { id: 'HD-002', customer: 'Phạm Hoàng Long', total: '27.490.000đ', status: 'Đã xác nhận', date: '02/06/2026' },
  ]);

  const updateStatus = (id, newStatus) => {
    setOrders(orders.map(order => order.id === id ? { ...order, status: newStatus } : order));
  };

  return (
    <div>
      <h2 style={{ margin: '0 0 25px 0', color: '#2c3e50' }}>Quản lý đơn hàng khách hàng</h2>
      
      <div style={{ background: '#fff', borderRadius: '6px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#ecf0f1', color: '#2c3e50', borderBottom: '2px solid #bdc3c7' }}>
              <th style={{ padding: '15px' }}>Mã Hóa Đơn</th>
              <th style={{ padding: '15px' }}>Khách Hàng</th>
              <th style={{ padding: '15px' }}>Ngày Đặt</th>
              <th style={{ padding: '15px' }}>Tổng Tiền</th>
              <th style={{ padding: '15px' }}>Trạng Thái</th>
              <th style={{ padding: '15px', textPadding: 'center' }}>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} style={{ borderBottom: '1px solid #edf2f7' }}>
                <td style={{ padding: '15px', fontWeight: 'bold' }}>{order.id}</td>
                <td style={{ padding: '15px' }}>{order.customer}</td>
                <td style={{ padding: '15px' }}>{order.date}</td>
                <td style={{ padding: '15px', color: '#e74c3c', fontWeight: 'bold' }}>{order.total}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '4px', fontSize: '13px', fontWeight: 'bold',
                    background: order.status === 'Chờ xử lý' ? '#f1c40f' : order.status === 'Đã hủy' ? '#e74c3c' : '#2ecc71',
                    color: '#fff'
                  }}>
                    {order.status}
                  </span>
                </td>
                <td style={{ padding: '15px', textAlign: 'center' }}>
                  {order.status === 'Chờ xử lý' && (
                    <>
                      <button onClick={() => updateStatus(order.id, 'Đã xác nhận')} style={{ background: '#2ecc71', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '4px', marginRight: '5px', cursor: 'pointer' }}>Duyệt đơn</button>
                      <button onClick={() => updateStatus(order.id, 'Đã hủy')} style={{ background: '#e74c3c', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>Hủy đơn</button>
                    </>
                  )}
                  {order.status !== 'Chờ xử lý' && <span style={{ color: '#888', fontSize: '14px' }}>Hoàn thành</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}