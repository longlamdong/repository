import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, MapPin, KeyRound, LogOut, CheckCircle2, AlertCircle } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  
  // Tabs: 'login' | 'register'
  const [activeTab, setActiveTab] = useState('login');
  
  // Form states
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // User Profile state if already logged in
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('userInfo');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrUsername, password })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        if (data.isAdmin) {
          localStorage.setItem('adminToken', data.token);
          localStorage.setItem('userInfo', JSON.stringify({ name: 'Admin', username: data.username, isAdmin: true }));
          // Dispatch custom event to let Header know we logged in
          window.dispatchEvent(new Event('authChange'));
          navigate('/admin');
        } else {
          localStorage.setItem('userToken', data.token);
          localStorage.setItem('userInfo', JSON.stringify({
            name: data.name,
            email: data.email,
            phone: data.phone,
            address: data.address,
            isAdmin: false
          }));
          window.dispatchEvent(new Event('authChange'));
          setCurrentUser(data);
          setSuccessMsg('Đăng nhập thành công!');
          setTimeout(() => {
            setSuccessMsg('');
            navigate('/');
          }, 1500);
        }
      } else {
        setErrorMsg(data.message || 'Tài khoản hoặc mật khẩu không đúng.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Lỗi kết nối máy chủ.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerForm)
      });

      const data = await res.json();

      if (res.ok) {
        setSuccessMsg('Đăng ký tài khoản thành công! Đang tự động đăng nhập...');
        localStorage.setItem('userToken', data.token);
        localStorage.setItem('userInfo', JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          address: data.address,
          isAdmin: false
        }));
        window.dispatchEvent(new Event('authChange'));
        setCurrentUser(data);
        
        setTimeout(() => {
          setSuccessMsg('');
          navigate('/');
        }, 2000);
      } else {
        setErrorMsg(data.message || 'Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Lỗi kết nối máy chủ.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('userInfo');
    window.dispatchEvent(new Event('authChange'));
    setCurrentUser(null);
    navigate('/');
  };

  if (currentUser) {
    return (
      <section className="section-padding" style={{ backgroundColor: '#070708', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: '550px' }}>
          <div className="glass-panel" style={{ padding: '3rem 2.5rem', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                backgroundColor: 'rgba(216,45,45,0.1)',
                color: 'var(--accent-red)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem auto'
              }}>
                <User size={36} />
              </div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Tài Khoản Của Bạn</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                {currentUser.isAdmin ? 'Quyền hạn: Quản trị viên (Admin)' : 'Thành viên cửa hàng ShopLaptop'}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                <User size={18} style={{ color: 'var(--accent-red)' }} />
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Họ và tên</span>
                  <span style={{ fontWeight: 600 }}>{currentUser.name || currentUser.username}</span>
                </div>
              </div>

              {!currentUser.isAdmin && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                    <Mail size={18} style={{ color: 'var(--accent-red)' }} />
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Email</span>
                      <span>{currentUser.email}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                    <Phone size={18} style={{ color: 'var(--accent-red)' }} />
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Số điện thoại</span>
                      <span>{currentUser.phone || 'Chưa cung cấp'}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                    <MapPin size={18} style={{ color: 'var(--accent-red)' }} />
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Địa chỉ giao hàng</span>
                      <span>{currentUser.address || 'Chưa cung cấp'}</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              {currentUser.isAdmin && (
                <button onClick={() => navigate('/admin')} className="btn btn-primary" style={{ flex: 1 }}>
                  Vào Trang Quản Trị
                </button>
              )}
              <button onClick={handleLogout} className="btn btn-outline" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', borderColor: 'rgba(216,45,45,0.4)', color: 'var(--accent-red)' }}>
                <LogOut size={16} /> Đăng xuất
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding" style={{ backgroundColor: '#070708', minHeight: '90vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: '500px' }}>
        <div className="glass-panel" style={{ padding: '2.5rem', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
          
          {/* Tab Selector */}
          <div style={{ display: 'flex', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)' }}>
            <button
              onClick={() => { setActiveTab('login'); setErrorMsg(''); }}
              style={{
                flex: 1,
                padding: '1rem',
                backgroundColor: 'transparent',
                border: 'none',
                color: activeTab === 'login' ? '#fff' : 'var(--text-secondary)',
                fontWeight: 700,
                borderBottom: activeTab === 'login' ? '2px solid var(--accent-red)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              ĐĂNG NHẬP
            </button>
            <button
              onClick={() => { setActiveTab('register'); setErrorMsg(''); }}
              style={{
                flex: 1,
                padding: '1rem',
                backgroundColor: 'transparent',
                border: 'none',
                color: activeTab === 'register' ? '#fff' : 'var(--text-secondary)',
                fontWeight: 700,
                borderBottom: activeTab === 'register' ? '2px solid var(--accent-red)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              ĐĂNG KÝ
            </button>
          </div>

          {/* Feedback Messages */}
          {errorMsg && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(216,45,45,0.1)',
              border: '1px solid rgba(216,45,45,0.3)',
              color: 'var(--accent-red)',
              padding: '0.8rem 1rem',
              borderRadius: '6px',
              marginBottom: '1.5rem',
              fontSize: '0.85rem'
            }}>
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(46,125,50,0.1)',
              border: '1px solid rgba(46,125,50,0.3)',
              color: 'var(--success)',
              padding: '0.8rem 1rem',
              borderRadius: '6px',
              marginBottom: '1.5rem',
              fontSize: '0.85rem'
            }}>
              <CheckCircle2 size={16} />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Login Form */}
          {activeTab === 'login' ? (
            <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Tài khoản hoặc Email</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    required
                    value={emailOrUsername}
                    onChange={(e) => setEmailOrUsername(e.target.value)}
                    placeholder="Nhập tên đăng nhập hoặc email..."
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem 0.75rem 2.8rem',
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      color: '#fff',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Mật khẩu</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Nhập mật khẩu..."
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem 0.75rem 2.8rem',
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      color: '#fff',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.8rem', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                <KeyRound size={16} />
                {loading ? 'ĐANG ĐĂNG NHẬP...' : 'ĐĂNG NHẬP'}
              </button>
            </form>
          ) : (
            /* Register Form */
            <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Họ và tên</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    name="name"
                    required
                    value={registerForm.name}
                    onChange={handleRegisterChange}
                    placeholder="Nhập họ và tên..."
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem 0.75rem 2.8rem',
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      color: '#fff',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Email</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="email"
                    name="email"
                    required
                    value={registerForm.email}
                    onChange={handleRegisterChange}
                    placeholder="Nhập địa chỉ email..."
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem 0.75rem 2.8rem',
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      color: '#fff',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Mật khẩu</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="password"
                    name="password"
                    required
                    minLength={6}
                    value={registerForm.password}
                    onChange={handleRegisterChange}
                    placeholder="Tối thiểu 6 ký tự..."
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem 0.75rem 2.8rem',
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      color: '#fff',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Số điện thoại</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    name="phone"
                    value={registerForm.phone}
                    onChange={handleRegisterChange}
                    placeholder="Nhập số điện thoại..."
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem 0.75rem 2.8rem',
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      color: '#fff',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Địa chỉ</label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    name="address"
                    value={registerForm.address}
                    onChange={handleRegisterChange}
                    placeholder="Nhập địa chỉ giao hàng..."
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem 0.75rem 2.8rem',
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      color: '#fff',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.8rem', marginTop: '1rem' }}
              >
                {loading ? 'ĐANG TẠO TÀI KHOẢN...' : 'TẠO TÀI KHOẢN'}
              </button>
            </form>
          )}

        </div>
      </div>
    </section>
  );
};

export default Login;
