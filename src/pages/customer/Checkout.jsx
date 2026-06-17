import { useState } from 'react';

export default function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isOrdered, setIsOrdered] = useState(false);

  // Giả lập dữ liệu từ giỏ hàng chuyển sang
  const checkoutItems = [
    { id: 1, name: 'Asus ROG Strix G16', price: 29990000, quantity: 1 },
    { id: 3, name: 'MacBook Air M3 2024', price: 27490000, quantity: 1 }
  ];

  const total = checkoutItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsOrdered(true);
  };

  if (isOrdered) {
    return (
      <div style={{ maxWidth: '600px', margin: '50px auto', background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', textAlign: 'center' }}>
        <h1 style={{ color: '#2ecc71', fontSize: '48px', margin: '0 0 10px 0' }}>🎉</h1>
        <h2 style={{ color: '#2ecc71', margin: '0 0 10px 0' }}>Đặt hàng thành công!</h2>
        <p style={{ color: '#555', lineHeight: '1.6' }}>
          Cảm ơn bạn đã lựa chọn <strong>PenFive Laptop</strong>. Mã đơn hàng của bạn là <strong>#HD-2026</strong>.<br />
          Nhân viên cửa hàng sẽ liên hệ xác nhận qua số điện thoại trong vòng 10-15 phút.
        </p>
        <button onClick={() => window.location.href = '/'} style={{ marginTop: '20px', background: '#ff4d4d', color: '#fff', border: 'none', padding: '10px 25px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
          Tiếp tục mua sắm
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ marginBottom: '25px', color: '#1a1a1a' }}>💳 Thanh toán đơn hàng</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '30px' }}>
        {/* KHỐI BÊN TRÁI: THÔNG TIN GIAO HÀNG */}
        <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Form địa chỉ */}
          <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginTop: 0, marginBottom: '20px', color: '#333', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>1. Thông tin người nhận</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: 'bold' }}>Họ và tên *</label>
                <input type="text" required placeholder="Nguyễn Văn A" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: 'bold' }}>Số điện thoại *</label>
                <input type="tel" required placeholder="0901234567" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
              </div>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: 'bold' }}>Địa chỉ nhận hàng *</label>
              <input type="text" required placeholder="Số nhà, tên đường, phường/xã, quận/huyện..." style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: 'bold' }}>Ghi chú đơn hàng (Tùy chọn)</label>
              <textarea placeholder="Ví dụ: Giao giờ hành chính, gọi trước khi giao..." rows="3" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box', resize: 'none' }}></textarea>
            </div>
          </div>

          {/* Phương thức thanh toán */}
          <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginTop: 0, marginBottom: '20px', color: '#333', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>2. Phương thức thanh toán</h3>
            
            <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '15px', border: '1px solid #ddd', borderRadius: '6px', marginBottom: '10px', cursor: 'pointer', background: paymentMethod === 'cod' ? '#fff9f9' : '#fff', borderColor: paymentMethod === 'cod' ? '#ff4d4d' : '#ddd' }}>
              <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
              <div>
                <strong style={{ display: 'block' }}>💵 Thanh toán khi nhận hàng (COD)</strong>
                <span style={{ fontSize: '13px', color: '#666' }}>Bạn sẽ thanh toán bằng tiền mặt khi shipper giao laptop tới nơi.</span>
              </div>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '15px', border: '1px solid #ddd', borderRadius: '6px', cursor: 'pointer', background: paymentMethod === 'bank' ? '#fff9f9' : '#fff', borderColor: paymentMethod === 'bank' ? '#ff4d4d' : '#ddd' }}>
              <input type="radio" name="payment" value="bank" checked={paymentMethod === 'bank'} onChange={() => setPaymentMethod('bank')} />
              <div>
                <strong style={{ display: 'block' }}>🏦 Chuyển khoản ngân hàng qua mã QR</strong>
                <span style={{ fontSize: '13px', color: '#666' }}>Hệ thống sẽ hiển thị mã QR kèm nội dung chuyển khoản tự động ở bước sau.</span>
              </div>
            </label>
          </div>
        </div>

        {/* KHỐI BÊN PHẢI: TÓM TẮT ĐƠN HÀNG */}
        <div style={{ flex: 1, background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', height: 'fit-content' }}>
          <h3 style={{ marginTop: 0, borderBottom: '2px solid #eee', paddingBottom: '10px', color: '#333' }}>Đơn hàng của bạn</h3>
          
          {/* Danh sách rút gọn */}
          <div style={{ margin: '15px 0', maxHeight: '200px', overflowY: 'auto' }}>
            {checkoutItems.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', marginBottom: '12px' }}>
                <span style={{ color: '#555' }}>
                  {item.name} <strong style={{ color: '#ff4d4d' }}>x{item.quantity}</strong>
                </span>
                <span style={{ fontWeight: '500' }}>{(item.price * item.quantity).toLocaleString()}đ</span>
              </div>
            ))}
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #eee' }} />

          {/* Tính toán tiền tệ */}
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '12px 0', fontSize: '14px' }}>
            <span style={{ color: '#777' }}>Tạm tính:</span>
            <span>{total.toLocaleString()}đ</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '12px 0', fontSize: '14px' }}>
            <span style={{ color: '#777' }}>Phí vận chuyển:</span>
            <span style={{ color: '#2ecc71', fontWeight: 'bold' }}>Miễn phí</span>
          </div>

          <hr style={{ border: 'none', borderTop: '2px solid #eee', margin: '15px 0' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px' }}>
            <span style={{ fontSize: '16px', fontWeight: 'bold' }}>Tổng thanh toán:</span>
            <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#ff4d4d' }}>{total.toLocaleString()}đ</span>
          </div>

          <button type="submit" style={{ width: '100%', padding: '14px', background: '#ff4d4d', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', transition: 'background 0.2s' }}>
            XÁC NHẬN ĐẶT HÀNG
          </button>
        </div>
      </form>
    </div>
  );
}