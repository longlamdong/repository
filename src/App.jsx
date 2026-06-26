import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import các Giao diện chung (Layouts)
import CustomerLayout from './layouts/CustomerLayout';
import AdminLayout from './layouts/AdminLayout';

// Import các Trang của Khách Hàng (Customer Pages)
import Home from './pages/customer/Home';
import ProductList from './pages/customer/ProductList';
import ProductDetail from './pages/customer/ProductDetail';
import Cart from './pages/customer/Cart';
import Checkout from './pages/customer/Checkout';
import Auth from './pages/customer/Auth';

// Import các Trang của Admin (Admin Pages)
import Dashboard from './pages/admin/Dashboard';
import Products from './pages/admin/Products';
import Orders from './pages/admin/Orders';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* ================= PHÂN VÙNG KHÁCH HÀNG ================= */}
        <Route path="/" element={<CustomerLayout><Home /></CustomerLayout>} />
        <Route path="/products" element={<CustomerLayout><ProductList /></CustomerLayout>} />
        <Route path="/product/:id" element={<CustomerLayout><ProductDetail /></CustomerLayout>} />
        <Route path="/cart" element={<CustomerLayout><Cart /></CustomerLayout>} />
        <Route path="/checkout" element={<CustomerLayout><Checkout /></CustomerLayout>} />
        <Route path="/login" element={<CustomerLayout><Auth /></CustomerLayout>} />

        {/* ================= PHÂN VÙNG QUẢN TRỊ (ADMIN) ================= */}
        {/* Nếu vào thẳng /admin thì tự động đá sang trang thống kê dashboard */}
        <Route path="/admin" element={<Navigate to="/admin/dashboard" />} />
        <Route path="/admin/dashboard" element={<AdminLayout><Dashboard /></AdminLayout>} />
        <Route path="/admin/products" element={<AdminLayout><Products /></AdminLayout>} />
        <Route path="/admin/orders" element={<AdminLayout><Orders /></AdminLayout>} />

        {/* ================= ĐƯỜNG DẪN LỖI (404) ================= */}
        <Route path="*" element={
          <div style={{ textAlign: 'center', padding: '100px 20px' }}>
            <h1 style={{ fontSize: '64px', color: '#ff4d4d', margin: 0 }}>404</h1>
            <h2>Không tìm thấy trang yêu cầu!</h2>
            <p>Vui lòng kiểm tra lại đường dẫn hoặc quay về trang chủ.</p>
          </div>
        } />
      </Routes>
    </Router>
  );
}