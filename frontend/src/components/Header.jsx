import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Search, Terminal } from 'lucide-react';

const Header = ({ cartCount }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('userInfo');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    const checkAuth = () => {
      const saved = localStorage.getItem('userInfo');
      setUser(saved ? JSON.parse(saved) : null);
    };
    window.addEventListener('authChange', checkAuth);
    return () => window.removeEventListener('authChange', checkAuth);
  }, []);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="glass-panel" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderRadius: 0,
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      borderBottom: '1px solid #1a1a20',
      backgroundColor: 'rgba(7, 7, 8, 0.9)',
      padding: '1rem 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo / Brand */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.25rem',
            fontWeight: 900,
            letterSpacing: '0.05em',
            color: '#fff'
          }}>
            SHOP<span style={{ color: 'var(--accent-red)' }}>LAPTOP</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', gap: '2rem' }}>
          {[
            { name: 'Trang Chủ', path: '/' },
            { name: 'Sản Phẩm', path: '/products' },
            { name: 'Giới Thiệu', path: '/about' },
            { name: 'Tin Tức', path: '/news' },
            { name: 'Liên Hệ', path: '/contact' }
          ].map((link, idx) => (
            <Link
              key={idx}
              to={link.path}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                fontWeight: 600,
                letterSpacing: '0.03em',
                color: isActive(link.path) ? 'var(--accent-red)' : 'var(--text-secondary)',
                position: 'relative',
                padding: '0.25rem 0'
              }}
              onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-red)'}
              onMouseOut={(e) => {
                if (!isActive(link.path)) {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              {link.name}
              {isActive(link.path) && (
                <span style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  backgroundColor: 'var(--accent-red)',
                  borderRadius: '2px'
                }} />
              )}
            </Link>
          ))}
        </nav>

        {/* Action icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative' }}>
          {/* Search bar toggle input */}
          {searchOpen ? (
            <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', position: 'absolute', right: '110%', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
              <input
                type="text"
                placeholder="Tìm kiếm laptop..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="form-control"
                style={{
                  width: '200px',
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.85rem',
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: '18px',
                  border: '1px solid var(--accent-red)'
                }}
              />
            </form>
          ) : null}

          {/* Search Button */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="btn-icon"
            style={{ width: '36px', height: '36px' }}
          >
            <Search size={16} />
          </button>

          {/* Cart Link */}
          <Link
            to="/cart"
            className="btn-icon"
            style={{ width: '36px', height: '36px', position: 'relative' }}
          >
            <ShoppingCart size={16} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                backgroundColor: 'var(--accent-red)',
                color: '#fff',
                fontSize: '0.7rem',
                fontWeight: 'bold',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 8px rgba(216, 45, 45, 0.6)'
              }}>
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Profile / Login Link */}
          <Link
            to="/login"
            className="btn-icon"
            style={{ 
              width: 'auto', 
              height: '36px', 
              padding: user ? '0 0.8rem' : '0', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.4rem',
              borderRadius: '20px',
              border: user ? '1px solid rgba(216, 45, 45, 0.3)' : 'none',
              backgroundColor: user ? 'rgba(216, 45, 45, 0.05)' : 'transparent',
              textDecoration: 'none'
            }}
            title={user ? `Tài khoản: ${user.name || user.username}` : "Đăng nhập / Đăng ký"}
          >
            <User size={16} style={{ color: user ? 'var(--accent-red)' : 'inherit' }} />
            {user && (
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff', maxWidth: '80px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.name || user.username}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
