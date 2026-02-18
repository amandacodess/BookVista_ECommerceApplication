
---
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

---

# 📚 BookVista – Personalized Book E-Commerce Platform

BookVista is a fully functional multi-page e-commerce bookstore built using HTML, CSS, and JavaScript.
It provides category-based browsing, individual product pages, dynamic recommendations, cart functionality, user authentication, and checkout processing.

This project was developed as a major academic project and focuses on modular design, usability, and scalability.

---

## 🚀 Core Features

### 🏠 1. Homepage

* Hero section with promotional banners
* Featured Books
* Category navigation (Horror, Indian, Romance, etc.)
* Testimonials section
* About section
* Search functionality

File:

```
front-page-demo.html
products.html
```

---

### 📖 2. Category Pages

Each genre has:

* A main category page
* 12 individual product pages
* Separate CSS styling
* Dynamic JS rendering

#### Categories Included:

* Featured → `featured.html`
* Horror → `horror.html`
* Romance (hrt) → `hrt.html`
* Indian → `indian.html`

Each category contains:

```
featured-product1.html → featured-product12.html
horror-product1.html → horror-product12.html
hrt-product1.html → hrt-product12.html
indian-product1.html → indian-product12.html
```

---

### 🛒 3. Shopping Cart System

* Sidebar cart (`sidebar.js`)
* Add to cart logic
* Quantity updates
* Cart persistence
* Checkout redirect

Main Files:

```
checkout.html
checkout.js
favorite.js
sidebar.js
```

---

### 💳 4. Checkout System

* Order summary display
* Shipping form
* Real-time validation
* Order confirmation message

Files:

```
checkout.html
checkout.js
checkout.css
```

---

### 🔐 5. User Authentication

* Login page
* Registration page
* Client-side validation
* Session handling

Files:

```
login.html
login.js
register.html
register.js
login.css
```

---

### 🎯 6. Personalized Recommendation System

* Genre-based suggestions
* Dynamic recommendations per product
* Sorting and filtering
* Related books display

Files:

```
recommended.html
recommended.js
books.js
books1.js
books2.js
books3.js
product-details.json
```

---

### 🔎 7. Search Functionality

* Search button logic
* Real-time filtering

File:

```
search-btn.js
```

---

### 🧠 8. Admin & Server Structure

* Basic server setup
* Setup script

Files:

```
server.js
setup.sh
```

---

## 🏗️ Project Structure

```
BOOKVISTA/
│
├── images/
├── videos/
├── Testimonials/
├── public/
│
├── index / front pages
├── Category pages (featured, horror, hrt, indian)
├── 48 Individual product pages
│
├── CSS files (category-specific + global)
├── JavaScript modules
│   ├── cart logic
│   ├── login/register
│   ├── recommendations
│   ├── search
│   ├── sidebar
│
├── product-details.json
├── server.js
├── setup.sh
└── README.md
```

---

## 🛠️ Tech Stack

Frontend:

* HTML5
* CSS3
* Bootstrap
* JavaScript (Vanilla)

Backend Structure (Basic):

* Node.js (server.js)
* JSON-based product data

Development Tool:

* Visual Studio Code

---

## ⚙️ Core Functional Workflows

### User Flow

1. Register/Login
2. Browse Categories
3. View Product Details
4. Add to Cart
5. Review Cart
6. Proceed to Checkout
7. Place Order
8. Receive Confirmation

### Admin Flow

1. Login
2. Access Dashboard
3. Manage Products
4. Monitor Orders

---

## 🧪 Testing Strategy

* Cross-browser compatibility testing
* Mobile responsiveness testing
* Functionality testing (cart, checkout, login)
* Broken link validation
* Usability testing for recommendation tab

---

## 📱 Responsive Design

BookVista is optimized for:

* Desktop
* Tablet
* Mobile devices

Bootstrap and responsive CSS techniques ensure consistent layout across devices.

---

## 🔮 Future Scope

* AI-powered recommendation engine
* Real-time order tracking
* Dedicated mobile application
* Advanced analytics dashboard
* Strategic publisher partnerships
* Community engagement features (reading challenges, reviews)
* SEO & digital marketing integration

---

## 📘 Academic Information

**Project Title:** Building a Personalized Book E-commerce Platform with Curated Recommendations & Checkout Features
**Program:** BCA (Bachelor of Computer Applications)
**Institute:** Amity Institute of Information & Technology
**Faculty Guide:** Dr. Neha P Tigga

---