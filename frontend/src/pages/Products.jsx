import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Filter, RotateCcw } from 'lucide-react';

const Products = ({ onAddToCart, onViewDetail }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  // Categories list
  const categories = ['Tất cả', 'Gaming', 'Thin & Light', 'Creator', 'Business'];

  // Sync state with URL params
  const activeCategory = searchParams.get('category') || 'Tất cả';
  const activeSort = searchParams.get('sort') || 'newest';
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    setLoading(true);
    
    // Construct request url with filters
    const query = new URLSearchParams();
    if (activeCategory && activeCategory !== 'Tất cả') {
      query.append('category', activeCategory);
    }
    if (activeSort) {
      query.append('sort', activeSort);
    }
    if (searchQuery) {
      query.append('search', searchQuery);
    }

    fetch(`http://localhost:5000/api/products?${query.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching filtered products:', err);
        setLoading(false);
      });
  }, [activeCategory, activeSort, searchQuery]);

  const handleCategoryChange = (cat) => {
    setSearchParams((prev) => {
      if (cat === 'Tất cả') {
        prev.delete('category');
      } else {
        prev.set('category', cat);
      }
      return prev;
    });
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSearchParams((prev) => {
      prev.set('sort', value);
      return prev;
    });
  };

  const handleResetFilters = () => {
    setSearchParams({});
  };

  return (
    <section className="section-padding" style={{ backgroundColor: '#070708', minHeight: '80vh' }}>
      <div className="container">
        {/* Page title */}
        <div style={{ marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Sản Phẩm Laptop</h2>
          {searchQuery && (
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Kết quả tìm kiếm cho: <span style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>"{searchQuery}"</span> ({products.length} sản phẩm)
            </p>
          )}
        </div>

        {/* Filter controls panel */}
        <div className="glass-panel" style={{
          padding: '1.2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.2rem',
          marginBottom: '2.5rem',
          border: '1px solid var(--border-color)'
        }}>
          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => handleCategoryChange(cat)}
                className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
                style={{
                  padding: '0.4rem 1rem',
                  fontSize: '0.8rem',
                  borderRadius: '18px',
                  boxShadow: activeCategory === cat ? '0 2px 8px var(--accent-red-glow)' : 'none'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort selection & Reset */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={16} className="text-red" />
              <select
                value={activeSort}
                onChange={handleSortChange}
                className="form-control"
                style={{
                  padding: '0.4rem 1.8rem 0.4rem 0.8rem',
                  fontSize: '0.85rem',
                  width: '180px',
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: '6px',
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer'
                }}
              >
                <option value="newest">Sản phẩm mới nhất</option>
                <option value="price_asc">Giá tăng dần</option>
                <option value="price_desc">Giá giảm dần</option>
              </select>
            </div>

            <button
              onClick={handleResetFilters}
              className="btn btn-outline"
              style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem', borderRadius: '6px' }}
              title="Đặt lại bộ lọc"
            >
              <RotateCcw size={14} /> Xóa lọc
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid-cols-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="glass-panel skeleton" style={{ height: '380px' }} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="glass-panel" style={{
            padding: '5rem 2rem',
            textAlign: 'center',
            border: '1px solid var(--border-color)'
          }}>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '1rem' }}>Không tìm thấy sản phẩm nào</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Xin lỗi, chúng tôi không tìm thấy laptop nào khớp với yêu cầu tìm kiếm hoặc danh mục đã lọc.
            </p>
            <button onClick={handleResetFilters} className="btn btn-primary">
              Xem tất cả sản phẩm
            </button>
          </div>
        ) : (
          <div className="grid-cols-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            {products.map((product) => (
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
  );
};

export default Products;
