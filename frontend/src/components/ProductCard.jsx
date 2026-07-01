import React from 'react';
import { Cpu, Monitor, HardDrive, ShoppingCart, Info } from 'lucide-react';

const ProductCard = ({ product, onAddToCart, onViewDetail }) => {
  const { name, category, price, discountPrice, image, specs } = product;

  // Calculate discount percentage
  const discountPercent = discountPrice
    ? Math.round(((price - discountPrice) / price) * 100)
    : 0;

  // Format currency in VND
  const formatVND = (num) => {
    return num.toLocaleString('vi-VN') + ' đ';
  };

  return (
    <div className="glow-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Badge Section */}
      <div style={{
        position: 'absolute',
        top: '0.8rem',
        left: '0.8rem',
        zIndex: 5,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.4rem'
      }}>
        <span className="badge badge-red">{category}</span>
        {discountPrice && (
          <span className="badge badge-green">Giảm {discountPercent}%</span>
        )}
      </div>

      {/* Product Image */}
      <div style={{
        padding: '1.5rem',
        backgroundColor: '#0a0a0c',
        height: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-color)',
        cursor: 'pointer'
      }} onClick={() => onViewDetail(product)}>
        <img
          src={image}
          alt={name}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            transition: 'transform 0.4s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
      </div>

      {/* Product Info */}
      <div style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3
          style={{
            fontSize: '0.95rem',
            lineHeight: '1.4',
            marginBottom: '0.8rem',
            height: '42px',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            cursor: 'pointer',
            fontWeight: '600'
          }}
          onClick={() => onViewDetail(product)}
        >
          {name}
        </h3>

        {/* Specifications Snippet */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.4rem',
          fontSize: '0.75rem',
          color: 'var(--text-secondary)',
          backgroundColor: 'var(--bg-primary)',
          padding: '0.6rem',
          borderRadius: '6px',
          marginBottom: '1rem',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Cpu size={12} className="text-red" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {specs.cpu.split(' (')[0]}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <HardDrive size={12} className="text-red" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {specs.ram} / {specs.storage} / {specs.vga.split(' ')[2] || 'GPU'}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Monitor size={12} className="text-red" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {specs.screen.split(', ')[0]}
            </span>
          </div>
        </div>

        {/* Pricing */}
        <div style={{ marginTop: 'auto', marginBottom: '1.2rem' }}>
          {discountPrice ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <span style={{
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
                textDecoration: 'line-through'
              }}>
                {formatVND(price)}
              </span>
              <span style={{
                fontSize: '1.15rem',
                fontWeight: 700,
                color: 'var(--accent-red)'
              }}>
                {formatVND(discountPrice)}
              </span>
            </div>
          ) : (
            <span style={{
              fontSize: '1.15rem',
              fontWeight: 700,
              color: '#fff'
            }}>
              {formatVND(price)}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => onViewDetail(product)}
            className="btn btn-secondary"
            style={{ flex: 1, padding: '0.5rem 0.8rem', fontSize: '0.75rem', gap: '0.3rem' }}
          >
            <Info size={14} /> Chi tiết
          </button>
          <button
            onClick={() => onAddToCart(product)}
            className="btn btn-primary"
            style={{ flex: 1, padding: '0.5rem 0.8rem', fontSize: '0.75rem', gap: '0.3rem' }}
            disabled={product.countInStock <= 0}
          >
            <ShoppingCart size={14} /> {product.countInStock > 0 ? 'Mua' : 'Hết hàng'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
