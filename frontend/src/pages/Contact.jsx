import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('http://localhost:5000/api/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({
          name: '',
          phone: '',
          email: '',
          subject: '',
          message: ''
        });
      } else {
        const data = await res.json();
        setErrorMsg(data.message || 'Gửi tin nhắn thất bại. Vui lòng kiểm tra lại.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Lỗi kết nối máy chủ. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-padding" style={{ backgroundColor: '#070708', minHeight: '90vh' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="badge badge-red" style={{ marginBottom: '0.8rem' }}>LIÊN HỆ VỚI MSI</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '1rem' }}>
            Chúng tôi luôn sẵn sàng lắng nghe bạn
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Hãy liên hệ với chúng tôi để nhận tư vấn cấu hình laptop gaming hoàn hảo nhất cho nhu cầu của bạn!
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '3rem' }} className="grid-cols-2">
          
          {/* Left: Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              Thông Tin Liên Hệ
            </h3>

            <div className="glass-panel" style={{ padding: '1.8rem', display: 'flex', alignItems: 'flex-start', gap: '1.2rem', border: '1px solid var(--border-color)' }}>
              <div style={{ color: 'var(--accent-red)' }}><MapPin size={24} /></div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.3rem' }}>ĐỊA CHỈ CỬA HÀNG</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  18 Gia Giáp, P. Trần Phú, Q. Cầu Giấy, TP. Hà Nội
                </p>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.8rem', display: 'flex', alignItems: 'flex-start', gap: '1.2rem', border: '1px solid var(--border-color)' }}>
              <div style={{ color: 'var(--accent-red)' }}><Phone size={24} /></div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.3rem' }}>SỐ ĐIỆN THOẠI</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>0195757672</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Hotline miễn phí: 1800 8080</p>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.8rem', display: 'flex', alignItems: 'flex-start', gap: '1.2rem', border: '1px solid var(--border-color)' }}>
              <div style={{ color: 'var(--accent-red)' }}><Mail size={24} /></div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.3rem' }}>ĐỊA CHỈ EMAIL</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>support.shoplaptop@gmail.com</p>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.8rem', display: 'flex', alignItems: 'flex-start', gap: '1.2rem', border: '1px solid var(--border-color)' }}>
              <div style={{ color: 'var(--accent-red)' }}><Clock size={24} /></div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.3rem' }}>GIỜ LÀM VIỆC</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  Thứ 2 - Chủ nhật: 8:00 - 21:00
                </p>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="glass-panel" style={{ padding: '2.5rem', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Gửi Tin Nhắn Cho Chúng Tôi
            </h3>

            {submitted ? (
              <div style={{
                textAlign: 'center',
                padding: '3rem 1rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <CheckCircle2 size={56} style={{ color: 'var(--success)' }} />
                <h4 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Gửi Tin Nhắn Thành Công!</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', maxWidth: '350px' }}>
                  Cảm ơn bạn đã liên hệ. Đội ngũ kỹ thuật viên của ShopLaptop sẽ phản hồi lại bạn qua email hoặc số điện thoại trong vòng 24 giờ tới.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn btn-secondary" style={{ marginTop: '1rem' }}>
                  Gửi tin nhắn khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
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

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Họ và tên *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Nguyễn Văn A"
                      className="form-control"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Số điện thoại *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0987654321"
                      className="form-control"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Địa chỉ Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="nguyenvana@gmail.com"
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Chủ đề liên hệ</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Tư vấn nâng cấp RAM, Mua laptop trả góp,..."
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Nội dung tin nhắn *</label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Xin chào, tôi cần tư vấn dòng MSI Raider phục vụ dựng phim 4K..."
                    className="form-control"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '0.8rem', gap: '0.5rem', marginTop: '1rem' }}
                >
                  {loading ? 'Đang gửi...' : (
                    <>
                      <Send size={16} /> Gửi Tin Nhắn
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
