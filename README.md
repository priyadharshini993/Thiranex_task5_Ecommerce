# ShopEase – Full Stack E-Commerce Website

ShopEase is a full-stack e-commerce web application developed as part of the **Thiranex Web Development Internship**. It provides users with an easy shopping experience through product browsing, search, category filtering, and shopping cart management.

## Features

- Display 24 products.
- Search products by name.
- Filter products by category.
- Add products to the shopping cart.
- Increase or decrease product quantity.
- Remove products from the cart.
- Store and retrieve product information using MongoDB.

## Technologies Used

**Frontend**
- React.js
- Vite
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
Thiranex_task5_Ecommerce/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── productRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/priyadharshini993/Thiranex_task5_Ecommerce.git
cd Thiranex_task5_Ecommerce
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 3. Start the Backend

```bash
node server.js
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 5. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Database

MongoDB is used to store product information. Mongoose is used to connect the backend application with the database.

## Internship

**Organization:** Thiranex  
**Domain:** Web Development  
**Project:** Task 5 – E-Commerce Website

## Author

**B. Priyadharshini**

