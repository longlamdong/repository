import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Product from '../models/product.js';
import Order from '../models/order.js';
import Contact from '../models/contact.js';
import Admin from '../models/admin.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'Laptop MSI Titan 18 HX A14VIG-007VN',
    brand: 'MSI',
    category: 'Gaming',
    price: 139990000,
    discountPrice: 129990000,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop&q=60',
    description: 'Siêu phẩm laptop gaming mạnh mẽ nhất thế giới với chip Core i9 thế hệ 14 mới nhất và card đồ họa RTX 4090 cùng bộ nhớ khổng lồ 128GB RAM. Thiết kế hầm hố mang phong cách Titan cùng màn hình MiniLED sắc nét đỉnh cao.',
    specs: {
      cpu: 'Intel Core i9-14900HX (24 cores, up to 5.8GHz)',
      ram: '128GB DDR5 5600MHz (4x32GB)',
      storage: '4TB NVMe PCIe Gen4 SSD (RAID 0)',
      vga: 'NVIDIA GeForce RTX 4090 16GB GDDR6',
      screen: '18" UHD+ (3840x2400) MiniLED 120Hz, 100% DCI-P3',
      battery: '4-cell, 99.9Whr',
    },
    countInStock: 5,
    isFeatured: true,
  },
  {
    name: 'Laptop MSI Raider GE78 HX 14VHG-640VN',
    brand: 'MSI',
    category: 'Gaming',
    price: 68990000,
    discountPrice: 65990000,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=60',
    description: 'Thiết kế dải LED Matrix Mystic Light cực kỳ độc đáo, hiệu năng cực đỉnh nhờ sự kết hợp giữa Core i9 HX và RTX 4080. Hệ thống tản nhiệt Cooler Boost 5 tiên tiến giúp máy luôn mát mẻ.',
    specs: {
      cpu: 'Intel Core i9-14900HX (24 cores, up to 5.8GHz)',
      ram: '32GB DDR5 5600MHz (2x16GB)',
      storage: '2TB NVMe PCIe Gen4 SSD',
      vga: 'NVIDIA GeForce RTX 4080 12GB GDDR6',
      screen: '17" QHD+ (2560x1600) IPS 240Hz, 100% DCI-P3',
      battery: '4-cell, 99.9Whr',
    },
    countInStock: 8,
    isFeatured: true,
  },
  {
    name: 'Laptop MSI Vector 16 HX A13VHG-288VN',
    brand: 'MSI',
    category: 'Gaming',
    price: 52990000,
    discountPrice: 49990000,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=60',
    description: 'Vector series mang sức mạnh cơ bắp nguyên bản dành cho game thủ chuyên nghiệp và kỹ sư phần mềm. Trang bị linh kiện hàng đầu tối ưu hóa điện năng tiêu thụ.',
    specs: {
      cpu: 'Intel Core i9-13980HX (24 cores, up to 5.6GHz)',
      ram: '16GB DDR5 5600MHz (2x8GB)',
      storage: '1TB NVMe PCIe Gen4 SSD',
      vga: 'NVIDIA GeForce RTX 4080 12GB GDDR6',
      screen: '16" QHD+ (2560x1600) IPS 240Hz, 100% sRGB',
      battery: '4-cell, 90Whr',
    },
    countInStock: 12,
    isFeatured: true,
  },
  {
    name: 'Laptop MSI Stealth 16 AI Studio A1VGG-089VN',
    brand: 'MSI',
    category: 'Creator',
    price: 59990000,
    discountPrice: 56990000,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=60',
    description: 'Sự kết hợp hoàn hảo giữa tính di động vượt trội của dòng máy mỏng nhẹ và hiệu năng khủng chuyên đồ họa Studio. Vỏ hợp kim nhôm-magiê siêu nhẹ màu xanh tinh tế.',
    specs: {
      cpu: 'Intel Core Ultra 9 185H (16 cores, up to 5.1GHz with AI)',
      ram: '32GB DDR5 5600MHz (2x16GB)',
      storage: '2TB NVMe PCIe Gen4 SSD',
      vga: 'NVIDIA GeForce RTX 4070 8GB GDDR6',
      screen: '16" QHD+ (2560x1600) OLED 240Hz, 100% DCI-P3',
      battery: '4-cell, 99.9Whr',
    },
    countInStock: 6,
    isFeatured: true,
  },
  {
    name: 'Laptop MSI Sword 16 HX B14VGKG-039VN',
    brand: 'MSI',
    category: 'Gaming',
    price: 31990000,
    discountPrice: 29990000,
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=60',
    description: 'Chiến binh rồng trắng thế hệ mới với hiệu năng Core i7 thế hệ 14 HX và RTX 4060. Bàn phím LED RGB 24 vùng rực rỡ truyền cảm hứng chiến thắng.',
    specs: {
      cpu: 'Intel Core i7-14700HX (20 cores, up to 5.5GHz)',
      ram: '16GB DDR5 5600MHz (2x8GB)',
      storage: '1TB NVMe PCIe Gen4 SSD',
      vga: 'NVIDIA GeForce RTX 4060 8GB GDDR6',
      screen: '16" FHD+ (1920x1200) IPS 144Hz, 100% sRGB',
      battery: '3-cell, 65Whr',
    },
    countInStock: 15,
    isFeatured: false,
  },
  {
    name: 'Laptop MSI Creator M16 HX B14VE-022VN',
    brand: 'MSI',
    category: 'Creator',
    price: 33990000,
    discountPrice: 31990000,
    image: 'https://images.unsplash.com/photo-1496181130204-7552cc145cdb?w=800&auto=format&fit=crop&q=60',
    description: 'Được thiết kế chuyên biệt cho các nhà thiết kế đồ họa, kiến trúc sư. Tỉ lệ khung hình màn hình 16:10 cung cấp nhiều không gian làm việc tối đa.',
    specs: {
      cpu: 'Intel Core i7-14700HX (20 cores, up to 5.5GHz)',
      ram: '16GB DDR5 5600MHz (2x8GB)',
      storage: '1TB NVMe PCIe Gen4 SSD',
      vga: 'NVIDIA GeForce RTX 4050 6GB GDDR6',
      screen: '16" QHD+ (2560x1600) IPS 60Hz, 100% DCI-P3',
      battery: '3-cell, 65Whr',
    },
    countInStock: 10,
    isFeatured: false,
  },
  {
    name: 'Laptop MSI Cyborg 15 A12VE-240VN',
    brand: 'MSI',
    category: 'Gaming',
    price: 21990000,
    discountPrice: 19490000,
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&auto=format&fit=crop&q=60',
    description: 'Thiết kế bán trong suốt Cyberpunk độc lạ viễn tưởng, cấu hình mạnh mẽ trong phân khúc giá phổ thông với đồ họa RTX 4050 hỗ trợ DLSS 3 cực mượt.',
    specs: {
      cpu: 'Intel Core i7-12650H (10 cores, up to 4.7GHz)',
      ram: '8GB DDR5 4800MHz (1x8GB)',
      storage: '512GB NVMe PCIe Gen4 SSD',
      vga: 'NVIDIA GeForce RTX 4050 6GB GDDR6',
      screen: '15.6" FHD (1920x1080) IPS 144Hz',
      battery: '3-cell, 53.5Whr',
    },
    countInStock: 20,
    isFeatured: true,
  },
  {
    name: 'Laptop MSI Thin 15 B12VE-2092VN',
    brand: 'MSI',
    category: 'Thin & Light',
    price: 18990000,
    discountPrice: 16990000,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=60',
    description: 'Laptop gaming mỏng nhẹ tối giản chỉ nặng 1.86kg, dễ dàng mang đi học hay đi làm. Phím LED đỏ đậm chất gaming cá tính.',
    specs: {
      cpu: 'Intel Core i5-12450H (8 cores, up to 4.4GHz)',
      ram: '8GB DDR4 3200MHz',
      storage: '512GB NVMe PCIe Gen4 SSD',
      vga: 'NVIDIA GeForce RTX 4050 6GB GDDR6',
      screen: '15.6" FHD (1920x1080) IPS 144Hz',
      battery: '3-cell, 52.4Whr',
    },
    countInStock: 25,
    isFeatured: false,
  },
  {
    name: 'Laptop MSI Prestige 14 AI Studio C1UDG-037VN',
    brand: 'MSI',
    category: 'Business',
    price: 27990000,
    discountPrice: 25490000,
    image: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?w=800&auto=format&fit=crop&q=60',
    description: 'Mẫu máy doanh nhân cao cấp mỏng nhẹ sở hữu công nghệ AI thế hệ mới, tối ưu hóa thời lượng pin dùng cả ngày dài và hỗ trợ sạc nhanh Type-C Power Delivery.',
    specs: {
      cpu: 'Intel Core Ultra 7 155H (16 cores, up to 4.8GHz with AI)',
      ram: '16GB LPDDR5 Dual Channel',
      storage: '1TB NVMe PCIe Gen4 SSD',
      vga: 'NVIDIA GeForce RTX 3050 6GB GDDR6',
      screen: '14" FHD+ (1920x1200) IPS 144Hz sRGB 100%',
      battery: '4-cell, 72Whr',
    },
    countInStock: 14,
    isFeatured: false,
  },
  {
    name: 'Laptop MSI Modern 15 B12M-819VN',
    brand: 'MSI',
    category: 'Thin & Light',
    price: 14990000,
    discountPrice: 12990000,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=60',
    description: 'Người bạn đồng hành gọn nhẹ hàng ngày cho học sinh, sinh viên và nhân viên văn phòng. Thiết kế thanh lịch thời trang, phím gõ êm ái hành trình sâu.',
    specs: {
      cpu: 'Intel Core i5-1235U (10 cores, up to 4.4GHz)',
      ram: '8GB DDR4 3200MHz (onboard)',
      storage: '512GB NVMe PCIe Gen3 SSD',
      vga: 'Intel Iris Xe Graphics',
      screen: '15.6" FHD (1920x1080) IPS 60Hz',
      battery: '3-cell, 39.3Whr',
    },
    countInStock: 30,
    isFeatured: false,
  },
];

const seedData = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear old data
    console.log('Clearing old collections...');
    await Product.deleteMany({});
    await Order.deleteMany({});
    await Contact.deleteMany({});
    await Admin.deleteMany({});

    // 1. Create Admin
    console.log('Creating Admin Account...');
    const admin = new Admin({
      username: 'admin',
      password: 'admin123', // Will be hashed automatically by adminSchema pre-save hook
    });
    await admin.save();
    console.log('Admin Account Created! (username: admin, password: admin123)');

    // 2. Insert Products
    console.log('Creating Laptops products...');
    const productsWithSlugs = sampleProducts.map((p) => {
      const slug = p.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      return { ...p, slug };
    });
    await Product.insertMany(productsWithSlugs);
    console.log('Laptops products seeded successfully!');

    console.log('Database Seeding Completed Successfully! 🚀');
    process.exit(0);
  } catch (error) {
    console.error(`Seeding error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
