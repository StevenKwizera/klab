# 🚀 Quick Start Guide

## Getting Started with Dessert Shop

### Step 1: Install Dependencies

Open your terminal in the `dessertfood` folder and run:

```bash
npm install
```

This will install:
- Vite (development server)
- TypeScript (type checking)

### Step 2: Start the Development Server

```bash
npm run dev
```

You should see output like:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### Step 3: Open in Your Browser

1. Open your browser
2. Navigate to `http://localhost:3000/home.html`
3. Start exploring!

## 🎯 Quick Tour

### Home Page
- Start at `http://localhost:3000/home.html`
- See an introduction to the dessert shop
- Learn about features

### Shop Page
- Navigate to `http://localhost:3000/index.html` or click "Shop"
- Browse 9 delicious desserts
- Click "Add to Cart" on any dessert
- Use +/- buttons to adjust quantities
- See the cart update in real-time on the right sidebar

### Cart Page
- Click "Cart" in the navigation or "Go to Cart"
- Review all items
- Adjust quantities or remove items
- Click "Confirm Order" to see the order confirmation modal
- Click "Start New Order" to clear the cart

### About Page
- Learn about the project
- See the technologies used

## 💡 Tips

1. **Cart Persistence**: Your cart is saved to localStorage, so it persists even if you refresh the page or close the browser!

2. **Responsive Design**: Try resizing your browser window or opening on mobile - the design adapts beautifully!

3. **Keyboard Navigation**: Press `Esc` key when the order confirmation modal is open to close it.

4. **TypeScript**: All code is type-safe with TypeScript, providing better development experience.

## 📱 Test Responsive Design

Try these viewport sizes:
- **Mobile**: < 720px
- **Tablet**: 720px - 980px  
- **Desktop**: > 980px

## 🔧 Other Commands

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 🎨 Customization

All styles are in:
- `src/styles.css` - Main styles
- `src/pages/*.css` - Page-specific styles

Edit the colors in `src/styles.css` under `:root` to change the theme!

## 📚 Learn More

Check out:
- `README.md` - Full documentation
- `PROJECT_SUMMARY.md` - Complete project overview

---

**Enjoy shopping for desserts! 🍰**
