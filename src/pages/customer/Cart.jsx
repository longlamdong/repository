import { useState } from 'react';

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Asus ROG Strix G16', price: 29990000, quantity: 1 },
    { id: 3, name: 'MacBook Air M3 2024', price: 27490000, quantity: 1 }
  ]);

  const updateQty = (id, change) => {
    setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>🛒 Giỏ hàng của bạn</h2>
      <div style={{ display: 'flex', gap: '30px' }}>
        {/* Danh sách sản phẩm bên trái */}
        <div style={{ flex: 2, background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          {cartItems.length === 0 ? <p>Giỏ hàng trống rỗng!</p> : (
            cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', justify: 'between', padding: '15px 0', borderBottom: '1px solid #eee' }}>
                <div style={{ width: '8px', height: '80px', background: '#eee', borderRadius: '4px', marginRight: '15px' }}></div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>{item.name}</h4>
                  <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: '#ff4d4d', cursor: 'pointer', padding: 0, fontSize: '13px' }}>Xóa</button>
                </div>
                <div style={{ color: '#ff4d4d', fontWeight: 'bold', width: '120px' }}>{item.price.toLocaleString()}đ</div>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px', marginRight: '20px' }}>
                  <button onClick={() => updateQty(item.id, -1)} style={{ padding: '4px 10px', background: 'none', border: 'none', cursor: 'pointer' }}>-</button>
                  <span style={{ padding: '0 10px' }}>{item.quantity}</span>
                  <button onClick={() => updateQty(item.id, 1)} style={{ padding: '4px 10px', background: 'none', border: 'none', cursor: 'pointer' }}>+</button>
                </div>
                <div style={{ fontWeight: 'bold', width: '120px', textAlignment: 'right' }}>{(item.price * item.quantity).toLocaleString()}đ</div>
              </div>
            ))
          )}
        </div>

        {/* Tóm tắt đơn hàng bên phải */}
        <div style={{ flex: 1, background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', height: 'fit-content' }}>
          <h3 style={{ marginTop: 0, borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Tóm tắt đơn hàng</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '15px 0' }}>
            <span>Tạm tính:</span>
            <span>{total.toLocaleString()}đ</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '15px 0', color: '#2ecc71', fontWeight: 'bold' }}>
            <span>Giảm giá (Voucher):</span>
            <span>-0đ</span>
          </div>
          <hr style={{ border: 'none', borderTop: '1px solid #eee' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0', fontSize: '18px', fontWeight: 'bold', color: '#ff4d4d' }}>
            <span>Tổng cộng:</span>
            <span>{total.toLocaleString()}đ</span>
          </div>
          <button style={{ width: '100%', padding: '12px', background: '#ff4d4d', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
            TIẾN HÀNH ĐẶT HÀNG
          </button>
        </div>
      </div>
    </div>
  );
}