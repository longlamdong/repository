import React from 'react';
import { ShieldCheck, Heart, Zap, Award } from 'lucide-react';

const About = () => {
  return (
    <div style={{ backgroundColor: '#070708', minHeight: '90vh' }}>
      
      {/* Hero Header */}
      <section style={{
        backgroundImage: 'linear-gradient(rgba(7,7,8,0.7), rgba(7,7,8,0.9)), url("https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1200&auto=format&fit=crop&q=60")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '6rem 0',
        textAlign: 'center',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div className="container">
          <span className="badge badge-red" style={{ marginBottom: '1rem' }}>Về chúng tôi</span>
          <h1 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '1.2rem', letterSpacing: '-0.02em' }}>
            MSI SHOPLAPTOP
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.6' }}>
            Nhà phân phối ủy quyền chính hãng các dòng laptop gaming và máy trạm MSI cao cấp hàng đầu Việt Nam.
          </p>
        </div>
      </section>

      {/* Main Philosophy */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="grid-cols-2">
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800 }}>
                Nâng Tầm Trải Nghiệm Công Nghệ Tiên Phong
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.2rem', lineHeight: '1.7' }}>
                Được thành lập từ năm 2016, ShopLaptop bắt đầu với ước mơ mang những chiến binh rồng MSI mạnh mẽ nhất đến tay cộng đồng game thủ Việt Nam. Trải qua một thập kỷ phát triển, chúng tôi tự hào trở thành điểm đến đáng tin cậy của hàng nghìn khách hàng từ game thủ, lập trình viên cho đến các kiến trúc sư, đồ họa viên chuyên nghiệp.
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.2rem', lineHeight: '1.7' }}>
                Mỗi sản phẩm laptop bán ra đều trải qua quy trình kiểm thử nghiêm ngặt tại cửa hàng để đảm bảo tối ưu hóa hiệu năng, độ ổn định tuyệt đối và nhiệt độ mát mẻ trước khi bàn giao cho người dùng.
              </p>
            </div>
            
            <div className="glass-panel" style={{ padding: '2.5rem', border: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', fontWeight: 700, color: 'var(--accent-red)' }}>
                Giá Trị Cốt Lõi Của Chúng Tôi
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ color: 'var(--accent-red)', marginTop: '0.2rem' }}><Award size={20} /></div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.3rem' }}>Chất Lượng Tiên Quyết</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Chỉ cung cấp hàng chính hãng, đầy đủ giấy tờ, bảo hành chính hãng 2 năm.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ color: 'var(--accent-red)', marginTop: '0.2rem' }}><ShieldCheck size={20} /></div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.3rem' }}>Dịch Vụ Tận Tâm</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Hỗ trợ cài đặt phần mềm, vệ sinh máy và tra keo tản nhiệt trọn đời sản phẩm.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ color: 'var(--accent-red)', marginTop: '0.2rem' }}><Zap size={20} /></div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.3rem' }}>Hiệu Năng Vượt Trội</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Tư vấn giải pháp nâng cấp RAM, SSD phù hợp để tối ưu công việc của bạn.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Grid */}
      <section className="section-padding" style={{ backgroundColor: '#0c0c0e', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="badge badge-red" style={{ marginBottom: '0.8rem' }}>MỤC TIÊU SỨ MỆNH</span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Chặng đường kiến tạo tương lai</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem' }} className="grid-cols-3">
            {[
              {
                title: 'Tầm Nhìn',
                desc: 'Trở thành hệ thống bán lẻ và dịch vụ sửa chữa phần cứng chuyên nghiệp dòng laptop gaming hàng đầu khu vực phía Bắc vào năm 2030.',
                icon: <Zap size={28} />
              },
              {
                title: 'Sứ Mệnh',
                desc: 'Đem lại các công cụ công nghệ ưu việt nhất giúp cộng đồng sáng tạo trẻ nâng tầm kỹ năng nghệ thuật và hiện thực hóa đam mê.',
                icon: <Heart size={28} />
              },
              {
                title: 'Cam Kết',
                desc: 'Đền tiền gấp 10 lần nếu phát hiện linh kiện tráo đổi hoặc hàng giả, bảo hành siêu tốc đổi trả 1-1 trong 30 ngày đầu.',
                icon: <ShieldCheck size={28} />
              }
            ].map((pillar, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                <div style={{ color: 'var(--accent-red)', marginBottom: '1.2rem', display: 'flex', justifyContent: 'center' }}>
                  {pillar.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', fontWeight: 700 }}>{pillar.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: '1.6' }}>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Metrics Timeline */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center' }} className="grid-cols-4">
            {[
              { num: '2016', text: 'Thành lập cửa hàng đầu tiên' },
              { num: '50,000+', text: 'Khách hàng toàn quốc đã phục vụ' },
              { num: '500+', text: 'Dự án PC đồ họa doanh nghiệp' },
              { num: 'Top 1', text: 'Nhà đại lý xuất sắc của MSI' }
            ].map((metric, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '2rem', border: '1px solid var(--border-color)' }}>
                <h3 style={{ fontSize: '2.2rem', color: 'var(--accent-red)', fontWeight: 800, marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
                  {metric.num}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{metric.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
