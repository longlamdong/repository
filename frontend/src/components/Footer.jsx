import React from 'react';
// Inline SVG social icons (lucide-react v0.x doesn't bundle brand icons)
const FacebookIcon = () => (
  React.createElement('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'currentColor' },
    React.createElement('path', { d: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' })
  )
);
const YoutubeIcon = () => (
  React.createElement('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'currentColor' },
    React.createElement('path', { d: 'M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z' }),
    React.createElement('polygon', { points: '9.75 15.02 15.5 12 9.75 8.98 9.75 15.02', fill: '#070708' })
  )
);
const InstagramIcon = () => (
  React.createElement('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
    React.createElement('rect', { x: 2, y: 2, width: 20, height: 20, rx: 5, ry: 5 }),
    React.createElement('path', { d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' }),
    React.createElement('line', { x1: 17.5, y1: 6.5, x2: 17.51, y2: 6.5 })
  )
);

const Footer = () => {
  return (
    <footer className="footer" style={{
      backgroundColor: '#070708',
      borderTop: '1px solid #1a1a20',
      padding: '4rem 0 2rem 0',
      color: '#b3b3b8',
      fontSize: '0.85rem'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr 1fr 1fr',
          gap: '2.5rem',
          marginBottom: '3rem'
        }} className="grid-cols-4">
          
          {/* Brand Info */}
          <div>
            <h3 style={{ color: '#fff', marginBottom: '1.2rem', fontFamily: 'var(--font-heading)', fontSize: '1.2rem' }}>
              MSI <span style={{ color: 'var(--accent-red)' }}>SHOPLAPTOP</span>
            </h3>
            <p style={{ marginBottom: '0.6rem', lineHeight: '1.6' }}>Địa chỉ: 18 Gia Giáp, P. Trần Phú, Q. Cầu Giấy, TP. Hà Nội</p>
            <p style={{ marginBottom: '0.6rem' }}>Điện thoại: 0195757672</p>
            <p style={{ marginBottom: '0.6rem' }}>Email: demo@gmail.com</p>
            <p style={{ marginBottom: '1.2rem' }}>Hotline: 1800 8080</p>
            
            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="btn-icon" style={{ width: '32px', height: '32px' }}>
                <FacebookIcon />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="btn-icon" style={{ width: '32px', height: '32px' }}>
                <YoutubeIcon />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn-icon" style={{ width: '32px', height: '32px' }}>
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h4 style={{ color: '#fff', marginBottom: '1.2rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Sản Phẩm
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li><a href="/products?category=Gaming" style={{ color: '#b3b3b8' }} hover-style={{ color: '#fff' }}>Laptop Gaming</a></li>
              <li><a href="/products?category=Creator" style={{ color: '#b3b3b8' }}>Laptop Đồ Họa</a></li>
              <li><a href="/products?category=Thin %26 Light" style={{ color: '#b3b3b8' }}>Laptop Văn Phòng</a></li>
              <li><a href="/products?category=Business" style={{ color: '#b3b3b8' }}>Laptop Doanh Nhân</a></li>
              <li><a href="/products" style={{ color: '#b3b3b8' }}>Linh Kiện PC</a></li>
              <li><a href="/products" style={{ color: '#b3b3b8' }}>Hệ Thống Tản Nhiệt</a></li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 style={{ color: '#fff', marginBottom: '1.2rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Hỗ Trợ
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li><a href="/contact" style={{ color: '#b3b3b8' }}>Trung Tâm Hỗ Trợ</a></li>
              <li><a href="/contact" style={{ color: '#b3b3b8' }}>Liên Hệ Với Chúng Tôi</a></li>
              <li><a href="/about" style={{ color: '#b3b3b8' }}>Chính Sách Bảo Hành</a></li>
              <li><a href="/about" style={{ color: '#b3b3b8' }}>Chính Sách Đổi Trả</a></li>
              <li><a href="/contact" style={{ color: '#b3b3b8' }}>Hỗ Trợ Kỹ Thuật</a></li>
              <li><a href="/about" style={{ color: '#b3b3b8' }}>Hướng Dẫn Lắp Ráp</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 style={{ color: '#fff', marginBottom: '1.2rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Công Ty
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li><a href="/about" style={{ color: '#b3b3b8' }}>Về Chúng Tôi</a></li>
              <li><a href="/about" style={{ color: '#b3b3b8' }}>Người Đại Diện</a></li>
              <li><a href="/about" style={{ color: '#b3b3b8' }}>Nhà Vận Chuyển</a></li>
              <li><a href="/news" style={{ color: '#b3b3b8' }}>Tuyển Dụng</a></li>
              <li><a href="/about" style={{ color: '#b3b3b8' }}>Chính Sách Bảo Mật</a></li>
              <li><a href="/about" style={{ color: '#b3b3b8' }}>Điều Khoản Dịch Vụ</a></li>
              <li><a href="/admin" style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>Trang Quản Trị</a></li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <hr style={{ border: 'none', borderTop: '1px solid #1a1a20', margin: '2rem 0' }} />

        {/* Legal Credits */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: '#6f6f76',
          fontSize: '0.75rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p>© 2026 ShopLaptop. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="/about" style={{ color: '#6f6f76' }}>Privacy Policy</a>
            <a href="/about" style={{ color: '#6f6f76' }}>Terms of Service</a>
            <a href="/about" style={{ color: '#6f6f76' }}>Cookies Settings</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;


