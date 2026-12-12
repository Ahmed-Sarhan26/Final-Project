# E-Commerce Store — Final Project

A front-end e-commerce web application built with **React, Vite, Redux Toolkit, and Tailwind CSS**.

## Features

- **Home** — hero banner, promo banners, features section, and product highlights
- **Shop** — browse all products or filter by category, with a sidebar
- **Product Details** — view a single product and add it to the cart
- **Cart** — manage cart items, with state persisted in local storage
- **Login / Sign Up** — authentication screens

## Project Structure

```text
src/
  Pages/        Home, Shop, ProductDetails, Cart, Login, SignUp
  Components/   Navbar, Footer, Layout, Cards, Shop, promo sections
  RTX/          Redux Toolkit store, product and cart slices, local storage
  assets/       Product and banner images
```

Routing is handled with React Router, and global state (products and cart) with Redux Toolkit slices.

## How to Run

```bash
npm install
npm run dev
```

Then open the local URL Vite prints in your browser.

## Tech Stack

React 19 · Vite · Redux Toolkit · React Router · Tailwind CSS · Axios · Font Awesome
