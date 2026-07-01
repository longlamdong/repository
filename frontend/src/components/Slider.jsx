import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const slides = [
  {
    title: 'NEW GAMING SHOWCASE',
    subtitle: 'MSI TITAN 18 HX',
    desc: 'Trải nghiệm đỉnh cao công nghệ với chip Core i9 thế hệ 14, RTX 4090 và màn hình MiniLED đầu tiên trên thế giới.',
    tag: 'FLAGSHIP GAMING',
    bg: 'linear-gradient(135deg, #110303 0%, #200404 50%, #070708 100%)',
    img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop&q=60',
    link: '/products?category=Gaming'
  },
  {
    title: 'LIGHT UP THE BATTLEFIELD',
    subtitle: 'MSI RAIDER GE78 HX',
    desc: 'Sự kiêu hãnh của game thủ chuyên nghiệp. Dải LED Matrix Mystic Light 16 triệu màu chạy dọc thân máy siêu đỉnh.',
    tag: 'RGB MATRIX SHOW',
    bg: 'linear-gradient(135deg, #07071c 0%, #0d0f2b 50%, #070708 100%)',
    img: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=60',
    link: '/products?category=Gaming'
  },
  {
    title: 'PREMIUM AI GRAPHICS LAPTOP',
    subtitle: 'STEALTH 16 AI STUDIO',
    desc: 'Mỏng nhẹ di động hoàn mỹ. Vỏ kim loại magiê-nhôm tinh xảo kết hợp cùng chip Intel Core Ultra xử lý AI siêu tốc.',
    tag: 'CREATOR & AI POWER',
    bg: 'linear-gradient(135deg, #0d1e18 0%, #07120d 50%, #070708 100%)',
    img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=60',
    link: '/products?category=Creator'
  }
];

const Slider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div style={{
      position: 'relative',
      height: '520px',
      overflow: 'hidden',
      borderBottom: '1px solid #1a1a20',
      backgroundColor: '#070708'
    }}>
      {slides.map((slide, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: slide.bg,
            display: 'flex',
            alignItems: 'center',
            opacity: idx === current ? 1 : 0,
            transform: `scale(${idx === current ? 1 : 1.05})`,
            transition: 'opacity 0.8s ease, transform 0.8s ease',
            zIndex: idx === current ? 2 : 1,
            pointerEvents: idx === current ? 'auto' : 'none'
          }}
        >
          <div className="container" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            gap: '2rem'
          }}>
            {/* Slide Info */}
            <div style={{ maxWidth: '550px', animation: idx === current ? 'fadeInUp 0.8s ease forwards' : 'none' }}>
              <span className="badge badge-red" style={{ marginBottom: '1rem', padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}>
                {slide.tag}
              </span>
              <h4 style={{
                color: 'var(--accent-red)',
                fontSize: '1.1rem',
                letterSpacing: '0.15em',
                marginBottom: '0.5rem',
                textTransform: 'uppercase'
              }}>
                {slide.title}
              </h4>
              <h2 style={{
                fontSize: '3rem',
                lineHeight: '1.1',
                marginBottom: '1rem',
                fontWeight: 900
              }}>
                {slide.subtitle}
              </h2>
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '1.05rem',
                marginBottom: '2rem',
                lineHeight: '1.6'
              }}>
                {slide.desc}
              </p>
              <a href={slide.link} className="btn btn-primary">
                Xem Ngay
              </a>
            </div>

            {/* Slide Image */}
            <div style={{
              flex: '1',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              maxWidth: '550px',
              animation: idx === current ? 'fadeInUp 0.8s ease 0.2s forwards' : 'none',
              opacity: 0,
              transform: 'translateY(20px)'
            }}>
              <img
                src={slide.img}
                alt={slide.subtitle}
                style={{
                  width: '100%',
                  maxHeight: '340px',
                  objectFit: 'contain',
                  borderRadius: '12px',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.7), 0 0 40px rgba(216,45,45,0.1)'
                }}
              />
            </div>
          </div>
        </div>
      ))}

      {/* Manual Control Buttons */}
      <button
        onClick={prevSlide}
        className="btn-icon"
        style={{
          position: 'absolute',
          left: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          opacity: 0.7,
          backgroundColor: 'rgba(17,17,19,0.8)'
        }}
      >
        <ArrowLeft size={18} />
      </button>
      <button
        onClick={nextSlide}
        className="btn-icon"
        style={{
          position: 'absolute',
          right: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          opacity: 0.7,
          backgroundColor: 'rgba(17,17,19,0.8)'
        }}
      >
        <ArrowRight size={18} />
      </button>

      {/* Dots Indicator */}
      <div style={{
        position: 'absolute',
        bottom: '1.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10,
        display: 'flex',
        gap: '0.6rem'
      }}>
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            style={{
              width: idx === current ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              backgroundColor: idx === current ? 'var(--accent-red)' : 'var(--text-muted)',
              transition: 'var(--transition-fast)',
              cursor: 'pointer'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
