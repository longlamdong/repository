import { Link } from 'react-router-dom';

export default function Home() {
  // Mock data cho 4 phần mềm kết xuất đồ họa phổ biến (Ảnh số 4)
  const RENDER_SOFTWARES = [
    { title: 'CHAOS VANTAGE', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80' },
    { title: 'CORONA RENDER', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80' },
    { title: 'D5 RENDER', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=80' },
    { title: 'LUMION 3D', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80' },
  ];

  // Mock data cho 6 giải pháp cấu hình PC chuyên nghiệp (Ảnh số 6)
  const PC_SOLUTIONS = [
    { name: '3D DESIGN ANIMATION', img: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&q=80' },
    { name: '3D Rendering Siêu Tốc', img: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=400&q=80' },
    { name: 'CAD / ARCHITECTURE', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80' },
    { name: 'Photo & VIDEO EDITING', img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&q=80' },
    { name: 'Machine Learning / AI', img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&q=80' },
    { name: 'Game / High-End Stream', img: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&q=80' },
  ];

  return (
    <div style={{ background: '#0f0f10', paddingBottom: '60px' }}>
      
      {/* SECTION 1: HERO BANNER SHOWCASE GAMING CHUẨN THEO ẢNH 1 */}
<div style={{ 
  position: 'relative', 
  height: '480px', 
  // Sử dụng màu nền Gradient Đỏ - Đen vũ trụ chuẩn MSI, không dùng ảnh phòng khách nữa
  background: 'linear-gradient(115deg, #000000 45%, #660000 70%, #120000 85%, #000000 100%)',
  display: 'flex',
  alignItems: 'center',
  padding: '0 8%',
  overflow: 'hidden',
  borderBottom: '3px solid #ff2a2a'
}}>
  
  {/* KHỐI NỘI DUNG CHỮ BÊN TRÁI */}
  <div style={{ maxWidth: '550px', zIndex: 2 }}>
    
    {/* Cụm Logo MSI | Readers Choice giả lập bằng CSS */}
    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
      {/* Khiên MSI Đỏ */}
      <div style={{ 
        background: '#ff2a2a', 
        color: '#fff', 
        padding: '5px 12px', 
        fontWeight: '900', 
        fontSize: '15px', 
        letterSpacing: '1px',
        borderRadius: '3px',
        transform: 'skewX(-10deg)' // Làm nghiêng chữ kiểu gaming
      }}>
        msi
      </div>
      
      {/* Thanh phân cách dọc */}
      <div style={{ width: '1px', height: '25px', background: '#444' }}></div>
      
      {/* Huy hiệu Tròn Readers Choice giống ảnh 1 */}
      <div style={{ 
        border: '2px double #ff2a2a', 
        borderRadius: '50%', 
        width: '45px', 
        height: '45px', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        color: '#fff',
        fontSize: '7px',
        fontWeight: 'bold',
        textAlign: 'center',
        background: 'rgba(0,0,0,0.6)',
        lineHeight: '1'
      }}>
        <span>READERS</span>
        <span style={{color: '#ff2a2a', fontSize: '9px', fontWeight: '900'}}>PC</span>
        <span>CHOICE</span>
      </div>
    </div>

    {/* Cụm chữ xếp khối dọc - Đổi Font sang Sans-Serif dày, góc cạnh, không dùng font Impact bị lùn nữa */}
    <h1 style={{ 
      color: '#fff', 
      fontSize: '56px', 
      fontWeight: '900', 
      margin: 0, 
      lineHeight: '1.05', 
      letterSpacing: '0px',
      fontFamily: '"Arial Black", sans-serif',
      transform: 'scaleY(1.1)' // Kéo giãn chữ cao lên theo chiều dọc cho ngầu
    }}>
      NEW <br />
      GAMING <br />
      SHOWCASE
    </h1>

    {/* Subtitle mô tả chuẩn chỉ */}
    <p style={{ color: '#aaa', fontSize: '14px', margin: '20px 0 0 0', letterSpacing: '0.5px', fontWeight: '500' }}>
      Come experience all that's new with MSI GAMING products!
    </p>
  </div>

  {/* KHỐI ẢNH LINH KIỆN PC BÊN PHẢI (Đã xử lý hòa trộn nền mượt mà) */}
  <div style={{ 
    position: 'absolute', 
    right: '5%', 
    top: '0', 
    bottom: '0', 
    width: '50%', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    zIndex: 1
  }}>
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Ảnh PC của bạn được áp hiệu ứng trộn để hòa tan viền đen vào nền đỏ của banner */}
      <img 
  src="https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&q=80" 
  alt="PC Build Case" 
  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'hue-rotate(320deg) contrast(1.2)' }} 
/>
    </div>
  </div>

  {/* 3 Dấu chấm chuyển slide dưới đáy */}
  <div style={{ 
    position: 'absolute', 
    bottom: '20px', 
    left: '50%', 
    transform: 'translateX(-50%)', 
    display: 'flex', 
    gap: '10px',
    zIndex: 10 
  }}>
    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff', opacity: 1, cursor: 'pointer' }}></span>
    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff', opacity: 0.4, cursor: 'pointer' }}></span>
    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff', opacity: 0.4, cursor: 'pointer' }}></span>
  </div>

</div>

      {/* SECTION 2: GRID PHẦN MỀM KẾT XUẤT (Ảnh 4 phía dưới) */}
      <div style={{ padding: '40px 8%', marginTop: '-40px', position: 'relative', zIndex: 5 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
          {RENDER_SOFTWARES.map((item, index) => (
            <div key={index} style={{ position: 'relative', height: '160px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.5)', cursor: 'pointer' }}>
              <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', display: 'flex', alignItems: 'flex-end', padding: '15px' }}>
                <h4 style={{ color: '#fff', margin: 0, fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.5px' }}>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: VỀ CHÚNG TÔI - ABOUT DRAGONCORE (Ảnh 5) */}
      <div style={{ padding: '60px 8%', display: 'flex', gap: '50px', alignItems: 'center', background: '#000000' }}>
        <div style={{ flex: 1, height: '320px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #222' }}>
          <img 
            src="https://images.unsplash.com/photo-1626218174358-7769486c4b79?w=600&q=80" 
            alt="PC Build Case" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </div>
        <div style={{ flex: 1.2 }}>
          <h2 style={{ color: '#fff', fontSize: '28px', fontWeight: 'bold', margin: '0 0 20px' }}>Về chúng tôi</h2>
          <p style={{ color: '#aaa', lineHeight: '1.8', fontSize: '15px', marginBottom: '25px' }}>
            DragonCore là đơn vị chuyên nghiệp cung cấp hệ thống PC cấu hình siêu cao, máy trạm chuyên dụng (Workstation) và linh kiện phần cứng chính hãng cao cấp. Với đội ngũ kỹ thuật giàu kinh nghiệm kết hợp cùng quy trình lắp ráp kiểm định khắt khe, DragonCore cam kết mang lại giải pháp máy tính ổn định tuyệt đối về hiệu năng lẫn độ bền bỉ lâu dài.
          </p>
          <button style={{ background: '#ff2a2a', color: '#fff', border: 'none', padding: '10px 28px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }}>
            Xem thêm
          </button>
        </div>
      </div>

      {/* SECTION 4: BANNER DỊCH VỤ RỘNG TOÀN DIỆN (Ảnh 5 phía dưới) */}
      <div style={{ padding: '60px 8% 30px' }}>
        <div style={{ textPadding: 'center', marginBottom: '35px', textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontSize: '28px', fontWeight: 'bold', margin: '0 0 10px' }}>Sản phẩm - Dịch vụ</h2>
          <p style={{ color: '#888', maxW: '600px', margin: '0 auto', fontSize: '14px' }}>
            Mong muốn xây dựng hệ thống máy tính có độ ổn định cao và tối ưu hóa tối đa hiệu suất làm việc của bạn. DragonCore luôn lựa chọn sản phẩm cao cấp và làm việc với phương châm: <span style={{ color: '#ff2a2a', fontWeight: 'bold' }}>"Yêu máy bạn như yêu vợ bạn"</span>.
          </p>
        </div>
        <div style={{ height: '300px', borderRadius: '16px', overflow: 'hidden', position: 'relative' }}>
          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80" alt="Work Service" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }}></div>
        </div>
      </div>

      {/* SECTION 5: 6 GIẢI PHÁP PC ĐỒ HỌA CHUYÊN NGHIỆP (Ảnh 6) */}
      <div style={{ padding: '40px 8%' }}>
        <h3 style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px', letterSpacing: '0.5px' }}>
          Giải pháp PC Đồ họa Chuyên Nghiệp
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
          {PC_SOLUTIONS.map((sol, idx) => (
            <div key={idx} style={{ 
              background: '#121214', 
              borderRadius: '16px', 
              overflow: 'hidden', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              border: '1px solid #1f1f22',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingBottom: '25px',
              textAlign: 'center'
            }}>
              {/* Box ảnh vuông bo góc nhẹ */}
              <div style={{ width: '100%', height: '220px', marginBottom: '20px' }}>
                <img src={sol.img} alt={sol.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              
              {/* Tiêu đề giải pháp */}
              <h4 style={{ color: '#fff', fontSize: '18px', margin: '0 0 20px', fontWeight: 'bold', padding: '0 15px' }}>
                {sol.name}
              </h4>
              
              {/* Nút Xem thêm đỏ hình oval */}
              <button style={{ 
                background: '#ff2a2a', 
                color: '#fff', 
                border: 'none', 
                padding: '8px 30px', 
                borderRadius: '20px', 
                fontSize: '13px', 
                fontWeight: 'bold', 
                cursor: 'pointer',
                transition: 'background 0.3s'
              }}>
                Xem thêm
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}