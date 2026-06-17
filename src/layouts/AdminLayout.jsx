import { Link, useLocation } from 'react-router-dom';

export default function AdminLayout({ children }) {
  const location = useLocation();

  const menuItems = [
    { path: '/admin/dashboard', label: '📊 Thống kê doanh thu' },
    { path: '/admin/products', label: '📦 Quản lý sản phẩm' },
    { path: '/admin/orders', label: '📜 Quản lý đơn hàng' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', background: '#f4f6f9' }}>
      {/* SIDEBAR BÊN TRÁI */}
      <aside style={{ width: '260px', background: '#2c3e50', color: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px', background: '#1a252f', textAlign: 'center', fontSize: '20px', fontWeight: 'bold', borderBottom: '1px solid #34495e' }}>
          🛠️ PENFIVE ADMIN
        </div>
        <nav style={{ flex: 1, padding: '20px 0' }}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} style={{ display: 'block', padding: '15px 25px', color: isActive ? '#fff' : '#b8c7ce', background: isActive ? '#34495e' : 'transparent', textDecoration: 'none', borderLeft: isActive ? '4px solid #3498db' : 'none', fontWeight: isActive ? 'bold' : 'normal', transition: 'all 0.2s' }}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div style={{ padding: '20px', borderTop: '1px solid #34495e', textAlign: 'center' }}>
          <Link to="/" style={{ color: '#e74c3c', textDecoration: 'none', fontWeight: 'bold' }}>↩ Thoát trang Admin</Link>
        </div>
      </aside>

      {/* KHU VỰC NỘI DUNG PHẢI */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* TOPBAR ADMIN */}
        <header style={{ background: '#fff', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
          <h4 style={{ margin: 0, color: '#555' }}>Hệ thống quản lý cửa hàng Laptop</h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontWeight: 'bold', color: '#2c3e50' }}>Cai Hoàng Minh (Admin)</span>
            <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: '#3498db', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>M</div>
          </div>
        </header>

        {/* VIEW PAGES */}
        <main style={{ flex: 1, padding: '30px' }}>
          {children}
        </main>
      </div>
    </div>
  );
}