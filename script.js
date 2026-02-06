// Data mẫu
const categories = [
  { id: "laptop", name: "Laptop" },
  { id: "pc", name: "PC" },
  { id: "linhkien", name: "Linh kiện" },
];

const products = [
  // ===== Laptop (5) =====
  {
    id: "lap-01",
    name: "Laptop G13 Ryzen 5",
    category: "laptop",
    price: 15990000,
    img: "https://nguyencongpc.vn/media/product/21723-asus-rog-strix-g15-g513im-hn008w.png",
    specs: { CPU: "Ryzen 5 5600H", RAM: "16GB", SSD: "512GB", GPU: "RTX 3050" },
    desc: "Hiệu năng ổn định cho học tập và làm việc.",
  },
  {
    id: "lap-02",
    name: "Ultrabook X1 Carbon",
    category: "laptop",
    price: 25990000,
    img: "https://ttcenter.com.vn/uploads/product/1lddprrk-895-thinkpad-x1-carbon-gen-10-core-i7-1260p-16gb-512gb.jpg",
    specs: { CPU: "Intel i7-1255U", RAM: "16GB", SSD: "1TB", GPU: "Iris Xe" },
    desc: "Mỏng nhẹ, pin trâu, build chắc chắn.",
  },
  {
    id: "lap-03",
    name: "Laptop Gaming Nitro 5",
    category: "laptop",
    price: 18990000,
    img: "https://nguyencongpc.vn/media/product/20740-acer-gaming-nitro-5-an515-45-r0b6-1.JPG",
    specs: { CPU: "Intel i5-11400H", RAM: "8GB", SSD: "512GB", GPU: "RTX 3050Ti" },
    desc: "Laptop gaming phổ biến, màn hình 144Hz.",
  },
  {
    id: "lap-04",
    name: "MacBook Air M1",
    category: "laptop",
    price: 21990000,
    img: "https://cdn.tgdd.vn/Products/Images/44/231244/grey-1-750x500.jpg",
    specs: { CPU: "Apple M1", RAM: "8GB", SSD: "256GB", GPU: "Integrated" },
    desc: "Thiết kế mỏng nhẹ, pin lâu, macOS.",
  },
  {
    id: "lap-05",
    name: "Laptop Asus Vivobook 15",
    category: "laptop",
    price: 13990000,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgwl1_Na23zI84J5J609WGyN0sB9iSElJwHQ&s",
    specs: { CPU: "Intel i3-1115G4", RAM: "8GB", SSD: "256GB", GPU: "UHD Graphics" },
    desc: "Phù hợp sinh viên, văn phòng.",
  },

  // ===== PC (5) =====
  {
    id: "pc-01",
    name: "PC Gaming R7",
    category: "pc",
    price: 20990000,
    img: "https://nguyencongpc.vn/media/product/27822-pc-gaming-25251327.jpg",
    specs: { CPU: "Ryzen 7 5700X", RAM: "16GB", SSD: "1TB", GPU: "RTX 3060" },
    desc: "Cân tốt game phổ biến, stream nhẹ nhàng.",
  },
  {
    id: "pc-02",
    name: "PC Văn phòng i5",
    category: "pc",
    price: 10990000,
    img: "https://khoavang.vn/resources/cache/600x314x1/A-Khoi-Hinh-anh/NewFolder-1/Xigmatech-09-1750045999.JPG",
    specs: { CPU: "Intel i5-10400", RAM: "8GB", SSD: "512GB", GPU: "UHD 630" },
    desc: "Mượt mà cho Word/Excel, trình duyệt.",
  },
  {
    id: "pc-03",
    name: "PC Gaming i7 RTX 3070",
    category: "pc",
    price: 32990000,
    img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTyxs6QeCn7Ji8Ee6wLQhAl781VCuoRi7mSKZrS33KSeDuQzpBZB9ZBvjgPlropdDsC8LBma-gCNntB08Z4KSjzIhI-qJ-m4g",
    specs: { CPU: "Intel i7-12700F", RAM: "16GB", SSD: "1TB", GPU: "RTX 3070" },
    desc: "Gaming 2K mượt mà, livestream.",
  },
  {
    id: "pc-04",
    name: "PC Mini ITX",
    category: "pc",
    price: 15990000,
    img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTR51HyXIRQRrufZMgZPiTocv7RgBedBM4pRCnsSdLUgTa0NH7GbkcQqwuj3z1wydoUE4JwhZ7tR8okW7S4AlSl3NXJdJmv",
    specs: { CPU: "Ryzen 5 5600G", RAM: "16GB", SSD: "512GB", GPU: "Integrated" },
    desc: "Nhỏ gọn, tiết kiệm không gian.",
  },
  {
    id: "pc-05",
    name: "PC All-in-One HP 24",
    category: "pc",
    price: 13990000,
    img: "https://anphat.com.vn/media/product/38461_43888_hp_pavilion_24_df_ha3.jpg",
    specs: { CPU: "Intel i5-1135G7", RAM: "8GB", SSD: "512GB", GPU: "Iris Xe" },
    desc: "Thiết kế gọn gàng, màn hình 24 inch.",
  },

  // ===== Linh kiện (5) =====
  {
    id: "lk-01",
    name: "RAM DDR4 8GB 3200",
    category: "linhkien",
    price: 399000,
    img: "https://cdn.hstatic.net/products/200000420363/_nh_d_i_di_n_sp_thns__1000_x_1000_px__36__2bbd51b18cf1444fa4938418d3925244_master.png",
    specs: { Type: "DDR4", Bus: "3200MHz", Bảo_hành: "36 tháng" },
    desc: "Nâng cấp đa nhiệm mượt mà.",
  },
  {
    id: "lk-02",
    name: "SSD NVMe 1TB",
    category: "linhkien",
    price: 1299000,
    img: "https://cdn2.cellphones.com.vn/x/media/catalog/product/1/_/1_tb_3_1.png",
    specs: { Type: "NVMe", Speed: "3500 MB/s", Bảo_hành: "60 tháng" },
    desc: "Tăng tốc khởi động và tải ứng dụng.",
  },
  {
    id: "lk-03",
    name: "Ổ cứng HDD 1TB Seagate",
    category: "linhkien",
    price: 890000,
    img: "https://product.hstatic.net/200000722513/product/hdd_seagate_gearvn_f39c761c7dd145eb9864f9e131c2ebdf_master.jpg",
    specs: { Type: "HDD", Speed: "7200rpm", Bảo_hành: "24 tháng" },
    desc: "Dung lượng lớn, lưu trữ thoải mái.",
  },
  {
    id: "lk-04",
    name: "Nguồn máy tính 500W",
    category: "linhkien",
    price: 650000,
    img: "https://kccshop.vn/media/product/250-5817-1.jpg",
    specs: { Công_suất: "500W", Chuẩn: "80 Plus Bronze", Bảo_hành: "36 tháng" },
    desc: "Nguồn ổn định, tiết kiệm điện.",
  },
  {
    id: "lk-05",
    name: "Card màn hình GTX 1660 Super",
    category: "linhkien",
    price: 5990000,
    img: "https://tinhocanhphat.vn/media/product/23985_card_man_hinh_cu_gigabyte_gtx_1660_super_oc_6g_1.webp",
    specs: { VRAM: "6GB GDDR6", Cổng: "HDMI/DP/DVI", Bảo_hành: "24 tháng" },
    desc: "Chiến game phổ biến ở 1080p mượt mà.",
  },
];



// Utils
const fmtPrice = v => v.toLocaleString("vi-VN") + " đ";
const $app = document.getElementById("app");

function setCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  document.getElementById("cart-count").textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function addToCart(productId, qty = 1) {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const found = cart.find(i => i.id === productId);
  if (found) found.qty += qty;
  else cart.push({ id: productId, qty });
  localStorage.setItem("cart", JSON.stringify(cart));
  setCartCount();
  alert("Đã thêm vào giỏ hàng!");
}

function getProduct(id) {
  return products.find(p => p.id === id);
}

function navigate(route) {
  window.location.hash = route;
}

// Render pages
function renderHome() {
  $app.innerHTML = `
    <section class="banner">
      <div>
        <h2>Chào mừng đến Khoii Computer</h2>
        <p>Máy tính, linh kiện, phụ kiện — giá tốt, bảo hành uy tín. Mua online giao nhanh tại HCM.</p>
        <div class="cta">
          <a class="btn" href="#catalog">Xem danh mục</a>
          <a class="btn outline" href="#cart">Giỏ hàng</a>
        </div>
      </div>
        <img src="banner.png" width="700" height="400" />


    </section>

    <section class="section">
      <h3>Sản phẩm nổi bật</h3>
      <div class="grid">
        ${products.slice(0, 4).map(p => cardHTML(p)).join("")}
      </div>
    </section>
  `;
}

function cardHTML(p) {
  return `
    <article class="card">
      <a href="#product?id=${p.id}" class="card-img-link">
        <img alt="${p.name}" src="${p.img}" />
      </a>
      <div class="content">
        <strong>${p.name}</strong>
        <span class="price">${fmtPrice(p.price)}</span>
        <div class="card-buttons">
          <button class="btn buy-now-btn" onclick="addToCart('${p.id}', 1); navigate('#cart')">Mua ngay</button>
          <button class="btn add-to-cart-btn" onclick="addToCart('${p.id}', 1)">Thêm vào giỏ</button>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog() {
  const byCat = categories.map(c => ({
    cat: c,
    items: products.filter(p => p.category === c.id),
  }));

  $app.innerHTML = `
    <section class="section">
      <h3>Danh mục sản phẩm</h3>
      <div style="display:flex; gap:8px; margin-bottom:12px; flex-wrap:wrap;">
        ${categories.map(c => `<a class="btn outline" href="#catalog?cat=${c.id}">${c.name}</a>`).join("")}
      </div>
      ${byCat.map(block => `
        <div class="section">
          <h3>${block.cat.name}</h3>
          <div class="grid">
            ${block.items.map(p => cardHTML(p)).join("")}
          </div>
        </div>
      `).join("")}
    </section>
  `;
}

function renderProduct(params) {
  const id = params.get("id");
  const p = getProduct(id);
  if (!p) {
    $app.innerHTML = `<p>Sản phẩm không tồn tại.</p>`;
    return;
  }

  const specsHTML = Object.entries(p.specs).map(([k, v]) => `
    <div class="kv">
      <div class="label"><strong>${k}</strong></div>
      <div>${v}</div>
    </div>
  `).join("");

  $app.innerHTML = `
    <section class="detail">
      <div class="box">
        <img alt="${p.name}" src="${p.img}" style="width:100%; height:320px; object-fit:cover; border-radius:8px;" />
      </div>
      <div class="box">
        <h2 style="margin:0 0 8px;">${p.name}</h2>
        <p style="color:#555; margin:0 0 12px;">${p.desc}</p>
        <div class="price" style="font-size:20px; margin-bottom:12px;">${fmtPrice(p.price)}</div>
        <div style="display:flex; gap:8px; margin-bottom:16px;">
          <button class="btn" onclick="addToCart('${p.id}', 1)">Thêm vào giỏ</button>
          <a class="btn secondary" href="#cart">Xem giỏ hàng</a>
        </div>
        <h3>Thông số kỹ thuật</h3>
        ${specsHTML}
      </div>
    </section>
  `;
}

function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const rows = cart.map(item => {
    const p = getProduct(item.id);
    const lineTotal = p.price * item.qty;
    return `
      <tr>
        <td>
          <div style="display:flex; align-items:center; gap:10px;">
            <img src="${p.img}" alt="${p.name}" style="width:60px; height:60px; object-fit:cover; border-radius:6px;">
            <span>${p.name}</span>
          </div>
        </td>
        <td>${fmtPrice(p.price)}</td>
        <td>
          <input type="number" min="1" value="${item.qty}" style="width:64px"
            onchange="updateQty('${item.id}', this.value)">
        </td>
        <td>${fmtPrice(lineTotal)}</td>
        <td><button class="btn outline" onclick="removeItem('${item.id}')">Xóa</button></td>
      </tr>
    `;
  }).join("");

  const total = cart.reduce((s, i) => s + getProduct(i.id).price * i.qty, 0);

  $app.innerHTML = `
    <section class="section">
      <h2 style="color: #333; margin-bottom: 25px;">
        <i class="fas fa-shopping-cart"></i> Giỏ hàng của bạn
      </h2>
      ${cart.length === 0 ? `
        <div class="empty-cart">
          <i class="fas fa-shopping-cart" style="font-size: 48px; color: #ccc;"></i>
          <h3 style="margin: 15px 0 10px;">Giỏ hàng trống</h3>
          <p>Bạn chưa có sản phẩm nào trong giỏ hàng.</p>
          <a href="#catalog" class="btn" style="margin-top: 20px; display: inline-block;">
            <i class="fas fa-shopping-bag"></i> Mua sắm ngay
          </a>
        </div>
      ` : `
        <div class="cart-table-container">
          <table class="cart-table">
            <thead>
              <tr>
                <th>Sản phẩm</th><th>Giá</th><th>Số lượng</th><th>Tạm tính</th><th></th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          
          <div class="cart-summary">
            <div class="cart-total">
              <strong>Tổng cộng:</strong> 
              <span class="price" style="font-size: 24px; color: #d32f2f;">${fmtPrice(total)}</span>
            </div>
            <div class="cart-actions">
              <button class="btn" onclick="checkout()" style="padding: 14px 30px;">
                <i class="fas fa-credit-card"></i> Tiến hành thanh toán
              </button>
              <a href="#catalog" class="btn outline" style="padding: 14px 30px;">
                <i class="fas fa-arrow-left"></i> Tiếp tục mua sắm
              </a>
              <button class="btn outline" onclick="clearCart()">
                <i class="fas fa-trash"></i> Xóa giỏ hàng
              </button>
            </div>
          </div>
        </div>
      `}
    </section>
  `;
}

// Sửa hàm checkout trong giỏ hàng
window.checkout = function() {
  // Kiểm tra đăng nhập trước khi thanh toán
  if (!checkLogin()) {
    if (confirm('Bạn cần đăng nhập để thanh toán. Đăng nhập ngay?')) {
      window.location.href = 'login.html';
      return;
    } else {
      return;
    }
  }
  
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  if (cart.length === 0) {
    alert('Giỏ hàng trống. Vui lòng thêm sản phẩm trước khi thanh toán.');
    return;
  }
  
  navigate('#checkout');
};

window.updateQty = (id, val) => {
  const qty = Math.max(1, parseInt(val || 1, 10));
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const item = cart.find(i => i.id === id);
  if (item) item.qty = qty;
  localStorage.setItem("cart", JSON.stringify(cart));
  setCartCount();
  renderCart();
};

window.removeItem = id => {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]").filter(i => i.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  setCartCount();
  renderCart();
};

window.clearCart = () => {
  localStorage.removeItem("cart");
  setCartCount();
  renderCart();
};

window.checkout = () => {
  alert("Đây là chức năng demo: thanh toán giả lập. Cô có thể xem tổng tiền và giỏ hàng hoạt động.");
};

// Liên hệ
function renderContact() {
  $app.innerHTML = `
    <section class="contact">
      <div class="box">
        <h3>Thông tin liên hệ</h3>
        <p><strong>Địa chỉ:</strong> Thanh Xuân, TP. HCM</p>
        <p><strong>Điện thoại:</strong> 090x xxx xxx</p>
        <p><strong>Email:</strong> khoii@example.com</p>
        <p><strong>Thời gian:</strong> 9:00 - 18:00 (T2 - T7)</p>
      </div>
      <div class="box">
        <h3>Bản đồ</h3>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.748264379586!2d106.6691356!3d11.0970752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3174cf767f17ca09%3A0x4389be41f15f4cf1!2zQ8OgeSB4w6FuZyBQaMO6bmcgVMOibiBUaeG7hW4!5e0!3m2!1svi!2s!4v1704900000000!5m2!1svi!2s"
          width="100%"
          height="280"
          style="border:0; border-radius:8px;"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>
      </div>
    </section>
  `;
}
function renderCheckout() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  
  if (cart.length === 0) {
    $app.innerHTML = `
      <section class="section">
        <div class="empty-cart">
          <i class="fas fa-shopping-cart" style="font-size: 48px; color: #ccc; margin-bottom: 20px;"></i>
          <h3>Giỏ hàng trống</h3>
          <p>Bạn chưa có sản phẩm nào để thanh toán.</p>
          <a href="#catalog" class="btn" style="margin-top: 20px;">Mua sắm ngay</a>
        </div>
      </section>
    `;
    return;
  }

  // Tính tổng tiền
  const total = cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product.price * item.qty);
  }, 0);

  const shippingFee = 30000; // Phí vận chuyển
  const finalTotal = total + shippingFee;

  $app.innerHTML = `
    <section class="section checkout-section">
      <h2 style="text-align: center; color: #d32f2f; margin-bottom: 30px;">
        <i class="fas fa-credit-card"></i> Thanh toán đơn hàng
      </h2>
      
      <div class="checkout-container">
        <!-- Form thông tin khách hàng -->
        <div class="checkout-form">
          <h3><i class="fas fa-user-circle"></i> Thông tin giao hàng</h3>
          <form id="checkoutForm">
            <div class="form-row">
              <div class="form-group">
                <label for="fullName"><i class="fas fa-user"></i> Họ và tên *</label>
                <input type="text" id="fullName" required placeholder="Nguyễn Văn A">
              </div>
              <div class="form-group">
                <label for="phone"><i class="fas fa-phone"></i> Số điện thoại *</label>
                <input type="tel" id="phone" required placeholder="090x xxx xxx">
              </div>
            </div>
            
            <div class="form-group">
              <label for="email"><i class="fas fa-envelope"></i> Email *</label>
              <input type="email" id="email" required placeholder="email@example.com">
            </div>
            
            <div class="form-group">
              <label for="address"><i class="fas fa-map-marker-alt"></i> Địa chỉ giao hàng *</label>
              <textarea id="address" rows="3" required placeholder="Số nhà, đường, phường, quận, thành phố..."></textarea>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label for="city"><i class="fas fa-city"></i> Thành phố *</label>
                <select id="city" required>
                  <option value="">Chọn thành phố</option>
                  <option value="hcm">TP. Hồ Chí Minh</option>
                  <option value="hn">Hà Nội</option>
                  <option value="dn">Đà Nẵng</option>
                  <option value="ct">Cần Thơ</option>
                  <option value="khac">Tỉnh/thành khác</option>
                </select>
              </div>
              <div class="form-group">
                <label for="district"><i class="fas fa-map"></i> Quận/Huyện *</label>
                <input type="text" id="district" required placeholder="Quận 1">
              </div>
            </div>
            
            <div class="form-group">
              <label for="note"><i class="fas fa-sticky-note"></i> Ghi chú giao hàng</label>
              <textarea id="note" rows="2" placeholder="Hướng dẫn giao hàng, giờ nhận hàng..."></textarea>
            </div>
            
            <h3 style="margin-top: 30px; border-top: 2px solid #eee; padding-top: 20px;">
              <i class="fas fa-money-bill-wave"></i> Phương thức thanh toán
            </h3>
            
            <div class="payment-methods">
              <label class="payment-option">
                <input type="radio" name="payment" value="cod" checked>
                <div class="payment-content">
                  <i class="fas fa-truck"></i>
                  <div>
                    <strong>Thanh toán khi nhận hàng (COD)</strong>
                    <small>Trả tiền mặt khi nhận được hàng</small>
                  </div>
                </div>
              </label>
              
              <label class="payment-option">
                <input type="radio" name="payment" value="bank">
                <div class="payment-content">
                  <i class="fas fa-university"></i>
                  <div>
                    <strong>Chuyển khoản ngân hàng</strong>
                    <small>Chuyển khoản trước khi giao hàng</small>
                  </div>
                </div>
              </label>
              
              <label class="payment-option">
                <input type="radio" name="payment" value="momo">
                <div class="payment-content">
                  <i class="fas fa-mobile-alt"></i>
                  <div>
                    <strong>Ví MoMo</strong>
                    <small>Thanh toán qua ứng dụng MoMo</small>
                  </div>
                </div>
              </label>
            </div>
            
            <div class="form-group terms">
              <label>
                <input type="checkbox" required>
                Tôi đồng ý với <a href="#" style="color: #0066cc;">điều khoản và điều kiện</a> của Q&K Computer
              </label>
            </div>
            
            <button type="submit" class="btn checkout-btn">
              <i class="fas fa-paper-plane"></i> HOÀN TẤT ĐẶT HÀNG
            </button>
          </form>
        </div>
        
        <!-- Tóm tắt đơn hàng -->
        <div class="order-summary">
          <h3><i class="fas fa-receipt"></i> Tóm tắt đơn hàng</h3>
          
          <div class="order-items">
            ${cart.map(item => {
              const product = getProduct(item.id);
              const subtotal = product.price * item.qty;
              return `
                <div class="order-item">
                  <div class="item-info">
                    <img src="${product.img}" alt="${product.name}">
                    <div>
                      <strong>${product.name}</strong>
                      <small>Số lượng: ${item.qty}</small>
                    </div>
                  </div>
                  <div class="item-price">${fmtPrice(subtotal)}</div>
                </div>
              `;
            }).join('')}
          </div>
          
          <div class="price-breakdown">
            <div class="price-row">
              <span>Tạm tính:</span>
              <span>${fmtPrice(total)}</span>
            </div>
            <div class="price-row">
              <span>Phí vận chuyển:</span>
              <span>${fmtPrice(shippingFee)}</span>
            </div>
            <div class="price-row total">
              <span><strong>Tổng cộng:</strong></span>
              <span><strong style="color: #d32f2f; font-size: 20px;">${fmtPrice(finalTotal)}</strong></span>
            </div>
          </div>
          
          <div class="order-note">
            <i class="fas fa-info-circle"></i>
            <small>Đơn hàng sẽ được xử lý trong 1-2 ngày làm việc. Bạn sẽ nhận được email xác nhận.</small>
          </div>
          
          <a href="#cart" class="btn outline" style="margin-top: 20px; width: 100%;">
            <i class="fas fa-arrow-left"></i> Quay lại giỏ hàng
          </a>
        </div>
      </div>
    </section>
  `;
  
  // Xử lý form submit
  document.getElementById('checkoutForm').addEventListener('submit', function(e) {
    e.preventDefault();
    processCheckout();
  });
}

// Xử lý thanh toán
function processCheckout() {
  const fullName = document.getElementById('fullName').value;
  const phone = document.getElementById('phone').value;
  const email = document.getElementById('email').value;
  const address = document.getElementById('address').value;
  const city = document.getElementById('city').value;
  const district = document.getElementById('district').value;
  const note = document.getElementById('note').value;
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  
  // Lấy thông tin giỏ hàng
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const total = cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product.price * item.qty);
  }, 0) + 30000; // + phí vận chuyển
  
  // Tạo đơn hàng
  const order = {
    id: 'ORD' + Date.now(),
    customer: { fullName, phone, email, address, city, district, note },
    paymentMethod,
    items: cart,
    total: total,
    date: new Date().toLocaleString('vi-VN'),
    status: 'pending'
  };
  
  // Lưu đơn hàng (trong thực tế sẽ gửi lên server)
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
  
  // Xóa giỏ hàng
  localStorage.removeItem('cart');
  setCartCount();
  
  // Hiển thị thông báo thành công
  $app.innerHTML = `
    <section class="section" style="text-align: center;">
      <div class="success-checkout">
        <div class="success-icon">
          <i class="fas fa-check-circle"></i>
        </div>
        <h2 style="color: #28a745; margin: 20px 0;">Đặt hàng thành công!</h2>
        <div class="order-details">
          <p><strong>Mã đơn hàng:</strong> ${order.id}</p>
          <p><strong>Khách hàng:</strong> ${fullName}</p>
          <p><strong>Số điện thoại:</strong> ${phone}</p>
          <p><strong>Địa chỉ giao hàng:</strong> ${address}, ${district}, ${city}</p>
          <p><strong>Phương thức thanh toán:</strong> ${paymentMethod === 'cod' ? 'COD' : paymentMethod === 'bank' ? 'Chuyển khoản' : 'MoMo'}</p>
          <p><strong>Tổng tiền:</strong> <span style="color: #d32f2f; font-weight: bold;">${fmtPrice(total)}</span></p>
          <p><strong>Thời gian đặt hàng:</strong> ${order.date}</p>
        </div>
        <div style="margin: 30px 0;">
          <p>Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất để xác nhận đơn hàng.</p>
          <p>Cảm ơn bạn đã mua sắm tại Q&K Computer!</p>
        </div>
        <div class="success-actions">
          <a href="#home" class="btn" style="margin-right: 10px;">
            <i class="fas fa-home"></i> Về trang chủ
          </a>
          <a href="#catalog" class="btn outline">
            <i class="fas fa-shopping-bag"></i> Tiếp tục mua sắm
          </a>
        </div>
      </div>
    </section>
  `;
}

// Thêm route vào router
function router() {
  const hash = window.location.hash || "#home";
  const [route, query] = hash.split("?");
  const params = new URLSearchParams(query || "");

  if (route === "#home") renderHome();
  else if (route === "#catalog") renderCatalog();
  else if (route === "#product") renderProduct(params);
  else if (route === "#cart") renderCart();
  else if (route === "#contact") renderContact();
  else if (route === "#login") {
    if (checkLogin()) {
      renderProfile();
    } else {
      window.location.href = 'login.html';
    }
  }
  else if (route === "#checkout") renderCheckout(); // Thêm dòng này
  else renderHome();
  
  updateLoginUI();
}




function router() {
  const hash = window.location.hash || "#home";
  const [route, query] = hash.split("?");
  const params = new URLSearchParams(query || "");

  if (route === "#home") renderHome();
  else if (route === "#catalog") renderCatalog();
  else if (route === "#product") renderProduct(params);
  else if (route === "#cart") renderCart();
  else if (route === "#contact") renderContact();
  else if (route === "#login") renderLogin();
  else renderHome();
}


window.addEventListener("hashchange", router);

// Khởi tạo
router();
setCartCount();
