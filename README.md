 Features
 Product list (from backend API)  
 Add to cart, remove from cart  
 Update quantity (+/–)  
  View cart total and items instantly  
 Mock checkout form (name/email)  
 Generates fake receipt with total and timestamp  
 Built with clean UI using **React (Vite)** and **Express.js**  
 Responsive layout and instant UI updates  

---

##  Tech Stack
**Frontend:** React (Vite) + Axios  
**Backend:** Node.js + Express  
**Database:** In-memory (MongoDB optional)  
**API Communication:** REST APIs  

---

##  Project Structure

Assignment Vibe Commerce/
├── backend/ → Express server (APIs)
│ ├── app.js
│ ├── package.json
│ └── ...
├── frontend/ → React (Vite) app
│ ├── src/
│ ├── package.json
│ └── ...
└── README.md

API Endpoints
| Method | Route | Description |
|---------|-------|-------------|
| `GET` | `/api/products` | Returns 5-10 mock items |
| `POST` | `/api/cart` | Add `{ productId, qty }` |
`GET` | `/api/cart` | Get current cart + total |
| `PUT` | `/api/cart/:id` | Update cart item quantity |
| `DELETE` | `/api/cart/:id` | Remove item from cart |
| `POST`  `/api/checkout` | Checkout + return fake receipt |

---

##  Installation & Run (Local)
1. **Clone this repo**
   ```bash
   git clone git remote add origin https://github.com/Sanjay5464545/Vibe-Commerce-Assignment-.git
   cd vibe-mock-cart

## backend 

cd backend
npm install
npm start
# API runs at http://localhost:5000

## frontend 

cd ../frontend
npm install
npm run dev
# Frontend runs at http://localhost:5173


