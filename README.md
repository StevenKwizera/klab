# Dessert Shop

A beautiful, interactive dessert shopping website built with TypeScript, HTML, and CSS.

## Features

- 🍰 Browse a curated selection of delicious desserts
- 🛒 Interactive shopping cart with real-time updates
- 💾 Persistent cart state using localStorage
- 📱 Fully responsive design for all devices
- ✨ Smooth animations and modern UI
- 🎯 Type-safe code with TypeScript
- ♻️ Carbon-neutral delivery message

## Pages

1. **Home** (`home.html`) - Landing page with introduction and features
2. **Shop** (`index.html`) - Browse all desserts and add to cart
3. **Cart** (`cart.html`) - Review items, adjust quantities, and checkout
4. **About** (`about.html`) - Learn about the project and technology

## Project Structure

```
dessertfood/
├── index.html              # Main shop page
├── home.html               # Home/landing page
├── cart.html               # Shopping cart page
├── about.html              # About page
├── assets/
│   └── images/             # All product images and icons
└── src/
    ├── styles.css          # Main stylesheet
    ├── types.ts            # TypeScript type definitions
    ├── products.ts         # Product data
    ├── money.ts            # Money formatting utilities
    ├── ui.ts               # UI helper functions
    ├── cartStore.ts        # Cart state management
    └── pages/
        ├── home.ts         # Home page logic
        ├── home.css        # Home page styles
        ├── shop.ts         # Shop page logic
        ├── shop.css        # Shop page styles
        ├── cart.ts         # Cart page logic
        ├── cart.css        # Cart page styles
        ├── about.ts        # About page logic
        └── about.css       # About page styles
```

## Technologies Used

- **TypeScript** - Type-safe JavaScript
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **LocalStorage API** - Persistent cart state

## Getting Started

Since this is a TypeScript project, you'll need to set up a development environment:

### Option 1: Using Vite (Recommended)

1. Install dependencies:
   ```bash
   npm init -y
   npm install -D vite typescript
   ```

2. Create a `vite.config.ts`:
   ```typescript
   import { defineConfig } from 'vite';
   
   export default defineConfig({
     server: {
       port: 3000
     }
   });
   ```

3. Add to `package.json`:
   ```json
   {
     "scripts": {
       "dev": "vite",
       "build": "vite build"
     }
   }
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

### Option 2: Using a Simple HTTP Server

If you just want to view the HTML structure without TypeScript compilation:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server
```

Then open your browser to the provided localhost URL.

## Features in Detail

### Shopping Cart
- Add items with a single click
- Increment/decrement quantities
- Remove items individually
- View real-time total
- Cart persists across page refreshes

### Order Confirmation
- Modal popup with order summary
- Review all items and quantities
- See final order total
- Start new orders easily

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimizations
- Smooth breakpoints for all screen sizes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for educational purposes.
"# klab" 
