import { Link } from 'react-router-dom';

export default function CustomerLayout({ children }) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* HEADER */}
      <header style={{ background: '#1a1a1a', color: '#fff', padding: '15px 5%', display: 'flex', justifyContent: 'between', alignItems: 'center', gap: '20px' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '24px', fontWeight: 'bold' }}>
          💻 PenFive <span style={{ color: '#ff4d4d' }}>Laptop</span>
        </Link>
        
        {/* Thanh Tìm Kiếm */}
        <div style={{ flex: 1, maxW: '500px', display: 'flex' }}>
          <input type="text" placeholder="Tìm kiếm laptop, Asus, Dell, MacBook..." style={{ width: '100%', padding: '8px 12px', border: 'none', borderRadius: '4px 0 0 4px', outline: 'none' }} />
          <button style={{ padding: '8px 16px', background: '#ff4d4d', color: '#fff', border: 'none', borderRadius: '0 4px 4px 0', cursor: 'pointer' }}>Tìm</button>
        </div>

        {/* Menu Điều Hướng */}
        <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Sản phẩm</Link>
          <Link to="/cart" style={{ color: '#fff', textDecoration: 'none', position: 'relative' }}>
            🛒 Giỏ hàng
            <span style={{ position: 'absolute', top: '-10px', right: '-12px', background: '#ff4d4d', borderRadius: '50%', padding: '2px 6px', fontSize: '11px' }}>2</span>
          </Link>
          <Link to="/login" style={{ background: '#fff', color: '#1a1a1a', padding: '6px 12px', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold' }}>Đăng nhập</Link>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: '30px 5%', background: '#f9f9f9' }}>
        {children}
      </main>

      {/* FOOTER */}
      <footer style={{ background: '#111', color: '#aaa', textPadding: 'center', padding: '20px', fontSize: '14px', borderTop: '3px solid #ff4d4d' }}>
        <p>© 2026 Nhóm 05 - Website bán laptop Online / PenFive Laptop Website. All rights reserved.</p>
      </footer>
    </div>
  );
}