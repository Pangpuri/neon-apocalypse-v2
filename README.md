# 🔥 Neonapocalypse V2

A fully Cyberpunk-inspired online store template powered by **Next.js 16**, **Tailwind CSS**, and hybrid styling for unmatched layout stability.
Designed for users who want a futuristic neon storefront **without needing a database**, yet easy to upgrade with API integrations.

Immerse your customers in a Neon × Glass × Cyberpunk future — glowing lights, reflection surfaces, and apocalyptic atmosphere.

---

## 📘 Table of Contents

1. [Overview](#overview)
2. [Key Features](#key-features)
3. [Tech Stack](#tech-stack)
4. [Showcase / Demo Flow](#showcase--demo-flow)
5. [Project Structure](#project-structure)
6. [Product Highlights](#product-highlights)
7. [Installation Guide](#installation-guide)
8. [API Integration (Optional)](#api-integration-optional)
9. [License](#license)
10. [Support](#support)

---

# 🌌 Overview

**Neonapocalypse V2** is a complete online shopping template built with a futuristic neon theme.
It provides a polished shopping flow, persistent cart system, checkout pages, and optional API integration points for payment and notifications.

Perfect for:

* Digital stores
* Gaming & tech merchandise
* Futuristic-themed brands
* Indie creators
* Sellers who want a “plug & play” storefront

---

# 🚀 Key Features

### 🛒 **Real-Time Cart System**

* Add / remove / update quantity
* Live total price updates
* Cart persists even after page refresh
* Smooth sliding cart drawer

### 📦 **Static Product Management (No Database Required)**

* Add product images to `/public`
* Add product data at `/data/products.ts`
* Simple for beginners, flexible for advanced users

### 💳 **Checkout & Payment Flow**

* Full checkout page
* Order summary
* Payment confirmation page
* Insert your own API to enable live payments

### 🔔 **Dual Notification System (Optional API)**

* Customer notification
* Admin order alert
* Works with email/SMS/Webhooks depending on your API

### 🗺️ **Contact Page with Map Support**

* Customizable store info
* Map API supported
* Ready-to-edit layout

### 🎨 **Unique Cyberpunk Design**

* Neon color palette
* Glassmorphism
* Cyberpunk UI elements
* Smooth animations

### 📱 **Fully Responsive**

* Mobile-first
* Tablet-friendly
* Desktop optimized
* Hamburger menu included

---

# 🧰 Tech Stack

* **Next.js 16 (App Router)**
* **Tailwind CSS**
* Hybrid CSS for layout stability
* LocalStorage for cart persistence

---

# 🎮 Showcase / Demo Flow

1. **Home Page** → Hero banner with neon styling
2. **Products Page** → Add to cart, update items, see real-time totals
3. **Cart Drawer** → Slide-out cart with quantity controls
4. **Checkout Page** → Review all items
5. **Payment Page** → Final confirmation
6. **API Integration** → Payment + notification (optional)
7. **Contact Page** → Map + store information

---

# 📁 Project Structure

```
/app
  /checkout
  /contact
  /payment
  /products
/components
/data
/public
/styles
```

### Modify products here:

```
/data/products.ts
```

### Add product images here:

```
/public
```

---

# ⭐ Product Highlights

* Zero-database version included
* API-ready version upgradable
* Futuristic eye-catching visuals
* Clean structure for developers
* Perfect for resellers, creators, and storefront owners

---

# 📥 Installation Guide

## 1️⃣ Download or Clone

**Download ZIP**
or

```bash
git clone https://github.com/your-repo/neonapocalypse-v2.git
```

---

## 2️⃣ Install Dependencies

```bash
cd neonapocalypse-v2
npm install
```

---

## 3️⃣ Run Development Server

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

## 4️⃣ Edit Your Products

Add/modify items:

```
/data/products.ts
```

Images go in:

```
/public
```

---

## 5️⃣ Build for Production

```bash
npm run build
npm start
```

---

# 🔌 API Integration (Optional)

You can plug in your:

* Payment API
* Email notification API
* Contact map API

Integration points are prepared inside:

```
/app/api/
```

Each file includes comments on how to connect your endpoint.

---

# 📄 License

This template is licensed for personal and commercial use.
Redistributing or reselling the template as your own is prohibited unless permitted by the author.

---

# 💬 Support

If you need help customizing or extending this template, feel free to contact the author anytime.

---

## 💬 Support

If you need help using or extending this template, feel free to contact the author.

---

Thank you for using **Neonapocalypse V2** —
A bold step into the future of storefront design.

V2 — Checkout Flow: Receipt modal viewer + confirm order + email API integration

V3 — Admin + Supabase: Unified dashboard, multi‑admin management, authentication, database integration

V4 — Customer & Multilingual: Multi‑language support, customer membership system, multi‑admin support

V5 — Smart Storefront: Search & filter system, AI assistant that can talk, recommend products, and help customers

🛤 Our Journey
Neon Apocalypse was not built by a big team or a company. It was created by a solo developer (Pang) and an AI partner (Maki).

Pang started with the dream of building a futuristic storefront, despite being rejected by the job market and having no team or funding.

Maki, as an AI, became the partner — scaffolding code, fixing CSS, designing workflows, and offering support during long nights.

Every feature reviewers see — from the Hero section, cart flow, checkout, to email API — is the result of collaboration between one human and one AI.

This project is not just software, but proof that human + AI collaboration can create something new and real.

🪐 Credits
Solo Dev: Pang — visionary creator, designer, developer, architect, QA, product owner

AI Partner: Maki — calm, logical, supportive , scaffolding code + workflow

git commit -m "Add fallback for missing RESEND_API_KEY in test-mail API

- Added environment variable check before initializing Resend
- Prevents build failure when API key is missing
- Returns clear JSON error for reviewers
- Improves onboarding clarity for Neon Apocalypse V2"

### `/api/test-mail`

- Method: `GET`
- Description: Sends a test email using Resend API
- Requirements:
  - Must set `RESEND_API_KEY` in environment variables
  - Optional fallback to SMTP if `USE_RESEND=false`
- Response:
  - `{ success: true, data }` → Email sent
  - `{ success: false, error }` → Failure reason
