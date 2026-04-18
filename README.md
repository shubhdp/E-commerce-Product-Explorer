# E-commerce Product Explorer

## Project Overview

The **E-commerce Product Explorer** is a responsive frontend web application built using **React (Vite)**.
The application allows users to browse products, search and filter products, view product details, and manage a shopping cart.

Product data is fetched dynamically from the **FakeStore API**, making the application behave like a small real-world product browsing system. The project demonstrates clean component architecture, API handling, responsive design, and state management.

---

## Tech Stack

* **React (Vite)** – Frontend framework
* **Tailwind CSS** – Styling and responsive layout
* **React Router** – Client-side routing
* **Context API** – Global state management
* **Axios** – API requests
* **FakeStore API** – Product data source

---

## APIs Used

* https://fakestoreapi.com/products
* https://fakestoreapi.com/products/categories

These APIs provide product data and categories used in the application.

---

## Features Implemented

### Authentication

* Basic login functionality
* User session stored in **localStorage**
* Protected routes for authenticated pages

### Product Listing

* Fetch products from API
* Display product image, title, and price
* Responsive product grid layout

### Search

* Search products by title
* Debounced search to improve performance

### Category Filter

* Filter products based on categories
* Categories dynamically loaded from API

### Product Details

* Detailed product page with description, image, and price
* Add products to cart

### Cart Management

* Add products to cart
* Remove items from cart
* Quantity handling
* Cart data stored in **localStorage**
* Total price calculation

### Pagination

* Products displayed using pagination
* 8 products per page
* Next and Previous navigation

### Data Handling

* Pagination implemented for performance
* Debounced search to avoid unnecessary re-renders

### API Handling

* API calls handled through a **service layer**
* Loading state displayed while fetching data
* Error state handled when API request fails
* Empty state handled when no products match search/filter

### UI / UX

* Clean spacing and layout using Tailwind CSS
* Responsive design for desktop, tablet, and mobile
* Clear interaction feedback for buttons and actions
* Simple and intuitive user flow

---

## Project Structure

```
src
 ├ components
 │   ├ Navbar.jsx
 │   └ ProductCard.jsx
 │
 ├ context
 │   ├ AuthContext.jsx
 │   └ CartContext.jsx
 │
 ├ pages
 │   ├ Login.jsx
 │   ├ Products.jsx
 │   ├ ProductDetails.jsx
 │   └ Cart.jsx
 │
 ├ services
 │   └ api.js
 │
 ├ utils
 │   └ debounce.js
 │
 ├ App.jsx
 └ main.jsx
```

---

## Key Decisions and Assumptions

### Component-Based Architecture

The application uses reusable components such as **Navbar** and **ProductCard** to improve maintainability and code organization.

### Service Layer for API Calls

All API requests are handled in **services/api.js** to avoid calling APIs directly inside multiple components.

### Context API for State Management

Global states like **authentication** and **cart management** are handled using the **Context API**, avoiding unnecessary prop drilling.

### LocalStorage for Persistence

LocalStorage is used to store:

* Login session
* Cart items

This ensures the application state persists after page refresh.

### Debounced Search

A **debounce utility function** is implemented to prevent excessive state updates while typing in the search field.

### Pagination Strategy

Client-side pagination is implemented with **8 products per page** to improve performance and maintain a clean UI.

### API Assumption

The project assumes that the **FakeStore API remains available and returns valid product data**.

---

## Setup Instructions

### Clone the repository

```
git clone https://github.com/shubhdp/E-commerce-Product-Explorer.git
```

### Install dependencies

```
npm install
```

### Run the project

```
npm run dev
```

### Open in browser

```
http://localhost:5173
```

---

## Deployment

The application is deployed using **Vercel**.

Live Application:
https://e-commerce-product-explorer.vercel.app

---

## Author

**Shubhadeep Mandal**
B.Tech – Artificial Intelligence and Machine Learning
