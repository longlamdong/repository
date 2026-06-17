import { useState } from 'react';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div style={{ maxWidth: '400px', margin: '60px auto', background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
      <h2 style={{ textAlignment: 'center', margin: '0 0 25px 0', color: '#1a1a1a' }}>
        {isLogin ? 'Đăng Nhập Thành Viên' : 'Đăng Ký Tài Khoản'}
      </h2>
      
      <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {!isLogin && (
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Họ và tên</label>
            <input type="text" placeholder="Nhập họ tên đầy đủ" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
        )}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Địa chỉ Email</label>
          <input type="email" placeholder="example@gmail.com" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Mật khẩu</label>
          <input type="password" placeholder="••••••••" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
        </div>

        {isLogin && (
          <div style={{ textAlign: 'right' }}>
            <a href="#" style={{ color: '#ff4d4d', fontSize: '13px', textDecoration: 'none' }}>Quên mật khẩu?</a>
          </div>
        )}

        <button type="submit" style={{ background: '#ff4d4d', color: '#fff', padding: '12px', border: 'none', borderRadius: '4px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>
          {isLogin ? 'Đăng Nhập' : 'Đăng Ký Ngay'}
        </button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#666' }}>
        {isLogin ? 'Chưa có tài khoản? ' : 'Đã có tài khoản rồi? '}
        <span onClick={() => setIsLogin(!isLogin)} style={{ color: '#ff4d4d', cursor: 'pointer', fontWeight: 'bold' }}>
          {isLogin ? 'Đăng ký tại đây' : 'Đăng nhập ngay'}
        </span>
      </div>
    </div>
  );
}