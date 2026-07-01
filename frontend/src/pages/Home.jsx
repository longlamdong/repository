import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Slider from '../components/Slider';
import ProductCard from '../components/ProductCard';
import { Cpu, CpuIcon, Layers, Server, Video, Sparkles, Trophy, Users, ShieldCheck, Heart } from 'lucide-react';

const Home = ({ onAddToCart, onViewDetail }) => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch featured products from back-end API
    fetch('http://localhost:5000/api/products')
      .then((res) => res.json())
      .then((data) => {
        // Filter featured or take first 5
        const featured = data.filter((p) => p.isFeatured).slice(0, 5);
        setFeaturedProducts(featured.length > 0 ? featured : data.slice(0, 5));
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching featured products:', err);
        setLoading(false);
      });
  }, []);

  const solutions = [
    { title: '3D Design & Animation', desc: 'Dành cho thiết kế đồ họa 3D phức tạp', icon: <Layers size={28} />, path: '/products?category=Creator' },
    { title: '3D Rendering', desc: 'Sức mạnh CPU & GPU kết xuất hình ảnh', icon: <Video size={28} />, path: '/products?category=Gaming' },
    { title: 'CAD & Architecture', desc: 'Tối ưu cho kiến trúc sư và bản vẽ kỹ thuật', icon: <Server size={28} />, path: '/products?category=Creator' },
    { title: 'Photo & Video Editing', desc: 'Màn hình màu chuẩn chỉnh 100% sRGB', icon: <Sparkles size={28} />, path: '/products?category=Thin %26 Light' },
    { title: 'Machine Learning & AI', desc: 'Phần cứng chuyên dụng xử lý mạng nơ-ron', icon: <Cpu size={28} />, path: '/products?category=Gaming' },
    { title: 'Game Streaming', desc: 'Vừa chiến game vừa live stream siêu mượt', icon: <CpuIcon size={28} />, path: '/products?category=Gaming' }
  ];

  return (
    <div>
      {/* Hero Banner Slider */}
      <Slider />

      {/* Solutions Section */}
      <section className="section-padding" style={{ backgroundColor: '#0c0c0e' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="badge badge-red" style={{ marginBottom: '0.8rem' }}>Giải pháp tối ưu</span>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 800 }}>
              Giải pháp PC Đồ họa Chuyên Nghiệp
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              Mang lại cấu hình phần cứng tối ưu nhất phục vụ cho các mục tiêu công việc đòi hỏi hiệu năng đỉnh cao.
            </p>
          </div>

          <div className="grid-cols-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {solutions.map((sol, idx) => (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.2rem',
                  transition: 'var(--transition-normal)',
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-red)';
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 20px rgba(216,45,45,0.08)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  color: 'var(--accent-red)',
                  backgroundColor: 'rgba(216,45,45,0.08)',
                  width: '56px',
                  height: '56px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {sol.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', fontWeight: 700 }}>{sol.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.5' }}>{sol.desc}</p>
                </div>
                <Link to={sol.path} className="btn btn-outline" style={{ marginTop: 'auto', alignSelf: 'flex-start', padding: '0.4rem 1rem', fontSize: '0.75rem' }}>
                  Xem Thêm
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us teaser */}
      <section className="section-padding" style={{ backgroundColor: '#070708', borderTop: '1px solid #1a1a20', borderBottom: '1px solid #1a1a20' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }} className="grid-cols-2">
            <div>
              <img
                src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=60"
                alt="MSI Setup"
                style={{
                  width: '100%',
                  borderRadius: '12px',
                  border: '1px solid var(--border-color)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
                }}
              />
            </div>
            <div>
              <span className="badge badge-red" style={{ marginBottom: '0.8rem' }}>Về chúng tôi</span>
              <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem', fontWeight: 800 }}>
                ShopLaptop - Uy Tín Hàng Đầu
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.2rem', lineHeight: '1.7' }}>
                ShopLaptop là đơn vị chuyên cung cấp PC cấu hình cao, máy trạm (workstation) và đặc biệt là dòng laptop gaming MSI chính hãng phục vụ đa dạng nhu cầu của các game thủ, đồ họa viên chuyên nghiệp.
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.7' }}>
                Với hơn 10 năm kinh nghiệm trong ngành lắp đặt máy tính, cam kết mang đến những sản phẩm chất lượng cao cùng chính sách bảo hành hậu mãi uy tín tốt nhất toàn quốc.
              </p>
              <Link to="/about" className="btn btn-primary">
                Xem thêm chi tiết
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight Featured Products */}
      <section className="section-padding" style={{ backgroundColor: '#0c0c0e' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem' }}>
            <div>
              <span className="badge badge-red" style={{ marginBottom: '0.8rem' }}>Đặc sắc nhất</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Top 5 Sản Phẩm Nổi Bật</h2>
            </div>
            <Link to="/products" className="btn btn-outline" style={{ fontSize: '0.8rem' }}>
              Tất Cả Sản Phẩm
            </Link>
          </div>

          {loading ? (
            <div className="grid-cols-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="glass-panel skeleton" style={{ height: '380px' }} />
              ))}
            </div>
          ) : (
            <div className="grid-cols-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewDetail={onViewDetail}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* MSI Highlights */}
      <section className="section-padding" style={{ backgroundColor: '#070708', borderTop: '1px solid #1a1a20' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="badge badge-red" style={{ marginBottom: '0.8rem' }}>ĐIỂM NỔI BẬT CỦA MSI</span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Sức mạnh tạo nên khác biệt</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }} className="grid-cols-4">
            {[
              {
                title: 'Hiệu năng mạnh mẽ',
                desc: 'Trang bị CPU Intel Core HX / AMD Ryzen mới nhất và card đồ họa NVIDIA GeForce RTX series hỗ trợ trí tuệ nhân tạo AI.',
                icon: <Trophy size={32} />
              },
              {
                title: 'Màn hình chất lượng cao',
                desc: 'Màn hình IPS/OLED độ phân giải 2K-4K tần số quét cao lên tới 240Hz, màu sắc chuẩn đồ họa DCI-P3 100% cực nét.',
                icon: <ShieldCheck size={32} />
              },
              {
                title: 'Tản nhiệt Cooler Boost',
                desc: 'Công nghệ tản nhiệt độc quyền của MSI với hệ thống ống đồng kép và quạt siêu nhỏ tối ưu luồng khí mát, giảm thiểu tiếng ồn.',
                icon: <Layers size={32} />
              },
              {
                title: 'Thời lượng pin cực khủng',
                desc: 'Trang bị viên pin lớn tối đa lên đến 99.9Whr đáp ứng nhu cầu làm việc và sáng tạo nội dung không lo gián đoạn.',
                icon: <Heart size={32} />
              }
            ].map((feature, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '2rem', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                <div style={{ color: 'var(--accent-red)', marginBottom: '1.2rem', display: 'flex', justifyContent: 'center' }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.8rem', fontWeight: 700 }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: '1.6' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section style={{ backgroundColor: '#111113', padding: '3.5rem 0', borderTop: '1px solid #1a1a20' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center' }} className="grid-cols-4">
            {[
              { num: '10+', text: 'Năm kinh nghiệm trong lĩnh vực PC' },
              { num: '5000+', text: 'Khách hàng tin tưởng ủng hộ' },
              { num: '100+', text: 'Mẫu Laptop đa dạng cấu hình' },
              { num: '98%', text: 'Khách hàng hài lòng dịch vụ' }
            ].map((metric, idx) => (
              <div key={idx}>
                <h2 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--accent-red)', marginBottom: '0.25rem', fontFamily: 'var(--font-heading)' }}>
                  {metric.num}
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{metric.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
