import { useState } from 'react';
import { Link } from 'react-router-dom';

// Dữ liệu mẫu đồng bộ kiểu số nguyên để dễ lọc và sắp xếp
const MOCK_PRODUCTS = [
  { 
    id: 1, 
    name: 'Asus ROG Strix G16 (2026)', 
    brand: 'Asus', 
    price: 29990000, 
    img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=500&q=80', // Ảnh laptop gaming góc chất
    cpu: 'i7-13650HX', ram: '16GB', gpu: 'RTX 4060', isInstallment: true 
  },
  { 
    id: 2, 
    name: 'Dell XPS 13 9320 Plus', 
    brand: 'Dell', 
    price: 38500000, 
    img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=500&q=80', // Dell XPS mỏng nhẹ sang chảnh
    cpu: 'Ultra 7-155H', ram: '32GB', gpu: 'Intel Arc', isInstallment: false 
  },
  { 
    id: 3, 
    name: 'MacBook Air M3 2024', 
    brand: 'Apple', 
    price: 27490000, 
    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80', // MacBook Space Gray chuẩn bài
    cpu: 'Apple M3', ram: '8GB', gpu: '8-core GPU', isInstallment: true 
  },
  { 
    id: 4, 
    name: 'HP Pavilion 14 X360', 
    brand: 'HP', 
    price: 16490000, 
    img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=500&q=80', // HP văn phòng thanh lịch
    cpu: 'i5-1335U', ram: '16GB', gpu: 'Intel Iris Xe', isInstallment: false 
  },
  { 
  id: 5, 
  name: 'Lenovo Legion 5 Pro', 
  brand: 'Lenovo', 
  price: 32990000, 
  img: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=500&q=80', 
  cpu: 'Ryzen 7-7745HX', ram: '16GB', gpu: 'RTX 4070', isInstallment: true 
},
  { 
    id: 6, 
    name: 'Acer Aspire 5 Slim', 
    brand: 'Acer', 
    price: 12890000, 
    img: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=500&q=80', // Laptop cơ bản học sinh sinh viên
    cpu: 'i3-1315U', ram: '8GB', gpu: 'Intel UHD', isInstallment: false 
  },
];

export default function ProductList() {
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  // 1. Xử lý bộ lọc sản phẩm
  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    const matchBrand = selectedBrand === 'All' || product.brand === selectedBrand;
    
    let matchPrice = true;
    if (priceFilter === 'under-20') matchPrice = product.price < 20000000;
    else if (priceFilter === '20-30') matchPrice = product.price >= 20000000 && product.price <= 30000000;
    else if (priceFilter === 'over-30') matchPrice = product.price > 30000000;

    return matchBrand && matchPrice;
  });

  // 2. Xử lý sắp xếp sản phẩm
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1300px', margin: '0 auto', padding: '40px 20px', color: '#fff' }}>
      
      {/* BANNER ĐẦU TRANG GAMING CYBERPUNK */}
      <div style={{ 
        background: 'linear-gradient(135deg, #111115 0%, #000000 100%)', 
        color: '#fff', 
        padding: '35px 40px', 
        borderRadius: '4px', 
        marginBottom: '35px',
        borderLeft: '4px solid #ff2a2a',
        border: '1px solid #1a1a1a'
      }}>
        <h2 style={{ margin: 0, fontSize: '26px', fontWeight: 'bold', letterSpacing: '1px' }}>💻 THẾ GIỚI LAPTOP CHÍNH HÃNG</h2>
        <p style={{ margin: '10px 0 0 0', opacity: 0.6, fontSize: '13px', letterSpacing: '0.5px' }}>
          Trả góp 0% | Bảo hành chính hãng lên đến 24 tháng | Lỗi 1 đổi 1 nhanh chóng.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '30px' }}>
        
        {/* THANH BỘ LỌC BÊN TRÁI (DARK SIDEBAR) */}
        <aside style={{ 
          flex: 1, 
          minWidth: '260px', 
          height: 'fit-content', 
          background: '#0a0a0a', 
          padding: '25px', 
          borderRadius: '4px', 
          border: '1px solid #16161a' 
        }}>
          
          {/* Lọc theo Thương Hiệu */}
          <div style={{ marginBottom: '30px' }}>
            <h4 style={{ margin: '0 0 15px 0', borderBottom: '1px solid #16161a', paddingBottom: '10px', color: '#fff', fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.5px' }}>
              HÃNG SẢN XUẤT
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['All', 'Asus', 'Dell', 'Apple', 'HP', 'Lenovo', 'Acer'].map(brand => (
                <label key={brand} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '13px', color: selectedBrand === brand ? '#ff2a2a' : '#aaa', transition: 'color 0.2s' }}>
                  <input type="radio" name="brand" checked={selectedBrand === brand} onChange={() => setSelectedBrand(brand)} style={{ accentColor: '#ff2a2a', cursor: 'pointer' }} />
                  {brand === 'All' ? 'Tất cả hãng' : brand}
                </label>
              ))}
            </div>
          </div>

          {/* Lọc theo Mức Giá */}
          <div>
            <h4 style={{ margin: '0 0 15px 0', borderBottom: '1px solid #16161a', paddingBottom: '10px', color: '#fff', fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.5px' }}>
              MỨC GIÁ CHI TRẢ
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { val: 'All', label: 'Tất cả phân khúc' },
                { val: 'under-20', label: 'Dưới 20 triệu' },
                { val: '20-30', label: 'Từ 20 - 30 triệu' },
                { val: 'over-30', label: 'Trên 30 triệu' }
              ].map(item => (
                <label key={item.val} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '13px', color: priceFilter === item.val ? '#ff2a2a' : '#aaa', transition: 'color 0.2s' }}>
                  <input type="radio" name="price" checked={priceFilter === item.val} onChange={() => setPriceFilter(item.val)} style={{ accentColor: '#ff2a2a', cursor: 'pointer' }} />
                  {item.label}
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* KHU VỰC DANH SÁCH SẢN PHẨM BÊN PHẢI */}
        <main style={{ flex: 3.5 }}>
          
          {/* THANH ĐIỀU KHIỂN & SẮP XẾP */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '25px', 
            background: '#0a0a0a', 
            padding: '15px 20px', 
            borderRadius: '4px', 
            border: '1px solid #16161a' 
          }}>
            <span style={{ fontSize: '13px', color: '#aaa' }}>
              Tìm thấy <strong style={{ color: '#ff2a2a' }}>{sortedProducts.length}</strong> máy phù hợp
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
              <span style={{ color: '#888' }}>Sắp xếp:</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: '6px 12px', border: '1px solid #222', borderRadius: '4px', background: '#111', color: '#fff', cursor: 'pointer', outline: 'none' }}>
                <option value="default">Mặc định sản phẩm</option>
                <option value="price-asc">Giá từ thấp đến cao ↑</option>
                <option value="price-desc">Giá từ cao đến thấp ↓</option>
              </select>
            </div>
          </div>

          {/* LƯỚI CARD SẢN PHẨM PREMIUM DARK */}
          {sortedProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0', background: '#0a0a0a', borderRadius: '4px', border: '1px solid #16161a', color: '#666' }}>
              <span style={{ fontSize: '40px' }}>🔍</span>
              <p style={{ marginTop: '15px', fontSize: '14px' }}>Không tìm thấy mẫu laptop nào khớp với bộ lọc hiện tại.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
              {sortedProducts.map(product => (
                <div key={product.id} style={{ 
                  background: '#0a0a0a', 
                  borderRadius: '4px', 
                  padding: '18px', 
                  border: '1px solid #16161a', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'space-between', 
                  position: 'relative',
                  transition: 'all 0.2s ease-in-out'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#ff2a2a'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#16161a'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  
                  {/* Nhãn trả góp 0% */}
                  {product.isInstallment && (
                    <span style={{ position: 'absolute', top: '12px', left: '12px', background: '#ff2a2a', color: '#fff', padding: '3px 8px', borderRadius: '2px', fontSize: '10px', fontWeight: 'bold', zIndex: 2, letterSpacing: '0.5px' }}>
                      TRẢ GÓP 0%
                    </span>
                  )}

                  {/* Vùng Ảnh Sản Phẩm (Bọc nền nhẹ cho ảnh nổi bật) */}
                  <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', display: 'block', textAlign: 'center', marginBottom: '15px', background: '#111', padding: '15px 0', borderRadius: '2px' }}>
                    <img src={product.img} alt={product.name} style={{ width: '85%', height: 'auto', maxHeight: '140px', objectFit: 'contain' }} />
                  </Link>

                  {/* Vùng Thông Tin */}
                  <div>
                    <span style={{ fontSize: '10px', color: '#ff2a2a', background: 'rgba(255,42,42,0.1)', padding: '2px 8px', borderRadius: '2px', fontWeight: 'bold', letterSpacing: '0.5px' }}>
                      {product.brand.toUpperCase()}
                    </span>
                    
                    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: '#fff' }}>
                      <h4 style={{ margin: '10px 0', fontSize: '14px', lineHeight: '1.4', height: '40px', overflow: 'hidden', fontWeight: '600' }}>
                        {product.name}
                      </h4>
                    </Link>

                    {/* Thông số kỹ thuật tóm tắt kiểu Dark-Gaming */}
                    <div style={{ background: '#111115', padding: '10px', borderRadius: '2px', fontSize: '11px', color: '#999', display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '15px', border: '1px solid #16161a' }}>
                      <span>📟 CPU: {product.cpu}</span>
                      <span>⚡ RAM: {product.ram} | 🎮 GPU: {product.gpu}</span>
                    </div>
                  </div>

                  {/* Giá & Nút hành động chuẩn Đỏ-Đen */}
                  <div>
                    <p style={{ color: '#ff2a2a', fontSize: '17px', fontWeight: 'bold', margin: '0 0 12px 0', letterSpacing: '0.5px' }}>
                      {product.price.toLocaleString()}đ
                    </p>
                    <button style={{ 
                      width: '100%', 
                      padding: '11px', 
                      background: 'transparent', 
                      color: '#ff2a2a', 
                      border: '1px solid #ff2a2a', 
                      borderRadius: '2px', 
                      fontSize: '12px', 
                      fontWeight: 'bold', 
                      cursor: 'pointer', 
                      letterSpacing: '0.5px',
                      transition: 'all 0.2s' 
                    }} 
                    onMouseEnter={(e) => { e.target.style.background = '#ff2a2a'; e.target.style.color = '#fff'; }}
                    onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#ff2a2a'; }}
                    >
                      🛒 THÊM VÀO GIỎ
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </main>

      </div>
    </div>
  );
}