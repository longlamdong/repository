import { useState } from 'react';

const INITIAL_PRODUCTS = [
  { id: 'LAP001', name: 'Asus ROG Strix G16', brand: 'Asus', price: '29.990.000đ', stock: 15 },
  { id: 'LAP002', name: 'Dell XPS 13 9320', brand: 'Dell', price: '38.500.000đ', stock: 5 },
  { id: 'LAP003', name: 'MacBook Air M3 2024', brand: 'Apple', price: '27.490.000đ', stock: 22 },
];

export default function Products() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  return (
    <div>
      {/* Tiêu đề & Nút thêm mới */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <h2 style={{ margin: 0, color: '#2c3e50' }}>Danh sách sản phẩm Laptop</h2>
        <button style={{ background: '#2ecc71', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
          ➕ Thêm laptop mới
        </button>
      </div>

      {/* Thanh công cụ tìm kiếm nhanh */}
      <div style={{ background: '#fff', padding: '15px', borderRadius: '6px', marginBottom: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', display: 'flex', gap: '15px' }}>
        <input type="text" placeholder="Tìm kiếm theo mã hoặc tên sản phẩm..." style={{ flex: 1, padding: '8px 12px', border: '1px solid #ccc', borderRadius: '4px' }} />
        <select style={{ padding: '8px 12px', border: '1px solid #ccc', borderRadius: '4px' }}>
          <option value="">Tất cả hãng</option>
          <option value="Asus">Asus</option>
          <option value="Dell">Dell</option>
          <option value="Apple">Apple</option>
        </select>
        <button style={{ background: '#3498db', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '4px', cursor: 'pointer' }}>Lọc dữ liệu</button>
      </div>

      {/* Bảng Dữ Liệu Sản Phẩm */}
      <div style={{ background: '#fff', borderRadius: '6px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#ecf0f1', color: '#2c3e50', borderBottom: '2px solid #bdc3c7' }}>
              <th style={{ padding: '15px' }}>Mã SP</th>
              <th style={{ padding: '15px' }}>Hình ảnh</th>
              <th style={{ padding: '15px' }}>Tên Laptop</th>
              <th style={{ padding: '15px' }}>Hãng</th>
              <th style={{ padding: '15px' }}>Đơn giá</th>
              <th style={{ padding: '15px' }}>Kho còn</th>
              <th style={{ padding: '15px', textPadding: 'center' }}>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #edf2f7', transition: 'background 0.2s' }}>
                <td style={{ padding: '15px', fontWeight: 'bold' }}>{item.id}</td>
                <td style={{ padding: '15px' }}>
                  <div style={{ width: '50px', height: '50px', background: '#eee', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: '#999' }}>IMG</div>
                </td>
                <td style={{ padding: '15px', fontWeight: '50px', color: '#2c3e50' }}>{item.name}</td>
                <td style={{ padding: '15px' }}><span style={{ background: '#e1f5fe', color: '#0288d1', padding: '3px 8px', borderRadius: '4px', fontSize: '13px' }}>{item.brand}</span></td>
                <td style={{ padding: '15px', color: '#e74c3c', fontWeight: 'bold' }}>{item.price}</td>
                <td style={{ padding: '15px' }}>{item.stock} cái</td>
                <td style={{ padding: '15px', textAlign: 'center' }}>
                  <button style={{ background: '#3498db', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: '4px', marginRight: '5px', cursor: 'pointer' }}>Sửa</button>
                  <button style={{ background: '#e74c3c', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}