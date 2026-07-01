import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    title: 'Đánh giá chi tiết MSI Titan 18 HX: Quái vật gaming mạnh mẽ nhất 2026',
    desc: 'Sở hữu chip Core i9-14900HX cùng GPU Geforce RTX 4090, chiếc laptop này mang trong mình hiệu năng của một dàn máy PC Desktop cao cấp nhất hiện nay.',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop&q=60',
    date: '25/06/2026',
    author: 'Quốc Bảo',
    category: 'Đánh Giá'
  },
  {
    id: 2,
    title: 'MSI chính thức ra mắt dải sản phẩm laptop AI Studio mới tích hợp NPU Intel Ultra',
    desc: 'Thế hệ vi xử lý Intel Core Ultra mang lại khả năng xử lý AI cục bộ vượt trội mà không cần kết nối Internet, hứa hẹn thay đổi quy trình làm việc của designer.',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=60',
    date: '20/06/2026',
    author: 'Khánh Linh',
    category: 'Công Nghệ'
  },
  {
    id: 3,
    title: 'Bí kíp tối ưu hóa Windows 11 giúp tăng 15% FPS khi chơi game trên Laptop Gaming',
    desc: 'Hướng dẫn chi tiết cách tinh chỉnh Registry, bật chế độ Game Mode và tối ưu driver đồ họa NVIDIA GeForce giúp tăng tốc game đáng kể.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=60',
    date: '18/06/2026',
    author: 'Admin',
    category: 'Thủ Thuật'
  },
  {
    id: 4,
    title: 'Nên mua MSI Cyborg 15 hay Thin 15 trong phân khúc dưới 20 triệu đồng?',
    desc: 'So sánh chi tiết về thiết kế bán trong suốt độc đáo của Cyborg 15 và thiết kế vỏ nhôm phay xước siêu mỏng của Thin 15 giúp bạn đưa ra lựa chọn sáng suốt.',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=60',
    date: '15/06/2026',
    author: 'Văn Minh',
    category: 'Tư Vấn'
  },
  {
    id: 5,
    title: 'Tại sao tản nhiệt Cooler Boost của MSI lại được coi là hệ thống làm mát tối tân?',
    desc: 'Khám phá cấu tạo đặc biệt của các ống đồng dẫn nhiệt và thiết kế cánh quạt độc quyền của MSI giúp làm mát CPU/GPU chỉ trong vài giây.',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=60',
    date: '10/06/2026',
    author: 'Thế Anh',
    category: 'Công Nghệ'
  },
  {
    id: 6,
    title: 'Top 5 tựa game AAA đáng chơi thử nhất trên màn hình OLED 240Hz của MSI',
    desc: 'Trải nghiệm màu sắc đen tuyệt đối và độ tương phản HDR đỉnh cao của màn hình OLED trên dòng laptop Stealth 16 AI Studio với loạt game đình đám này.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=60',
    date: '05/06/2026',
    author: 'GameK',
    category: 'Giải Trí'
  }
];

const News = () => {
  return (
    <section className="section-padding" style={{ backgroundColor: '#070708', minHeight: '90vh' }}>
      <div className="container">
        
        {/* Title */}
        <div style={{ marginBottom: '3.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
          <span className="badge badge-red" style={{ marginBottom: '0.8rem' }}>Tin tức công nghệ</span>
          <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Bản Tin ShopLaptop</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Cập nhật nhanh nhất tin tức phần cứng máy tính, đánh giá sản phẩm và các thủ thuật game hữu ích.
          </p>
        </div>

        {/* Featured News Hero Box */}
        <div className="glass-panel" style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '2.5rem',
          padding: '2rem',
          marginBottom: '3rem',
          border: '1px solid var(--border-color)'
        }} >
          <div>
            <img
              src={newsItems[0].image}
              alt={newsItems[0].title}
              style={{
                width: '100%',
                maxHeight: '340px',
                objectFit: 'cover',
                borderRadius: '8px',
                border: '1px solid var(--border-color)'
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="badge badge-red">{newsItems[0].category}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Calendar size={12} /> {newsItems[0].date}
              </span>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', lineHeight: '1.3' }}>
              {newsItems[0].title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '2rem' }}>
              {newsItems[0].desc}
            </p>
            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <User size={12} /> Tác giả: {newsItems[0].author}
              </span>
              <a href="#" className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                Đọc bài viết <ArrowRight size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* News Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.8rem' }} className="grid-cols-3">
          {newsItems.slice(1).map((item) => (
            <div key={item.id} className="glow-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ height: '180px', overflow: 'hidden', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
                <span className="badge badge-red" style={{ position: 'absolute', top: '0.8rem', left: '0.8rem', zIndex: 2 }}>
                  {item.category}
                </span>
              </div>

              <div style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', gap: '0.8rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Calendar size={12} /> {item.date}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <User size={12} /> {item.author}
                  </span>
                </div>
                
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.8rem', lineHeight: '1.4', height: '58px', overflow: 'hidden' }}>
                  {item.title}
                </h4>
                
                <p style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.8rem',
                  lineHeight: '1.5',
                  marginBottom: '1.5rem',
                  height: '72px',
                  overflow: 'hidden',
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical'
                }}>
                  {item.desc}
                </p>

                <a href="#" className="btn btn-outline" style={{ marginTop: 'auto', alignSelf: 'flex-start', padding: '0.4rem 1rem', fontSize: '0.75rem', width: '100%' }}>
                  Đọc thêm
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default News;
