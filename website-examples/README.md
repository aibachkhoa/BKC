# BachKhoaCoin Website Integration Examples

Các ví dụ tích hợp BKC vào website của bạn.

---

## Files Có Sẵn:

### 1. **swap-widget.html** - Swap Widget Page
Trang web đơn giản với swap widget và thông tin token.

**Features:**
- Hiển thị thông tin token
- Button "Add to MetaMask"
- Copy contract address
- Links đến Etherscan
- Responsive design

**Cách sử dụng:**
```bash
# Mở trực tiếp trong browser
open swap-widget.html

# Hoặc host trên web server
python -m http.server 8000
# Sau đó vào: http://localhost:8000/swap-widget.html
```

---

### 2. **payment-integration.html** - Payment Integration
Trang demo cho phép users mua sản phẩm bằng BKC.

**Features:**
- Connect MetaMask
- Hiển thị balance
- Transfer BKC để mua sản phẩm
- Tracking transaction
- Real-time updates

**Cách sử dụng:**
```bash
# Mở file
open payment-integration.html

# Hoặc
python -m http.server 8000
# Vào: http://localhost:8000/payment-integration.html
```

**Customize:**
```javascript
// Trong file HTML, tìm và sửa:
const MERCHANT_ADDRESS = 'YOUR_MERCHANT_ADDRESS'; // Địa chỉ nhận thanh toán

// Giá sản phẩm:
<div class="product-price">1,000 BKC</div>
onclick="buyProduct(1000)" // số lượng BKC
```

---

### 3. **BKCSwap.jsx** - React Component
React component để tích hợp vào React app.

**Installation:**
```bash
npm install ethers
```

**Usage:**
```jsx
import BKCSwap from './BKCSwap';

function App() {
  return (
    <div>
      <BKCSwap />
    </div>
  );
}
```

**Props (có thể customize):**
```jsx
<BKCSwap 
  contractAddress="0x7418fF4300262A8439C06901824e72a846Ef544c"
  merchantAddress="YOUR_MERCHANT_ADDRESS"
  network="sepolia"
/>
```

---

## Quick Start - Tạo Website Đầy Đủ

### **Option 1: Static HTML (Đơn giản nhất)**

1. **Copy file HTML:**
   ```bash
   cp swap-widget.html index.html
   ```

2. **Host trên GitHub Pages (Miễn phí):**
   ```bash
   # Tạo repo trên GitHub
   git init
   git add index.html
   git commit -m "Add BKC swap page"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/bkc-website.git
   git push -u origin main

   # Enable GitHub Pages:
   # Settings → Pages → Source: main branch → Save
   # Website sẽ live tại: https://YOUR_USERNAME.github.io/bkc-website/
   ```

3. **Hoặc host trên Netlify/Vercel (Miễn phí):**
   - Drag & drop file vào Netlify.com
   - Website live ngay lập tức

---

### **Option 2: React App (Professional)**

1. **Tạo React app:**
   ```bash
   npx create-react-app bkc-website
   cd bkc-website
   npm install ethers
   ```

2. **Copy component:**
   ```bash
   cp BKCSwap.jsx src/
   ```

3. **Update App.js:**
   ```jsx
   import BKCSwap from './BKCSwap';
   
   function App() {
     return (
       <div className="App">
         <BKCSwap />
       </div>
     );
   }
   
   export default App;
   ```

4. **Run:**
   ```bash
   npm start
   ```

5. **Deploy:**
   ```bash
   npm run build
   # Deploy folder "build" lên Netlify/Vercel/GitHub Pages
   ```

---

### **Option 3: Next.js (SEO Friendly)**

1. **Tạo Next.js app:**
   ```bash
   npx create-next-app@latest bkc-website
   cd bkc-website
   npm install ethers
   ```

2. **Create page:**
   ```jsx
   // pages/index.js
   import BKCSwap from '../components/BKCSwap';
   
   export default function Home() {
     return (
       <div>
         <h1>BachKhoaCoin</h1>
         <BKCSwap />
       </div>
     );
   }
   ```

3. **Deploy trên Vercel:**
   ```bash
   # Vercel tự động detect Next.js
   # Chỉ cần push lên GitHub và connect với Vercel
   ```

---

## Customization Guide

### **1. Thay Đổi Colors:**

```css
/* Trong file HTML hoặc CSS */
--primary-color: #667eea;  /* Màu chính */
--secondary-color: #764ba2; /* Màu phụ */
--background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### **2. Thay Đổi Contract Address:**

```javascript
const BKC_CONTRACT = '0x7418fF4300262A8439C06901824e72a846Ef544c'; // Sepolia
// Đổi thành mainnet contract khi deploy mainnet
```

### **3. Thay Đổi Merchant Address:**

```javascript
const MERCHANT_ADDRESS = 'YOUR_WALLET_ADDRESS'; // Địa chỉ nhận thanh toán
```

### **4. Thêm Products:**

```html
<div class="product">
  <div class="product-info">
    <h3>Tên Sản Phẩm</h3>
    <p>Mô tả</p>
    <div class="product-price">1,000 BKC</div>
  </div>
  <button class="button" onclick="buyProduct(1000)">
    Mua Ngay
  </button>
</div>
```

---

## Hosting Options (Miễn Phí)

### **1. GitHub Pages**
- Miễn phí
- Custom domain
- HTTPS tự động
- Deploy: 1 phút

**Steps:**
```bash
git push origin main
# Settings → Pages → Enable
```

### **2. Netlify**
- Miễn phí
- Tự động deploy từ Git
- Custom domain
- Form submissions
- Deploy: 30 giây

**Steps:**
1. Vào netlify.com
2. Drag & drop folder hoặc connect Git
3. Done!

### **3. Vercel**
- Miễn phí
- Perfect cho React/Next.js
- Edge network
- Analytics
- Deploy: 30 giây

### **4. Cloudflare Pages**
- Miễn phí
- CDN toàn cầu
- Unlimited bandwidth
- Web3 friendly

---

## Advanced Features

### **1. Add Price Chart:**

```html
<!-- TradingView Widget -->
<script src="https://s3.tradingview.com/tv.js"></script>
<div id="tradingview_chart"></div>
<script>
  new TradingView.widget({
    "container_id": "tradingview_chart",
    "symbol": "UNISWAP:BKCETH",
    "interval": "D",
    "theme": "light",
  });
</script>
```

### **2. Add Wallet Balance Tracker:**

```javascript
async function trackBalance() {
  const contract = new ethers.Contract(BKC_CONTRACT, BKC_ABI, provider);
  
  // Listen for transfer events
  contract.on("Transfer", (from, to, amount) => {
    if (to === userAddress || from === userAddress) {
      updateBalance();
    }
  });
}
```

### **3. Add Transaction History:**

```javascript
async function getTransactionHistory() {
  const contract = new ethers.Contract(BKC_CONTRACT, BKC_ABI, provider);
  
  const filter = contract.filters.Transfer(userAddress, null);
  const events = await contract.queryFilter(filter, -10000);
  
  return events.map(event => ({
    to: event.args.to,
    amount: ethers.utils.formatUnits(event.args.amount, 18),
    txHash: event.transactionHash
  }));
}
```

---

## Mobile Responsive

Tất cả examples đều responsive và hoạt động tốt trên:
- Desktop
- Tablet
- Mobile
- MetaMask mobile app

---

## Security Checklist

Trước khi deploy production:

- [ ] Kiểm tra contract address đúng
- [ ] Test trên testnet trước
- [ ] Validate user inputs
- [ ] Handle errors properly
- [ ] HTTPS enabled
- [ ] No hardcoded private keys
- [ ] Rate limiting (nếu có backend)
- [ ] Monitor for suspicious transactions

---

## Troubleshooting

### **MetaMask không connect:**
```javascript
// Check if MetaMask is installed
if (typeof window.ethereum === 'undefined') {
  alert('Please install MetaMask!');
  window.open('https://metamask.io/download/');
}
```

### **Wrong network:**
```javascript
// Check network
const chainId = await window.ethereum.request({ method: 'eth_chainId' });
if (chainId !== '0xaa36a7') { // Sepolia chainId
  alert('Please switch to Sepolia network');
}
```

### **Transaction fails:**
- Check balance đủ BKC
- Check gas fees đủ ETH
- Check contract address đúng
- Check network đúng (Sepolia)

---

## Support

Cần giúp đỡ?
- Docs: README.md files
- Etherscan: https://sepolia.etherscan.io/address/0x7418fF4300262A8439C06901824e72a846Ef544c

---

## Next Steps

1. Chọn template phù hợp
2. Customize cho brand của bạn
3. Test trên Sepolia
4. Deploy website
5. Share với community
6. Chuẩn bị cho mainnet launch

---

*Developed by [AIBachKhoa](https://aibachkhoa.com)*
