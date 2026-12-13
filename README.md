# Stockroom – E-Commerce Management System

A full-stack e-commerce management system built with Laravel REST API and React. The application provides a centralized dashboard for managing products, categories, customers, and orders.

## Features

- Dashboard with business statistics and revenue.
- Product and category management.
- Create, update, and delete products and categories.
- Product and category image uploads.
- Customer management and order history.
- Order details, quantities, prices, and totals.
- Search and filtering.
- API validation and error handling.
- Loading states and dynamic data updates.

## Technologies

### Backend

- PHP
- Laravel 12
- MySQL
- Eloquent ORM
- RESTful API
- Laravel API Resources
- Laravel Storage

### Frontend

- React
- JavaScript
- Axios
- React Router
- React Context API
- Vite
- CSS

## Installation

### Backend Setup

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Create a MySQL database named `stockroom_db` and configure the `.env` file:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=stockroom_db
DB_USERNAME=root
DB_PASSWORD=
APP_URL=http://127.0.0.1:8000
```

Run the migrations and start the backend:

```bash
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

### Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

## Application URLs

- Frontend: http://localhost:5173
- Backend: http://127.0.0.1:8000
- API: http://127.0.0.1:8000/api

## API Endpoints

| Resource | Endpoint |
|---|---|
| Dashboard | `/api/dashboard` |
| Users | `/api/users` |
| Categories | `/api/categories` |
| Products | `/api/products` |
| Orders | `/api/orders` |
| Order Items | `/api/order-items` |

Resource endpoints support standard RESTful CRUD operations.

## Database Relationships

- User → Orders: One-to-Many
- Category → Products: One-to-Many
- Order → Order Items: One-to-Many
- Product → Order Items: One-to-Many
- Orders ↔ Products: Many-to-Many

## React Integration

The frontend communicates with the Laravel REST API using Axios. React Context API manages shared application state, React Router handles navigation, and FormData supports image uploads.

## Testing

Backend:

```bash
php artisan test
```

Frontend production build:

```bash
npm run build
```

## Developer

**Hadeel Abd Al-majeed**

[GitHub Profile](https://github.com/HadeelAbdAl-majeed)

## Acknowledgments

Based on the original [Ecommerce API With React](https://github.com/asmaa-aljazzar/Ecommerce-API-With-React) project, with additional React and Laravel API integration improvements.