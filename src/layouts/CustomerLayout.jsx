import { Link } from 'react-router-dom';

export default function CustomerLayout({ children }) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#0a0a0a', color: '#fff' }}>
      
      {/* HEADER PREMIUM DARK */}
      <header style={{ 
  background: '#000000', 
  padding: '20px 8%', 
  display: 'flex', 
  alignItems: 'center', 
  borderBottom: '1px solid #111', 
  position: 'sticky', 
  top: 0, 
  zIndex: 1000 
}}>
  {/* 1. Bên trái để trống (hoặc dùng flex: 1) để đẩy menu ra giữa giống Ảnh 1 */}
  <div style={{ flex: 1 }}></div>
  
  {/* 2. Menu điều hướng CĂN GIỮA hoàn toàn */}
  <nav style={{ display: 'flex', gap: '40px' }}>
    <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.5px' }}>Trang Chủ</Link>
    <Link to="/products" style={{ color: '#fff', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.5px' }}>Sản Phẩm</Link>
    <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.5px' }}>Giới Thiệu</Link>
    <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.5px' }}>Tin Tức</Link>
    <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.5px' }}>Liên Hệ</Link>
  </nav>

  {/* 3. Cụm icon bên phải sắp xếp đúng thứ tự Ảnh 1 */}
  <div style={{ flex: 1, display: 'flex', gap: '25px', justifyContent: 'flex-end', alignItems: 'center' }}>
    <span style={{ cursor: 'pointer', fontSize: '16px', opacity: 0.9 }}>📺</span> {/* Icon giống tivi/live */}
    
    <Link to="/cart" style={{ color: '#fff', textDecoration: 'none', position: 'relative', fontSize: '16px' }}>
      🛒
      <span style={{ position: 'absolute', top: '-8px', right: '-10px', background: '#ff2a2a', borderRadius: '50%', padding: '1px 5px', fontSize: '10px', fontWeight: 'bold' }}>2</span>
    </Link>
    
    <Link to="/login" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px' }}>👤</Link>
    
    <span style={{ cursor: 'pointer', fontSize: '16px', marginLeft: '10px' }}>🔍</span> {/* Kháng kính lúp nằm ngoài cùng */}
  </div>
</header>

      {/* MAIN CONTENT NỀN TỐI */}
      <main style={{ flex: 1, background: '#0f0f10' }}>
        {children}
      </main>

      {/* FOOTER 3 CỘT CHUYÊN NGHIỆP */}
      <footer style={{ background: '#000000', color: '#999', padding: '60px 8% 20px', fontSize: '14px', borderTop: '1px solid #111' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: '40px', marginBottom: '40px' }}>
          {/* Cột thông tin liên hệ */}
          <div>
            <h4 style={{ color: '#fff', marginBottom: '20px', fontSize: '16px' }}>DRAGONCORE PC</h4>
            <p style={{ margin: '8px 0', lineHeight: '1.6' }}>Địa chỉ: *****</p>
            <p style={{ margin: '8px 0' }}>Điện thoại: 0776757672</p>
            <p style={{ margin: '8px 0' }}>Email: 4ccd@gmail.com</p>
            <p style={{ margin: '8px 0' }}>Hotline: 1900 2026</p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <span style={{ background: '#1a1a1a', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}>🌐</span>
              <span style={{ background: '#1a1a1a', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}>📺</span>
              <span style={{ background: '#1a1a1a', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}>💬</span>
            </div>
          </div>

          {/* Cột Sản phẩm */}
          <div>
            <h4 style={{ color: '#ff2a2a', marginBottom: '20px', fontSize: '15px', fontWeight: 'bold' }}>Sản Phẩm</h4>
            <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2.2' }}>
              <li><span style={{ cursor: 'pointer' }}>Card Đồ Họa</span></li>
              <li><span style={{ cursor: 'pointer' }}>CPU / Bộ vi xử lý</span></li>
              <li><span style={{ cursor: 'pointer' }}>Main Board</span></li>
              <li><span style={{ cursor: 'pointer' }}>Ram & SSD</span></li>
              <li><span style={{ cursor: 'pointer' }}>Tản Nhiệt Cao Cấp</span></li>
            </ul>
          </div>

          {/* Cột Hỗ trợ */}
          <div>
            <h4 style={{ color: '#ff2a2a', marginBottom: '20px', fontSize: '15px', fontWeight: 'bold' }}>Hỗ Trợ</h4>
            <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2.2' }}>
              <li><span style={{ cursor: 'pointer' }}>Help Center</span></li>
              <li><span style={{ cursor: 'pointer' }}>Liên Hệ Với Chúng Tôi</span></li>
              <li><span style={{ cursor: 'pointer' }}>Chính Sách Bảo Hành</span></li>
              <li><span style={{ cursor: 'pointer' }}>Chính Sách Đổi Trả</span></li>
              <li><span style={{ cursor: 'pointer' }}>Hướng Dẫn Lắp Ráp</span></li>
            </ul>
          </div>

          {/* Cột Công ty */}
          <div>
            <h4 style={{ color: '#ff2a2a', marginBottom: '20px', fontSize: '15px', fontWeight: 'bold' }}>Công Ty</h4>
            <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2.2' }}>
              <li><span style={{ cursor: 'pointer' }}>Về Chúng Tôi</span></li>
              <li><span style={{ cursor: 'pointer' }}>Cộng Đồng Dragon PC</span></li>
              <li><span style={{ cursor: 'pointer' }}>Privacy Policy</span></li>
              <li><span style={{ cursor: 'pointer' }}>Terms of Service</span></li>
            </ul>
          </div>
        </div>

        <hr style={{ borderColor: '#111', margin: '20px 0' }} />

        {/* Thanh bản quyền & Tag chứng nhận phía đáy */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
          <p style={{ margin: 0, fontSize: '13px' }}>© 2026 DragonCore. All rights reserved. Privacy · Terms · Cookies</p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <span style={{ background: '#111', border: '1px solid #222', padding: '5px 15px', borderRadius: '20px', fontSize: '12px', color: '#ffcc00' }}>★ 50.000 người dùng tin tưởng</span>
            <span style={{ background: '#111', border: '1px solid #222', padding: '5px 15px', borderRadius: '20px', fontSize: '12px', color: '#00ffcc' }}>🛡️ Bảo Hành 3 Năm Chính Hãng</span>
          </div>
        </div>
      </footer>
    </div>
  );
}