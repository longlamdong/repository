import { useState } from 'react';

export default function ProductDetail() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', gap: '40px' }}>
      {/* Ảnh sản phẩm bên trái */}
      <div style={{ flex: 1, textAlign: 'center', background: '#f5f5f5', borderRadius: '8px', padding: '20px' }}>
        <img src="https://via.placeholder.com/400x300" alt="Laptop" style={{ maxW: '100%', height: 'auto', borderRadius: '4px' }} />
      </div>

      {/* Thông tin bên phải */}
      <div style={{ flex: 1 }}>
        <span style={{ background: '#ff4d4d', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>Trả góp 0%</span>
        <h1 style={{ marginTop: '10px', marginBottom: '10px', color: '#1a1a1a' }}>Asus ROG Strix G16 (2026)</h1>
        <p style={{ color: '#ff4d4d', fontSize: '28px', fontWeight: 'bold', margin: '10px 0' }}>29.990.000đ</p>
        
        <div style={{ borderTop: '1px solid #eee', borderBottom: '1px solid #eee', padding: '15px 0', margin: '20px 0' }}>
          <p><strong>Cấu hình nổi bật:</strong></p>
          <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
            <li>CPU: Intel Core i7 thế hệ mới nhất</li>
            <li>RAM: 16GB DDR5 tốc độ cao</li>
            <li>Ổ cứng: 512GB SSD NVMe Gen 4</li>
            <li>Card đồ họa: NVIDIA RTX 4060 8GB</li>
          </ul>
        </div>

        {/* Chọn số lượng */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
          <span>Số lượng:</span>
          <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '4px' }}>
            <button onClick={() => quantity > 1 && setQuantity(quantity - 1)} style={{ padding: '6px 12px', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>-</button>
            <span style={{ padding: '0 15px', fontWeight: 'bold' }}>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} style={{ padding: '6px 12px', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>+</button>
          </div>
          <span style={{ color: '#888', fontSize: '14px' }}>(Còn 15 sản phẩm trong kho)</span>
        </div>

        {/* Nút hành động */}
        <div style={{ display: 'flex', gap: '15px' }}>
          <button style={{ flex: 1, padding: '15px', background: '#ff4d4d', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
            🛒 THÊM VÀO GIỎ HÀNG
          </button>
          <button style={{ flex: 1, padding: '15px', background: '#e67e22', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
            MUA NGAY (Giao tận nơi)
          </button>
        </div>
      </div>
    </div>
  );
}