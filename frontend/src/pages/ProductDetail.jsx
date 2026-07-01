import React from 'react';
import { X, Cpu, HardDrive, Monitor, ShieldCheck, ShoppingCart, HelpCircle } from 'lucide-react';

const ProductDetail = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  const { name, category, price, discountPrice, image, description, specs, countInStock } = product;

  // Format currency
  const formatVND = (num) => {
    return num.toLocaleString('vi-VN') + ' đ';
  };

  const discountPercent = discountPrice
    ? Math.round(((price - discountPrice) / price) * 100)
    : 0;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '2rem'
    }}>
      {/* Modal Container */}
      <div className="glass-panel animate-fade-in" style={{
        position: 'relative',
        width: '100%',
        maxWidth: '1000px',
        maxHeight: '90vh',
        overflowY: 'auto',
        border: '1px solid var(--border-color)',
        padding: '2.5rem',
        backgroundColor: 'var(--bg-secondary)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="btn-icon"
          style={{
            position: 'absolute',
            top: '1.2rem',
            right: '1.2rem',
            width: '36px',
            height: '36px',
            backgroundColor: 'var(--bg-tertiary)'
          }}
        >
          <X size={18} />
        </button>

        {/* Modal Content Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.2fr', gap: '2.5rem' }} className="grid-cols-2">
          
          {/* Left: Product Image Box */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0a0a0c',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            padding: '2rem',
            minHeight: '350px'
          }}>
            <img
              src={image}
              alt={name}
              style={{
                maxWidth: '100%',
                maxHeight: '320px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.5))'
              }}
            />
          </div>

          {/* Right: Specs & Cart Add */}
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            
            {/* Badges and Categories */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.8rem' }}>
              <span className="badge badge-red">{category}</span>
              {discountPrice && (
                <span className="badge badge-green">TIẾT KIỆM {discountPercent}%</span>
              )}
              <span className={`badge ${countInStock > 0 ? 'badge-green' : 'badge-red'}`} style={{ backgroundColor: countInStock > 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(216, 45, 45, 0.1)' }}>
                {countInStock > 0 ? `Còn hàng (${countInStock})` : 'Hết hàng'}
              </span>
            </div>

            {/* Product Name */}
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '1rem', lineHeight: '1.3' }}>
              {name}
            </h2>

            {/* Prices */}
            <div style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '1rem',
              marginBottom: '1.5rem',
              backgroundColor: 'var(--bg-primary)',
              padding: '0.8rem 1.2rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)'
            }}>
              {discountPrice ? (
                <>
                  <span style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--accent-red)' }}>
                    {formatVND(discountPrice)}
                  </span>
                  <span style={{ fontSize: '1rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                    {formatVND(price)}
                  </span>
                </>
              ) : (
                <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#fff' }}>
                  {formatVND(price)}
                </span>
              )}
            </div>

            {/* Short description */}
            <p style={{
              fontSize: '0.875rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.6',
              marginBottom: '1.5rem'
            }}>
              {description}
            </p>

            {/* Spec Sheet Table */}
            <h4 style={{ marginBottom: '0.6rem', fontSize: '0.9rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Thông số kỹ thuật chi tiết
            </h4>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: 'var(--bg-primary)',
              borderRadius: '8px',
              overflow: 'hidden',
              border: '1px solid var(--border-color)',
              marginBottom: '2rem'
            }}>
              {[
                { label: 'Bộ vi xử lý (CPU)', value: specs.cpu, icon: <Cpu size={14} /> },
                { label: 'Bộ nhớ RAM', value: specs.ram, icon: <HardDrive size={14} /> },
                { label: 'Ổ cứng SSD', value: specs.storage, icon: <HardDrive size={14} /> },
                { label: 'Card đồ họa (VGA)', value: specs.vga, icon: <Cpu size={14} /> },
                { label: 'Màn hình hiển thị', value: specs.screen, icon: <Monitor size={14} /> },
                { label: 'Dung lượng Pin', value: specs.battery, icon: <ShieldCheck size={14} /> }
              ].map((row, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '150px 1fr',
                    padding: '0.6rem 1rem',
                    borderBottom: idx === 5 ? 'none' : '1px solid var(--border-color)',
                    fontSize: '0.8rem',
                    alignItems: 'center'
                  }}
                >
                  <span style={{ fontWeight: '600', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    {row.icon}
                    {row.label}
                  </span>
                  <span style={{ color: '#fff' }}>{row.value}</span>
                </div>
              ))}
            </div>

            {/* Add to Cart Actions */}
            <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem' }}>
              <button
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="btn btn-primary"
                style={{ flex: 1, padding: '1rem', gap: '0.5rem' }}
                disabled={countInStock <= 0}
              >
                <ShoppingCart size={18} /> {countInStock > 0 ? 'Thêm vào giỏ hàng' : 'Tạm hết hàng'}
              </button>
              
              <button
                onClick={onClose}
                className="btn btn-secondary"
                style={{ padding: '1rem' }}
              >
                Đóng
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
