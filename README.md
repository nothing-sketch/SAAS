# BizFlow — Small Business Automation SaaS

BizFlow is a multi-tenant business management and automation platform designed for small and emerging online businesses in Bangladesh.

It helps business owners manage orders, customers, inventory, finances, and business operations from one platform.

## Project Goals

- Simplify daily business operations.
- Manage orders from Facebook, Instagram, and websites.
- Track sales, revenue, expenses, and profit.
- Manage inventory and customers.
- Automate repetitive business tasks using rule-based workflows.
- Support courier and delivery management.
- Provide useful business reports and insights.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- JavaScript

### Database
- PostgreSQL
- Prisma ORM

### Authentication & Security
- JWT Authentication
- bcrypt Password Hashing
- Environment Variables

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## Architecture

BizFlow follows a Modular Monolith architecture.

The application is designed as a multi-tenant SaaS platform, where multiple businesses can use the same system while keeping their data isolated.

## Main Modules

1. **Sales & Orders**
   - Create orders
   - View all orders
   - Track order status
   - Manage order items and pricing

2. **Inventory Management**
   - Product management
   - Stock tracking
   - Low-stock alerts

3. **Finance Management**
   - Revenue tracking
   - Expense management
   - Profit calculation

4. **Customer Management**
   - Customer information
   - Order history
   - Repeat customer identification

5. **Marketing Management**
   - Marketing campaign planning
   - Social media workflow management
   - Promotional activities

6. **Courier & Logistics**
   - Courier booking management
   - Shipment tracking
   - Delivery status monitoring
   - Courier failure notifications

7. **Business Intelligence & Reports**
   - Sales reports
   - Business performance summaries
   - Revenue and profit reports

## Current Development Progress

### Completed
- [x] Project structure setup
- [x] Node.js and Express backend setup
- [x] React and Vite frontend setup
- [x] PostgreSQL database connection
- [x] Prisma ORM configuration
- [x] Initial database schema
- [x] User registration API
- [x] User login API
- [x] JWT authentication middleware
- [x] User profile authentication route
- [x] Business creation API
- [x] Business information management
- [x] Business owner membership creation
- [x] Create Order API
- [x] Get All Orders API
- [x] Basic API testing with Postman

### Planned
- [ ] Update Order Status API
- [ ] Order details API
- [ ] Frontend order management
- [ ] Product and inventory management
- [ ] Finance module
- [ ] Customer management
- [ ] Courier integration
- [ ] Background job processing
- [ ] Rule-based automation engine
- [ ] Reports and analytics
- [ ] Multi-business selection and management
- [ ] SaaS subscription and payment system

## Project Structure

```text
SAAS/
│
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── business/
│   │   │   ├── sales/
│   │   │   ├── inventory/
│   │   │   ├── finance/
│   │   │   ├── customers/
│   │   │   ├── marketing/
│   │   │   ├── courier/
│   │   │   └── reports/
│   │   └── app.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   └── Business.jsx
│   │
│   └── package.json
│
└── README.md
```

## Installation & Setup

### Requirements
- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd SAAS
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/small_business_saas?schema=public"
PORT=5000
JWT_SECRET="YOUR_SECRET_KEY"
JWT_EXPIRES_IN="1d"
```

Generate Prisma Client:

```bash
npx prisma generate
```

Apply database migrations:

```bash
npx prisma migrate dev
```

Start the backend:

```bash
node server.js
```

Backend runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get authenticated user |
| POST | `/api/business` | Create business |
| GET | `/api/business/my-business` | Get latest business |
| POST | `/api/sales` | Create order |
| GET | `/api/sales` | Get all orders |

Protected endpoints require a JWT Bearer Token.

## Development Approach

The project is being developed incrementally:

1. Build a feature.
2. Test the feature.
3. Fix bugs.
4. Commit changes to Git.
5. Push stable changes to GitHub.
6. Move to the next feature.

## Project Vision

The long-term goal is to build an affordable and practical business automation platform for small businesses in Bangladesh, helping owners manage their operations more efficiently from a single dashboard.

---

**Project Name:** BizFlow  
**Project Type:** Small Business Automation SaaS  
**Target Market:** Bangladesh  
**Architecture:** Modular Monolith  
**Development Status:** In Progress
