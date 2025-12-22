# 🛍️ ShopAdvanced

A full-stack E-commerce application built with **FastAPI** (Python) and **React** (Vite).

## 🚀 Key Features
* **Authentication:** Google OAuth2 & JWT Login.
* **Database:** MongoDB Atlas (Beanie ODM).
* **Payments:** Secure checkout via Razorpay.
* **Media:** Image uploads using Cloudinary.
* **Cart:** Real-time shopping cart & order management.

## 🛠️ Quick Start

**Backend:**
1.  `cd backend`
2.  `pip install -r requirements.txt`
3.  Add `.env` (MongoDB, Cloudinary, Google keys).
4.  `python -m uvicorn app.main:app --reload`

**Frontend:**
1.  `cd frontend`
2.  `npm install`
3.  Add `.env` (`VITE_RAZORPAY_KEY_ID`).
4.  `npm run dev`
