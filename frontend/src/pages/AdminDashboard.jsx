import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, LogOut, PackageOpen, ClipboardList, MailOpen, Plus, Trash2, Edit3, CheckSquare, RefreshCw, Users } from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Redirect to unified login if no token
  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  // Dashboard Tabs
  const [activeTab, setActiveTab] = useState('products');

  // Loaded DB data
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [users, setUsers] = useState([]);

  // Product CRUD Form status
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Gaming',
    price: '',
    discountPrice: '',
    image: '',
    description: '',
    countInStock: 10,
    isFeatured: false,
    specs: {
      cpu: '',
      ram: '',
      storage: '',
      vga: '',
      screen: '',
      battery: ''
    }
  });

  const [loadingData, setLoadingData] = useState(false);

  // 1. Authenticate Admin
  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) {
        setToken(data.token);
        localStorage.setItem('adminToken', data.token);
        setUsername('');
        setPassword('');
      } else {
        setAuthError(data.message || 'Sai tài khoản hoặc mật khẩu.');
      }
    } catch (err) {
      console.error(err);
      setAuthError('Lỗi kết nối máy chủ.');
    }
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('userInfo');
    window.dispatchEvent(new Event('authChange'));
    navigate('/login');
  };

  // 2. Fetch Data according to current Tab
  const fetchData = async () => {
    if (!token) return;
    setLoadingData(true);
    const headers = { Authorization: `Bearer ${token}` };

    try {
      if (activeTab === 'products') {
        const res = await fetch('http://localhost:5000/api/products');
        const data = await res.json();
        setProducts(data);
      } else if (activeTab === 'orders') {
        const res = await fetch('http://localhost:5000/api/orders', { headers });
        if (res.status === 401) return handleLogout();
        const data = await res.json();
        setOrders(data);
      } else if (activeTab === 'contacts') {
        const res = await fetch('http://localhost:5000/api/contacts', { headers });
        if (res.status === 401) return handleLogout();
        const data = await res.json();
        setContacts(data);
      } else if (activeTab === 'users') {
        const res = await fetch('http://localhost:5000/api/auth/users', { headers });
        if (res.status === 401) return handleLogout();
        const data = await res.json();
        setUsers(data);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token, activeTab]);

  // 3. Product Form handlers
  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith('spec_')) {
      const specName = name.replace('spec_', '');
      setProductForm((prev) => ({
        ...prev,
        specs: { ...prev.specs, [specName]: value }
      }));
    } else {
      setProductForm((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleCreateOrUpdateProduct = async (e) => {
    e.preventDefault();
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    };

    const method = editingId ? 'PUT' : 'POST';
    const endpoint = editingId
      ? `http://localhost:5000/api/products/${editingId}`
      : 'http://localhost:5000/api/products';

    const payload = {
      ...productForm,
      price: Number(productForm.price),
      discountPrice: productForm.discountPrice ? Number(productForm.discountPrice) : undefined,
      countInStock: Number(productForm.countInStock)
    };

    try {
      const res = await fetch(endpoint, {
        method,
        headers,
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setFormOpen(false);
        setEditingId(null);
        resetProductForm();
        fetchData();
      } else {
        const data = await res.json();
        alert(data.message || 'Lưu sản phẩm thất bại.');
      }
    } catch (err) {
      console.error(err);
      alert('Lỗi kết nối máy chủ.');
    }
  };

  const handleEditProductClick = (p) => {
    setEditingId(p._id);
    setProductForm({
      name: p.name,
      category: p.category,
      price: p.price,
      discountPrice: p.discountPrice || '',
      image: p.image,
      description: p.description,
      countInStock: p.countInStock,
      isFeatured: p.isFeatured,
      specs: { ...p.specs }
    });
    setFormOpen(true);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Bạn chắc chắn muốn xóa sản phẩm laptop này?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        fetchData();
      } else {
        alert('Xóa sản phẩm thất bại.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const resetProductForm = () => {
    setProductForm({
      name: '',
      category: 'Gaming',
      price: '',
      discountPrice: '',
      image: '',
      description: '',
      countInStock: 10,
      isFeatured: false,
      specs: {
        cpu: '',
        ram: '',
        storage: '',
        vga: '',
        screen: '',
        battery: ''
      }
    });
    setEditingId(null);
  };

  // 4. Order status change
  const handleUpdateOrderStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchData();
      } else {
        alert('Cập nhật trạng thái thất bại.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 5. Contact Ticket Read Status
  const handleMarkContactRead = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/contacts/${id}/read`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 6. Delete User Account
  const handleDeleteUser = async (id) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa tài khoản này? Khách hàng sẽ không thể đăng nhập được nữa.')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/auth/users/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        fetchData();
      } else {
        alert('Xóa tài khoản thất bại.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Format currency
  const formatVND = (num) => {
    return num ? num.toLocaleString('vi-VN') + ' đ' : '';
  };

  // Render loading state if not logged in (will redirect via useEffect)
  if (!token) {
    return (
      <div style={{ backgroundColor: '#070708', minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Đang chuyển hướng đến trang đăng nhập...</p>
      </div>
    );
  }

  // Dashboard Interface
  return (
    <section className="section-padding" style={{ backgroundColor: '#070708', minHeight: '90vh' }}>
      <div className="container" style={{ maxWidth: '1400px' }}>
        
        {/* Dashboard Header Banner */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '1.5rem',
          marginBottom: '2.5rem'
        }}>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>ShopLaptop Admin Dashboard</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Đăng nhập với tư cách: <span style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>Administrator</span></p>
          </div>
          
          <div style={{ display: 'flex', gap: '0.8rem' }}>
            <button onClick={fetchData} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', gap: '0.4rem' }}>
              <RefreshCw size={14} /> Làm mới
            </button>
            <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', gap: '0.4rem', border: '1px solid rgba(216,45,45,0.4)', color: 'var(--accent-red)' }}>
              <LogOut size={14} /> Đăng xuất
            </button>
          </div>
        </div>

        {/* Inner layout panel */}
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '2.5rem' }} className="grid-cols-2">
          
          {/* Navigation Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button
              onClick={() => { setActiveTab('products'); setFormOpen(false); }}
              className={`btn ${activeTab === 'products' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ justifyContent: 'flex-start', padding: '0.8rem 1.2rem', gap: '0.8rem' }}
            >
              <PackageOpen size={18} /> Quản lý sản phẩm
            </button>

            <button
              onClick={() => { setActiveTab('orders'); setFormOpen(false); }}
              className={`btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ justifyContent: 'flex-start', padding: '0.8rem 1.2rem', gap: '0.8rem' }}
            >
              <ClipboardList size={18} /> Quản lý đơn hàng
            </button>

            <button
              onClick={() => { setActiveTab('contacts'); setFormOpen(false); }}
              className={`btn ${activeTab === 'contacts' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ justifyContent: 'flex-start', padding: '0.8rem 1.2rem', gap: '0.8rem' }}
            >
              <MailOpen size={18} /> Hộp thư liên hệ
            </button>

            <button
              onClick={() => { setActiveTab('users'); setFormOpen(false); }}
              className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ justifyContent: 'flex-start', padding: '0.8rem 1.2rem', gap: '0.8rem' }}
            >
              <Users size={18} /> Quản lý tài khoản
            </button>
          </div>

          {/* Core Panel Content */}
          <div className="glass-panel" style={{ padding: '2rem', border: '1px solid var(--border-color)', minHeight: '60vh' }}>
            {loadingData && (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem 0' }}>
                <span className="text-red">Đang đồng bộ dữ liệu...</span>
              </div>
            )}

            {/* A. PRODUCTS TAB */}
            {activeTab === 'products' && !loadingData && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Bộ sưu tập Laptop ({products.length})</h3>
                  {!formOpen && (
                    <button onClick={() => { resetProductForm(); setFormOpen(true); }} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', gap: '0.4rem' }}>
                      <Plus size={14} /> Thêm sản phẩm mới
                    </button>
                  )}
                </div>

                {/* Product Add/Edit Form Box */}
                {formOpen && (
                  <form onSubmit={handleCreateOrUpdateProduct} className="glass-panel" style={{ padding: '1.8rem', border: '1px solid var(--border-color)', marginBottom: '2rem', backgroundColor: 'var(--bg-primary)' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.2rem', color: 'var(--accent-red)' }}>
                      {editingId ? 'Cập nhật thông tin laptop' : 'Nhập thông tin laptop mới'}
                    </h4>

                    {/* Standard Fields */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1rem' }} className="grid-cols-2">
                      <div className="form-group">
                        <label className="form-label">Tên sản phẩm *</label>
                        <input type="text" name="name" required value={productForm.name} onChange={handleFormChange} className="form-control" placeholder="Laptop MSI Raider GE78 HX..." />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phân khúc / Danh mục *</label>
                        <select name="category" value={productForm.category} onChange={handleFormChange} className="form-control" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                          <option value="Gaming">Gaming</option>
                          <option value="Creator">Creator</option>
                          <option value="Thin & Light">Thin & Light</option>
                          <option value="Business">Business</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }} className="grid-cols-3">
                      <div className="form-group">
                        <label className="form-label">Giá gốc (VND) *</label>
                        <input type="number" name="price" required value={productForm.price} onChange={handleFormChange} className="form-control" placeholder="68990000" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Giá khuyến mãi (VND)</label>
                        <input type="number" name="discountPrice" value={productForm.discountPrice} onChange={handleFormChange} className="form-control" placeholder="65990000" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Số lượng trong kho *</label>
                        <input type="number" name="countInStock" required value={productForm.countInStock} onChange={handleFormChange} className="form-control" />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Đường dẫn hình ảnh (URL) *</label>
                      <input type="text" name="image" required value={productForm.image} onChange={handleFormChange} className="form-control" placeholder="https://images.unsplash.com/..." />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Mô tả tóm tắt sản phẩm *</label>
                      <textarea name="description" required value={productForm.description} onChange={handleFormChange} className="form-control" placeholder="Nhập mô tả sản phẩm..." style={{ minHeight: '60px' }} />
                    </div>

                    {/* Specifications Section Fields */}
                    <h5 style={{ fontSize: '0.9rem', marginBottom: '0.8rem', color: '#fff', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                      Cấu hình phần cứng chi tiết:
                    </h5>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-cols-2">
                      <div className="form-group">
                        <label className="form-label">Bộ vi xử lý (CPU) *</label>
                        <input type="text" name="spec_cpu" required value={productForm.specs.cpu} onChange={handleFormChange} className="form-control" placeholder="Intel Core i9-14900HX" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Bộ nhớ RAM *</label>
                        <input type="text" name="spec_ram" required value={productForm.specs.ram} onChange={handleFormChange} className="form-control" placeholder="32GB DDR5 5600MHz" />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-cols-2">
                      <div className="form-group">
                        <label className="form-label">Ổ cứng SSD *</label>
                        <input type="text" name="spec_storage" required value={productForm.specs.storage} onChange={handleFormChange} className="form-control" placeholder="2TB NVMe PCIe SSD" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Card đồ họa (GPU) *</label>
                        <input type="text" name="spec_vga" required value={productForm.specs.vga} onChange={handleFormChange} className="form-control" placeholder="NVIDIA RTX 4080 12GB" />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-cols-2">
                      <div className="form-group">
                        <label className="form-label">Màn hình hiển thị *</label>
                        <input type="text" name="spec_screen" required value={productForm.specs.screen} onChange={handleFormChange} className="form-control" placeholder='17" QHD+ IPS 240Hz' />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Dung lượng Pin *</label>
                        <input type="text" name="spec_battery" required value={productForm.specs.battery} onChange={handleFormChange} className="form-control" placeholder="4-cell, 99.9Whr" />
                      </div>
                    </div>

                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                      <input type="checkbox" name="isFeatured" id="isFeatured" checked={productForm.isFeatured} onChange={handleFormChange} style={{ cursor: 'pointer', width: '16px', height: '16px' }} />
                      <label htmlFor="isFeatured" style={{ cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>Hiển thị sản phẩm ở trang chủ (Featured Product)</label>
                    </div>

                    {/* Actions button */}
                    <div style={{ display: 'flex', gap: '0.8rem' }}>
                      <button type="submit" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.8rem' }}>
                        {editingId ? 'Cập nhật sản phẩm' : 'Đăng bán laptop'}
                      </button>
                      <button type="button" onClick={() => { setFormOpen(false); resetProductForm(); }} className="btn btn-secondary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.8rem' }}>
                        Hủy bỏ
                      </button>
                    </div>
                  </form>
                )}

                {/* Products Table list */}
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid var(--border-color)', color: 'var(--text-secondary)', textAlign: 'left' }}>
                        <th style={{ padding: '0.8rem' }}>Ảnh</th>
                        <th style={{ padding: '0.8rem' }}>Tên Laptop</th>
                        <th style={{ padding: '0.8rem' }}>Phân khúc</th>
                        <th style={{ padding: '0.8rem' }}>Giá bán</th>
                        <th style={{ padding: '0.8rem' }}>Số lượng</th>
                        <th style={{ padding: '0.8rem', textAlign: 'right' }}>Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((p) => (
                        <tr key={p._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                          <td style={{ padding: '0.8rem' }}>
                            <img src={p.image} alt={p.name} style={{ width: '40px', height: '40px', objectFit: 'contain', backgroundColor: '#0a0a0c', padding: '2px', borderRadius: '4px' }} />
                          </td>
                          <td style={{ padding: '0.8rem', fontWeight: 600, maxWidth: '280px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</td>
                          <td style={{ padding: '0.8rem' }}><span className="badge badge-red" style={{ fontSize: '0.7rem' }}>{p.category}</span></td>
                          <td style={{ padding: '0.8rem', color: 'var(--accent-red)', fontWeight: 'bold' }}>{formatVND(p.discountPrice || p.price)}</td>
                          <td style={{ padding: '0.8rem' }}>{p.countInStock}</td>
                          <td style={{ padding: '0.8rem', textAlign: 'right' }}>
                            <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                              <button onClick={() => handleEditProductClick(p)} className="btn-icon" style={{ width: '30px', height: '30px' }} title="Sửa">
                                <Edit3 size={12} />
                              </button>
                              <button onClick={() => handleDeleteProduct(p._id)} className="btn-icon" style={{ width: '30px', height: '30px', color: 'var(--accent-red)', borderColor: 'rgba(216,45,45,0.2)' }} title="Xóa">
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* B. ORDERS TAB */}
            {activeTab === 'orders' && !loadingData && (
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '1.5rem' }}>Đơn đặt hàng khách hàng ({orders.length})</h3>

                {orders.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>Chưa có đơn hàng nào được tạo.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {orders.map((order) => (
                      <div key={order._id} className="glass-panel" style={{ padding: '1.5rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                        
                        {/* Order Meta details */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem', marginBottom: '0.8rem', flexWrap: 'wrap', gap: '0.8rem' }}>
                          <div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Mã đơn:</span>{' '}
                            <strong style={{ fontSize: '0.85rem' }}>#{order._id}</strong>
                            <span style={{ marginLeft: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Ngày tạo:</span>{' '}
                            <span style={{ fontSize: '0.8rem' }}>{new Date(order.createdAt).toLocaleString('vi-VN')}</span>
                          </div>
                          <div>
                            {/* Status Controller dropdown */}
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginRight: '0.5rem' }}>Trạng thái:</span>
                            <select
                              value={order.status}
                              onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                              className="form-control"
                              style={{
                                display: 'inline-block',
                                width: '130px',
                                padding: '0.2rem 0.5rem',
                                fontSize: '0.75rem',
                                backgroundColor: 'var(--bg-secondary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '4px',
                                cursor: 'pointer'
                              }}
                            >
                              <option value="Pending">Chờ xác nhận</option>
                              <option value="Processing">Đang chuẩn bị</option>
                              <option value="Shipping">Đang giao hàng</option>
                              <option value="Completed">Đã hoàn thành</option>
                              <option value="Cancelled">Đã hủy</option>
                            </select>
                          </div>
                        </div>

                        {/* Customer Delivery info */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem', fontSize: '0.8rem' }} className="grid-cols-2">
                          <div>
                            <h5 style={{ color: '#fff', marginBottom: '0.4rem', fontWeight: 700 }}>Thông tin nhận hàng:</h5>
                            <p><span style={{ color: 'var(--text-muted)' }}>Họ tên:</span> {order.customer.name}</p>
                            <p><span style={{ color: 'var(--text-muted)' }}>Điện thoại:</span> {order.customer.phone}</p>
                            <p><span style={{ color: 'var(--text-muted)' }}>Địa chỉ:</span> {order.customer.address}</p>
                            <p><span style={{ color: 'var(--text-muted)' }}>Email:</span> {order.customer.email}</p>
                            {order.customer.notes && <p><span style={{ color: 'var(--text-muted)' }}>Ghi chú:</span> <em>"{order.customer.notes}"</em></p>}
                          </div>
                          
                          {/* Order items lists */}
                          <div>
                            <h5 style={{ color: '#fff', marginBottom: '0.4rem', fontWeight: 700 }}>Sản phẩm đặt mua:</h5>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                              {order.items.map((item, index) => (
                                <li key={index} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dotted var(--border-color)', paddingBottom: '0.2rem' }}>
                                  <span style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {item.product ? item.product.name : '(Sản phẩm đã bị xóa)'}
                                  </span>
                                  <span>
                                    {item.quantity} x {formatVND(item.price)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '0.9rem', color: 'var(--accent-red)', marginTop: '0.8rem' }}>
                              <span>Tổng thanh toán:</span>
                              <span>{formatVND(order.totalAmount)}</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* C. CONTACT INBOX TAB */}
            {activeTab === 'contacts' && !loadingData && (
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '1.5rem' }}>Hộp thư góp ý & tư vấn ({contacts.length})</h3>

                {contacts.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>Hộp thư của bạn hiện đang trống.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                    {contacts.map((contact) => (
                      <div
                        key={contact._id}
                        className="glass-panel"
                        style={{
                          padding: '1.5rem',
                          border: '1px solid var(--border-color)',
                          backgroundColor: 'var(--bg-primary)',
                          position: 'relative'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.6rem', marginBottom: '0.8rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <div>
                            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>{contact.name}</span>
                            <span style={{ marginLeft: '1rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>{contact.email} | {contact.phone}</span>
                          </div>
                          
                          <div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '0.8rem' }}>
                              {new Date(contact.createdAt).toLocaleString('vi-VN')}
                            </span>
                            {contact.status === 'Unread' ? (
                              <span className="badge badge-red" style={{ fontSize: '0.65rem' }}>Mới</span>
                            ) : (
                              <span className="badge" style={{ fontSize: '0.65rem', border: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>Đã đọc</span>
                            )}
                          </div>
                        </div>

                        {contact.subject && (
                          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--accent-red)' }}>
                            Chủ đề: {contact.subject}
                          </h4>
                        )}

                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', whiteSpace: 'pre-wrap', marginBottom: '1rem' }}>
                          {contact.message}
                        </p>

                        {contact.status === 'Unread' && (
                          <button
                            onClick={() => handleMarkContactRead(contact._id)}
                            className="btn btn-secondary"
                            style={{ padding: '0.3rem 0.8rem', fontSize: '0.7rem', gap: '0.3rem', borderRadius: '4px' }}
                          >
                            <CheckSquare size={12} /> Đánh dấu đã đọc
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {/* D. USERS TAB */}
            {activeTab === 'users' && !loadingData && (
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '1.5rem' }}>Quản lý tài khoản khách hàng ({users.length})</h3>

                {users.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>Chưa có tài khoản khách hàng nào.</p>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                      <thead>
                        <tr style={{ borderBottom: '2px solid var(--border-color)', color: '#fff' }}>
                          <th style={{ padding: '0.8rem' }}>Họ và tên</th>
                          <th style={{ padding: '0.8rem' }}>Email</th>
                          <th style={{ padding: '0.8rem' }}>Điện thoại</th>
                          <th style={{ padding: '0.8rem' }}>Địa chỉ</th>
                          <th style={{ padding: '0.8rem' }}>Ngày đăng ký</th>
                          <th style={{ padding: '0.8rem', textAlign: 'center' }}>Thao tác</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u) => (
                          <tr key={u._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <td style={{ padding: '0.8rem', fontWeight: 600 }}>{u.name}</td>
                            <td style={{ padding: '0.8rem' }}>{u.email}</td>
                            <td style={{ padding: '0.8rem' }}>{u.phone || 'Chưa cung cấp'}</td>
                            <td style={{ padding: '0.8rem' }}>{u.address || 'Chưa cung cấp'}</td>
                            <td style={{ padding: '0.8rem' }}>{new Date(u.createdAt).toLocaleDateString('vi-VN')}</td>
                            <td style={{ padding: '0.8rem', textAlign: 'center' }}>
                              <button
                                onClick={() => handleDeleteUser(u._id)}
                                className="btn btn-outline"
                                style={{
                                  padding: '0.3rem 0.6rem',
                                  fontSize: '0.7rem',
                                  borderColor: 'rgba(216,45,45,0.3)',
                                  color: 'var(--accent-red)',
                                  borderRadius: '4px',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.3rem',
                                  cursor: 'pointer'
                                }}
                              >
                                <Trash2 size={12} /> Xóa
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};

export default AdminDashboard;
