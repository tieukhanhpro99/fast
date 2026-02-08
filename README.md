# 🌿 Đồng Nai Wild - Nơi Thiên Nhiên Kể Chuyện

Trang web quảng bá truyền thông về các địa điểm thiên nhiên nổi tiếng của Đồng Nai, Việt Nam.

![Đồng Nai Wild](https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1200)

## 📋 Mục Lục

- [Giới Thiệu](#giới-thiệu)
- [Tính Năng](#tính-năng)
- [Công Nghệ Sử Dụng](#công-nghệ-sử-dụng)
- [Cài Đặt](#cài-đặt)
- [Hướng Dẫn Sử Dụng](#hướng-dẫn-sử-dụng)
- [Cấu Trúc Dự Án](#cấu-trúc-dự-án)
- [Tùy Chỉnh](#tùy-chỉnh)
- [Tối Ưu Hóa](#tối-ưu-hóa)
- [Triển Khai](#triển-khai)
- [Đóng Góp](#đóng-góp)
- [Giấy Phép](#giấy-phép)

## 🌟 Giới Thiệu

**Đồng Nai Wild** là một trang web campaign/media quảng bá về vẻ đẹp thiên nhiên của tỉnh Đồng Nai. Trang web được thiết kế với phong cách editorial/magazine hiện đại, sang trọng, tập trung vào storytelling và trải nghiệm người dùng tuyệt vời.

### Mục Đích

- Nâng cao nhận thức về giá trị thiên nhiên của Đồng Nai
- Quảng bá hình ảnh và thu hút du khách
- Kêu gọi bảo vệ môi trường và phát triển bền vững
- Cung cấp tài nguyên truyền thông cho báo chí và blogger

## ✨ Tính Năng

### 🎨 Thiết Kế & UI/UX

- **Phong cách Editorial/Magazine**: Layout hiện đại, sang trọng
- **Responsive Design**: Hoạt động hoàn hảo trên mọi thiết bị
- **Dark/Light Mode**: Tự động thích ứng theo theme thiên nhiên
- **Typography đẹp**: Sử dụng Google Fonts cao cấp
- **Color Scheme**: Màu xanh thiên nhiên, trắng, tông đất

### 🚀 Tính Năng Tương Tác

- **Hero Section**: Video background với slogan ấn tượng
- **Gallery Slideshow**: Swiper.js với hiệu ứng mượt mà
- **Scroll Animations**: AOS library cho hiệu ứng fade-in
- **Parallax Effect**: Hiệu ứng cuộn mượt mà
- **Counter Animation**: Số liệu thống kê động
- **Lightbox Gallery**: Xem ảnh full screen
- **Social Share**: Chia sẻ lên Facebook, Twitter, Instagram, LinkedIn
- **Smooth Scroll**: Cuộn mượt mà đến các section
- **Scroll to Top**: Button quay về đầu trang

### 📱 Responsive & Performance

- **Mobile First**: Tối ưu cho thiết bị di động
- **Lazy Loading**: Tải ảnh khi cần thiết
- **Optimized Images**: Sử dụng Unsplash với quality parameter
- **Fast Loading**: CSS & JS được tối ưu hóa
- **SEO Friendly**: Meta tags và semantic HTML

### 🌍 Nội Dung

- **8 Địa Điểm Thiên Nhiên**: Thông tin chi tiết và hấp dẫn
- **Story Cards**: Mỗi địa điểm như một câu chuyện riêng
- **Gallery**: 3-5 ảnh chất lượng cao cho mỗi địa điểm
- **Facts & Stats**: Số liệu thú vị và ấn tượng
- **Quotes**: Trích dẫn truyền cảm hứng
- **Hashtags**: Cho social media marketing
- **Timeline**: Lịch sử bảo tồn thiên nhiên
- **Video Section**: Embed YouTube videos
- **Testimonials**: Chia sẻ từ du khách và chuyên gia
- **Media Kit**: Tài nguyên cho báo chí

## 🛠 Công Nghệ Sử Dụng

### Frontend

- **HTML5**: Semantic markup
- **CSS3**: Custom CSS với variables
- **JavaScript (ES6+)**: Vanilla JS, không framework

### Libraries & Frameworks

- **[AOS](https://michalsnik.github.io/aos/)**: Animate On Scroll (v2.3.1)
- **[Swiper](https://swiperjs.com/)**: Modern slider (v11)
- **[Font Awesome](https://fontawesome.com/)**: Icons (v6.5.1)
- **[Google Fonts](https://fonts.google.com/)**: Typography
  - Playfair Display (Headings)
  - Poppins (Body)
  - Libre Baskerville (Accent)

### Image Sources

- **[Unsplash](https://unsplash.com/)**: High-quality nature images
- **[Mixkit](https://mixkit.co/)**: Free video backgrounds

## 📦 Cài Đặt

### Yêu Cầu

- Web browser hiện đại (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code, Sublime Text, etc.)
- Live server (optional, cho development)

### Bước 1: Clone hoặc Download

```bash
# Clone repository (nếu có Git)
git clone https://github.com/yourusername/dongnai-wild.git

# Hoặc download ZIP và giải nén
```

### Bước 2: Cấu Trúc Files

```
dongnai-wild/
│
├── index.html          # File HTML chính
├── styles.css          # File CSS
├── script.js           # File JavaScript
└── README.md           # File này
```

### Bước 3: Chạy Trang Web

#### Cách 1: Mở trực tiếp

- Double-click vào file `index.html`
- Trang web sẽ mở trong browser mặc định

#### Cách 2: Sử dụng Live Server (Khuyến nghị)

Nếu dùng VS Code:

```bash
# Cài đặt Live Server extension
# Nhấn chuột phải vào index.html
# Chọn "Open with Live Server"
```

Hoặc dùng Python:

```bash
# Python 3
python -m http.server 8000

# Mở browser: http://localhost:8000
```

Hoặc dùng Node.js:

```bash
# Cài đặt http-server
npm install -g http-server

# Chạy server
http-server

# Mở browser: http://localhost:8080
```

## 📖 Hướng Dẫn Sử Dụng

### Navigation

- **Navbar**: Cố định ở đầu trang, tự động thay đổi khi scroll
- **Mobile Menu**: Click hamburger icon để mở menu trên mobile
- **Smooth Scroll**: Click vào link sẽ cuộn mượt đến section tương ứng

### Hero Section

- **Video Background**: Tự động play khi load trang
- **CTA Buttons**: "Khám phá ngay" và "Xem video"
- **Scroll Indicator**: Mũi tên chỉ xuống, click để scroll

### Gallery

- **Swiper Controls**:
  - Mũi tên trái/phải: Chuyển slide
  - Dots pagination: Click để jump đến slide
  - Auto-play: Tự động chuyển sau 5 giây
  - Keyboard: Arrow keys để navigate
- **Lightbox**: Click vào ảnh để xem full screen
  - ESC hoặc X: Đóng lightbox
  - Click bên ngoài: Đóng lightbox

### Tương Tác

- **Counters**: Tự động chạy khi scroll đến stats section
- **Share Buttons**: Click để chia sẻ lên social media
- **Scroll to Top**: Hiện khi scroll xuống > 500px

## 🗂 Cấu Trúc Dự Án

### HTML Structure

```
├── Navigation
├── Hero Section
├── About Section (Giới thiệu + Stats)
├── Destinations Section (8 địa điểm)
│   ├── Vườn Quốc gia Nam Cát Tiên
│   ├── Hồ Trị An
│   ├── Núi Chứa Chan
│   ├── Khu sinh thái Giang Điền
│   ├── Thác Giang Điền
│   ├── Núi Bà Rá
│   ├── Bù Gia Mập
│   └── Hồ Cái Tàng Phá
├── Conservation Section (Bảo tồn)
├── Timeline Section (Lịch sử)
├── Video Section
├── Testimonials Section
├── Media Kit Section
├── CTA Section (Call to Action)
└── Footer
```

### CSS Architecture

```css
├── Reset & Global Styles
├── CSS Variables (Colors, Fonts, Spacing)
├── Typography
├── Buttons
├── Navigation
├── Hero Section
├── About Section
├── Destinations Section
├── Conservation Section
├── Timeline Section
├── Video Section
├── Testimonials Section
├── Media Kit Section
├── CTA Section
├── Footer
├── Scroll to Top
├── Responsive Design (@media queries)
└── Animations & Keyframes
```

### JavaScript Modules

```javascript
├── Initialization (DOMContentLoaded)
├── Navigation (Mobile menu, Scroll effect)
├── AOS (Animate On Scroll)
├── Swiper Sliders (Gallery)
├── Counter Animation (Stats)
├── Scroll to Top
├── Lazy Loading (Images)
├── Smooth Scroll
├── Share Buttons
├── Gallery Lightbox
├── Parallax Effect
├── Utility Functions
└── Error Handling
```

## 🎨 Tùy Chỉnh

### Thay Đổi Màu Sắc

Mở file `styles.css` và chỉnh sửa CSS variables:

```css
:root {
    --primary-green: #2d5016;      /* Màu xanh chủ đạo */
    --secondary-green: #4a7c2c;    /* Màu xanh phụ */
    --light-green: #7fb069;        /* Màu xanh nhạt */
    --accent-green: #9bc184;       /* Màu accent */
    /* ... */
}
```

### Thay Đổi Typography

```css
:root {
    --font-heading: 'Playfair Display', serif;
    --font-body: 'Poppins', sans-serif;
    --font-accent: 'Libre Baskerville', serif;
}
```

### Thêm/Sửa Địa Điểm

1. Copy một `<article class="destination-story">` trong `index.html`
2. Thay đổi nội dung (title, description, images)
3. Tạo Swiper mới với class `gallerySwiper9` (hoặc số tiếp theo)
4. Update JavaScript để initialize swiper mới:

```javascript
// Trong script.js, function initSwipers()
for (let i = 1; i <= 9; i++) {  // Tăng số lượng
    // ...
}
```

### Thay Đổi Video Background

Trong `index.html`, thay đổi URL video:

```html
<video autoplay muted loop playsinline class="hero-video">
    <source src="YOUR_VIDEO_URL.mp4" type="video/mp4">
</video>
```

### Thay Đổi Hình Ảnh

- Tìm URL Unsplash trong HTML
- Thay bằng URL mới hoặc upload ảnh local
- Sử dụng keywords để tìm ảnh phù hợp trên Unsplash

## ⚡ Tối Ưu Hóa

### Performance

1. **Optimize Images**:
   - Sử dụng WebP format
   - Compress images (TinyPNG, ImageOptim)
   - Đặt width/height attributes

2. **Minify Code**:
   ```bash
   # Minify CSS
   cssnano styles.css styles.min.css

   # Minify JavaScript
   terser script.js -o script.min.js
   ```

3. **Lazy Loading**:
   - Đã implement cho images
   - Consider lazy load cho videos

4. **CDN**:
   - Tất cả libraries đã dùng CDN
   - Consider self-hosting cho production

### SEO

1. **Meta Tags**: Đã có trong `<head>`
2. **Open Graph**: Thêm OG tags cho social sharing
3. **Sitemap**: Tạo sitemap.xml
4. **Robots.txt**: Tạo robots.txt

```html
<!-- Thêm vào <head> -->
<meta property="og:title" content="Đồng Nai Wild - Nơi Thiên Nhiên Kể Chuyện">
<meta property="og:description" content="Khám phá vẻ đẹp thiên nhiên hoang sơ của Đồng Nai">
<meta property="og:image" content="URL_TO_PREVIEW_IMAGE">
<meta property="og:url" content="https://yourwebsite.com">
<meta name="twitter:card" content="summary_large_image">
```

### Accessibility

1. **ARIA Labels**: Đã có cho buttons
2. **Alt Text**: Thêm alt text mô tả cho images
3. **Keyboard Navigation**: Đã implement
4. **Color Contrast**: Kiểm tra với WAVE tool

## 🚀 Triển Khai

### Hosting Options

#### 1. GitHub Pages (Miễn phí)

```bash
# Tạo repository trên GitHub
# Push code lên
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/repo.git
git push -u origin main

# Vào Settings > Pages > chọn branch main
# Website sẽ có tại: https://username.github.io/repo/
```

#### 2. Netlify (Miễn phí)

- Drag & drop folder vào netlify.com/drop
- Hoặc connect với GitHub repo
- Auto deploy khi push code

#### 3. Vercel (Miễn phí)

- Import GitHub repository
- Auto deploy và custom domain

#### 4. Traditional Hosting

- Upload files via FTP
- Upload index.html, styles.css, script.js
- Đảm bảo tất cả paths đúng

### Custom Domain

1. Mua domain (GoDaddy, Namecheap, etc.)
2. Update DNS settings
3. Point to hosting provider
4. Update canonical URLs trong code

## 🤝 Đóng Góp

Contributions are welcome!

### Cách Đóng Góp

1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### Guidelines

- Code clean, có comments
- Follow existing style
- Test trên nhiều browsers
- Update README nếu cần

## 📝 To-Do List

- [ ] Add more destinations
- [ ] Implement search functionality
- [ ] Add language switcher (EN/VI)
- [ ] Create blog section
- [ ] Add booking/tour integration
- [ ] Implement dark mode toggle
- [ ] Add weather widget
- [ ] Create admin panel
- [ ] Add newsletter subscription
- [ ] Implement analytics

## 🐛 Bug Reports

Nếu phát hiện bug, vui lòng:

1. Check xem bug đã được report chưa
2. Tạo issue mới với:
   - Mô tả chi tiết bug
   - Steps to reproduce
   - Screenshots (nếu có)
   - Browser/Device info

## 📄 Giấy Phép

This project is licensed under the MIT License - see below:

```
MIT License

Copyright (c) 2025 Đồng Nai Wild

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👏 Credits

### Images
- [Unsplash](https://unsplash.com/) - High-quality nature photography

### Videos
- [Mixkit](https://mixkit.co/) - Free video backgrounds

### Libraries
- [AOS](https://michalsnik.github.io/aos/) - Animate On Scroll
- [Swiper](https://swiperjs.com/) - Modern slider
- [Font Awesome](https://fontawesome.com/) - Icons
- [Google Fonts](https://fonts.google.com/) - Typography

### Inspiration
- National Geographic
- Lonely Planet
- Vietnam Tourism Board

## 📧 Liên Hệ

- Website: [https://dongnai-wild.com](https://dongnai-wild.com)
- Email: info@dongnai-nature.vn
- Facebook: @DongNaiWild
- Instagram: @dongnai_wild

---

<div align="center">

**🌿 Made with ❤️ for Nature Conservation 🌿**

*Protect nature, protect our future!*

⭐ Nếu bạn thích project này, hãy cho một star! ⭐

</div>
