
# ShopEase – Full-Stack E-Commerce Marketplace

**ShopEase** is a modern, general-purpose e-commerce marketplace designed to provide customers with a convenient online shopping experience. It brings products from multiple categories together in one place.

## Project Overview

ShopEase aims to provide a complete marketplace experience where customers can explore products, search by name, browse categories, manage their cart and wishlist, and proceed through a demo checkout experience.

## Features

### Frontend
- Modern and responsive user interface
- Product catalogue with multiple categories
- Product search and category filtering
- Product sorting and price filtering
- Product details view
- Shopping cart functionality
- Wishlist functionality
- Quantity management
- Demo checkout experience
- Locally stored product images

### Backend
- Node.js and Express.js server
- REST API structure
- CORS configuration
- JSON request handling
- Environment variable support
- MongoDB integration planned

## Product Categories

ShopEase includes the following shopping categories:

1. Electronics
2. Fashion
3. Beauty & Care
4. Home & Kitchen
5. Grocery & Food
6. Sports & Outdoors
7. Bags & Accessories
8. Books & Stationery
9. Travel & Lifestyle
10. Jewelry & Watches

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Frontend development server and build |
| JavaScript | Application functionality |
| CSS | Styling and responsive design |
| Node.js | Backend runtime |
| Express.js | Backend API |
| MongoDB | Planned database |
| Mongoose | MongoDB object modeling |
| Git | Version control |
| GitHub | Source code hosting |

## Project Structure

```text
ShopEase/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── data/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Noor-shii-ship-it/Full-Stack-E-Commerce-Marketplace.git
```

### 2. Open the Project

```bash
cd Full-Stack-E-Commerce-Marketplace
```

### 3. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal.

### 4. Run the Backend

Open another terminal:

```bash
cd backend
npm install
node server.js
```

Backend URL:

```text
http://localhost:5000
```

API test endpoint:

```text
http://localhost:5000/api/test
```

## Current Development Status

- [x] Frontend marketplace developed
- [x] Product catalogue added
- [x] Product categories added
- [x] Local product images added
- [x] Shopping cart implemented
- [x] Wishlist implemented
- [x] Initial Express backend created
- [ ] MongoDB database integration
- [ ] User registration and login
- [ ] Complete order management
- [ ] Real payment gateway integration
- [ ] Production deployment

## Future Improvements

- MongoDB database integration
- User authentication and authorization
- Product management APIs
- Order management system
- Admin dashboard
- Real payment gateway integration
- Frontend and backend deployment

## Author

**Noor Fatima**

## Repository

[ShopEase – Full-Stack E-Commerce Marketplace](https://github.com/Noor-shii-ship-it/Full-Stack-E-Commerce-Marketplace)

---

**ShopEase – Everything You Need, All in One Place.**
