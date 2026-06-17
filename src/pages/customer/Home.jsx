import { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK_LAPTOPS = [
  { id: 1, name: 'Asus ROG Strix G16', price: '29.990.000đ', img: 'https://via.placeholder.com/200', tag: 'Nổi bật' },
  { id: 2, name: 'Dell XPS 13 9320', price: '38.500.000đ', img: 'https://via.placeholder.com/200', tag: 'Bán chạy' },
  { id: 3, name: 'MacBook Air M3 2024', price: '27.490.000đ', img: 'https://via.placeholder.com/200', tag: 'Nổi bật' },
  { id: 4, name: 'Lenovo Legion 5 Pro', price: '32.100.000đ', img: 'https://via.placeholder.com/200', tag: 'Khuyến mãi' },
];

export default function Home() {
  return (
    <div>
      {/* Banner Khuyến Mãi */}
      <div style={{ background: 'linear-gradient(to right, #ff416c, #ff4b2b)', color: '#fff', padding: '40px', borderRadius: '8px', marginBottom: '30px' }}>
        <h1 style={{ margin: 0 }}>🔥 SIÊU SALE LAPTOP SINH VIÊN 2026</h1>
        <p style={{ margin: '10px 0 0 0' }}>Giảm ngay 10% cho thành viên FPT Polytechnic. Hỗ trợ trả góp 0%.</p>
      </div>

      <div style={{ display: 'flex', gap: '30px' }}>
        {/* Bộ Lọc (Sidebar Trái) */}
        <aside style={{ width: '250px', background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', height: 'fit-content' }}>
          <h3 style={{ marginTop: 0, borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Bộ lọc sản phẩm</h3>
          <div>
            <h4>Thương hiệu</h4>
            <label style={{ display: 'block', marginBottom: '8px' }}><input type="checkbox" /> Asus</label>
            <label style={{ display: 'block', marginBottom: '8px' }}><input type="checkbox" /> Dell</label>
            <label style={{ display: 'block', marginBottom: '8px' }}><input type="checkbox" /> MacBook</label>
            <label style={{ display: 'block', marginBottom: '8px' }}><input type="checkbox" /> Lenovo</label>
          </div>
          <div style={{ marginTop: '20px' }}>
            <h4>Mức giá</h4>
            <label style={{ display: 'block', marginBottom: '8px' }}><input type="radio" name="price" /> Dưới 15 triệu</label>
            <label style={{ display: 'block', marginBottom: '8px' }}><input type="radio" name="price" /> 15 - 25 triệu</label>
            <label style={{ display: 'block', marginBottom: '8px' }}><input type="radio" name="price" /> Trên 25 triệu</label>
          </div>
        </aside>

        {/* Danh Sách Sản Phẩm */}
        <section style={{ flex: 1 }}>
          <h2 style={{ marginTop: 0, marginBottom: '20px' }}>Sản phẩm nổi bật</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
            {MOCK_LAPTOPS.map((laptop) => (
              <div key={laptop.id} style={{ background: '#fff', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <span style={{ position: 'absolute', top: '10px', left: '10px', background: '#ff4d4d', color: '#fff', fontSize: '12px', padding: '2px 8px', borderRadius: '4px' }}>{laptop.tag}</span>
                <img src={laptop.img} alt={laptop.name} style={{ width: '100%', height: '150px', objectFit: 'cover', marginBottom: '15px', borderRadius: '4px' }} />
                <h4 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>{laptop.name}</h4>
                <p style={{ margin: '0 0 15px 0', color: '#ff4d4d', fontWeight: 'bold', fontSize: '18px' }}>{laptop.price}</p>
                
                <div style={{ display: 'flex', gap: '10px' }}>
                  <Link to={`/product/${laptop.id}`} style={{ flex: 1, textAlign: 'center', border: '1px solid #ff4d4d', color: '#ff4d4d', padding: '8px 0', borderRadius: '4px', textDecoration: 'none', fontSize: '14px' }}>Chi tiết</Link>
                  <button style={{ flex: 1, background: '#ff4d4d', color: '#fff', border: 'none', padding: '8px 0', borderRadius: '4px', cursor: 'pointer', fontSize: '14px' }}>Thêm giỏ</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}