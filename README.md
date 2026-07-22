# Paradise Nursery

Paradise Nursery is a dynamic React + Redux shopping cart web application built for an online plant shop. Users can browse houseplants across multiple categories, view plant thumbnails, names, and prices, add plants to a shopping cart, and manage cart items — including adjusting quantities and removing items — with the total cost updating dynamically.

## Features
- Landing page with company introduction and "Get Started" button
- Product listing page with plants grouped into categories
- Add to Cart functionality with disabled button state and live cart count
- Shopping cart page with quantity controls, item removal, and total cost calculation
- Navigation bar available across all pages

## Tech Stack
- React
- Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- Vite
- CSS

## Getting Started
```bash
npm install
npm run dev
```

## Project Structure
```
src/
  App.jsx
  App.css
  main.jsx
  components/
    AboutUs.jsx
    ProductList.jsx
    CartItem.jsx
    plantsData.js
  redux/
    CartSlice.jsx
    store.jsx
```
