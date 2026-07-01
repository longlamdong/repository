import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, CreditCard, ChevronRight, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

const Cart = ({ cartItems, onUpdateQty, onRemoveFromCart, onClearCart }) => {
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [orderCreated, setOrderCreated] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const formatVND = (num) => {
    return num.toLocaleString('vi-VN') + ' đ';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  // Calculate item subtotal
  const getItemPrice = (item) => {
    return item.discountPrice || item.price;
  };

  const cartSubtotal = cartItems.reduce(
    (acc, item) => acc + getItemPrice(item) * item.qty,
    0
  );

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setLoading(true);
    setErrorMsg('');

    const orderData = {
      customer,
      items: cartItems.map((item) => ({
        product: item._id,
        quantity: item.qty,
        price: getItemPrice(item)
      })),
      totalAmount: cartSubtotal
    };

    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      });

      const data = await res.json();

      if (res.ok) {
        setOrderCreated(data);
        onClearCart();
        
        // Trigger celebration confetti
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
      } else {
        setErrorMsg(data.message || 'Có lỗi xảy ra khi tạo đơn hàng. Vui lòng thử lại.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Lỗi kết nối máy chủ. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  if (orderCreated) {
    return (
      <section className="section-padding" style={{ backgroundColor: '#070708', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: '650px' }}>
          <div className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center', border: '1px solid var(--border-color)' }}>
            <div style={{ color: 'var(--success)', display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <CheckCircle2 size={64} />
            </div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem' }}>Đặt Hàng Thành Công!</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem', lineHeight: '1.6' }}>
              Mã đơn hàng của bạn là: <span style={{ color: '#fff', fontWeight: 'bold' }}>#{orderCreated._id}</span>.<br />
              Đội ngũ nhân viên ShopLaptop sẽ liên hệ xác nhận đơn hàng qua số điện thoại <span style={{ color: 'var(--accent-red)', fontWeight: '600' }}>{orderCreated.customer.phone}</span> của bạn trong ít phút.
            </p>

            <div style={{
              backgroundColor: 'var(--bg-primary)',
              padding: '1.2rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              textAlign: 'left',
              marginBottom: '2rem',
              fontSize: '0.85rem'
            }}>
              <h4 style={{ color: '#fff', marginBottom: '0.6rem', fontWeight: '700' }}>Thông Tin Giao Hàng:</h4>
              <p style={{ color: 'var(--text-secondary)' }}><strong>Người nhận:</strong> {orderCreated.customer.name}</p>
              <p style={{ color: 'var(--text-secondary)' }}><strong>Địa chỉ nhận hàng:</strong> {orderCreated.customer.address}</p>
              <p style={{ color: 'var(--text-secondary)' }}><strong>Tổng tiền thanh toán:</strong> <span style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>{formatVND(orderCreated.totalAmount)}</span></p>
            </div>

            <Link to="/products" className="btn btn-primary">
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding" style={{ backgroundColor: '#070708', minHeight: '90vh' }}>
      <div className="container">
        
        {/* Title */}
        <div style={{ marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingBag size={28} className="text-red" /> Giỏ Hàng Của Bạn
          </h2>
        </div>

        {cartItems.length === 0 ? (
          <div className="glass-panel" style={{ padding: '5rem 2rem', textAlign: 'center', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '1rem' }}>Giỏ hàng đang trống</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Bạn chưa thêm sản phẩm laptop nào vào giỏ hàng của mình.
            </p>
            <Link to="/products" className="btn btn-primary">
              Xem danh sách laptop
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '2.5rem' }} className="grid-cols-2">
            
            {/* Left: Items list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="glass-panel"
                  style={{
                    padding: '1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.2rem',
                    border: '1px solid var(--border-color)',
                    position: 'relative'
                  }}
                >
                  {/* Image */}
                  <div style={{
                    width: '80px',
                    height: '80px',
                    backgroundColor: '#0a0a0c',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.5rem'
                  }}>
                    <img src={item.image} alt={item.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </div>

                  {/* Info details */}
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.4rem', paddingRight: '1.5rem' }}>
                      {item.name}
                    </h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                      Danh mục: {item.category}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent-red)' }}>
                        {formatVND(getItemPrice(item))}
                      </span>
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', overflow: 'hidden', backgroundColor: 'var(--bg-primary)' }}>
                    <button
                      onClick={() => onUpdateQty(item._id, item.qty - 1)}
                      style={{ padding: '0.4rem 0.6rem', cursor: 'pointer' }}
                      disabled={item.qty <= 1}
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ fontSize: '0.85rem', width: '20px', textAlign: 'center', fontWeight: 'bold' }}>
                      {item.qty}
                    </span>
                    <button
                      onClick={() => onUpdateQty(item._id, item.qty + 1)}
                      style={{ padding: '0.4rem 0.6rem', cursor: 'pointer' }}
                      disabled={item.qty >= item.countInStock}
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  {/* Trash delete */}
                  <button
                    onClick={() => onRemoveFromCart(item._id)}
                    style={{
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: '0.5rem',
                      marginLeft: '0.5rem'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-red)'}
                    onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                    title="Xóa khỏi giỏ hàng"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            {/* Right: Customer Delivery Form & Checkout Summary */}
            <div className="glass-panel" style={{ padding: '2rem', border: '1px solid var(--border-color)', height: 'fit-content' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                Thông Tin Thanh Toán
              </h3>

              <form onSubmit={handleCheckout}>
                {errorMsg && (
                  <div style={{
                    padding: '0.8rem 1rem',
                    backgroundColor: 'rgba(216,45,45,0.1)',
                    border: '1px solid rgba(216,45,45,0.3)',
                    color: 'var(--accent-red)',
                    borderRadius: '6px',
                    marginBottom: '1.5rem',
                    fontSize: '0.875rem'
                  }}>
                    {errorMsg}
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label">Họ và tên người nhận *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={customer.name}
                    onChange={handleInputChange}
                    placeholder="Nguyễn Văn A"
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Số điện thoại liên hệ *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={customer.phone}
                    onChange={handleInputChange}
                    placeholder="0987654321"
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Địa chỉ nhận hàng *</label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={customer.address}
                    onChange={handleInputChange}
                    placeholder="Số 10, ngõ 18 Gia Giáp, Cầu Giấy, Hà Nội"
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Địa chỉ Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={customer.email}
                    onChange={handleInputChange}
                    placeholder="nguyenvana@gmail.com"
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Ghi chú đơn hàng (nếu có)</label>
                  <textarea
                    name="notes"
                    value={customer.notes}
                    onChange={handleInputChange}
                    placeholder="Giao hàng ngoài giờ hành chính, gọi trước khi giao..."
                    className="form-control"
                    style={{ minHeight: '60px' }}
                  />
                </div>

                {/* Subtotal review */}
                <div style={{
                  borderTop: '1px solid var(--border-color)',
                  marginTop: '1.5rem',
                  paddingTop: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                    <span>Tạm tính ({cartItems.reduce((acc, i) => acc + i.qty, 0)} sản phẩm)</span>
                    <span>{formatVND(cartSubtotal)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginBottom: '0.8rem', fontSize: '0.9rem' }}>
                    <span>Phí vận chuyển</span>
                    <span style={{ color: 'var(--success)' }}>Miễn phí</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', fontSize: '1.15rem', fontWeight: 800 }}>
                    <span>Tổng tiền thanh toán</span>
                    <span style={{ color: 'var(--accent-red)' }}>{formatVND(cartSubtotal)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '0.8rem', gap: '0.5rem' }}
                >
                  {loading ? 'Đang xử lý...' : (
                    <>
                      <CreditCard size={16} /> Xác nhận đặt hàng
                    </>
                  )}
                </button>
              </form>
            </div>

          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;
