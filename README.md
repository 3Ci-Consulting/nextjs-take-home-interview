# 3Ci - React/Next.js Take Home Interview

Build a small Next.js application to manage orders with both frontend UI and API endpoints.

## Requirements

### Entity
* Order
  + productName (string, required)
  + quantity (number, ≥1)
  + unitPrice (number, ≥0)
  + totalPrice (derived: quantity * unitPrice)

### API Endpoints (Next.js API Routes)
* POST `/api/orders` - Create a new order
* GET `/api/orders` - Get all orders
* GET `/api/orders/[id]` - Get order by ID

### Frontend Pages
* `/` - Home page with order list and create form
* `/orders/[id]` - Order details page

### Data Storage
* Use in-memory storage (array) for simplicity
* Data persists only during application runtime

### Validation
* productName required
* quantity >= 1
* unitPrice >= 0
* Return appropriate errors for invalid input

### Testing
* Unit tests for components
* Unit tests for API routes
* Integration tests for the full create and view flow

## Guidelines
* Focus on clarity, correctness and testability
* Use TypeScript for type safety
* Use Tailwind CSS for styling
* Use React Hook Form for form handling
* Use SWR for data fetching
* Timebox: Aim for ~1-1.5 hours
* You are allowed to use AI

## Getting Started

1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000)
4. Follow TODO comments in each file
5. Run tests: `npm test`

## Project Structure

```
nextjs-take-home-interview/
├── src/
│   ├── app/
│   │   ├── api/orders/
│   │   │   ├── route.ts              # TODO: Implement GET/POST /api/orders
│   │   │   └── [id]/route.ts         # TODO: Implement GET /api/orders/[id]
│   │   ├── orders/
│   │   │   └── [id]/page.tsx         # TODO: Order details page
│   │   ├── layout.tsx                # ✅ Basic layout provided
│   │   ├── page.tsx                  # TODO: Home page with order list/form
│   │   └── globals.css               # ✅ Tailwind setup
│   ├── components/
│   │   ├── OrderForm.tsx             # TODO: Order creation form
│   │   ├── OrderList.tsx             # TODO: Display list of orders
│   │   └── OrderCard.tsx             # TODO: Individual order display
│   ├── lib/
│   │   ├── api.ts                    # TODO: API client functions
│   │   ├── storage.ts                # TODO: In-memory data storage
│   │   └── validation.ts             # TODO: Zod schemas for validation
│   ├── types/
│   │   └── order.ts                  # TODO: TypeScript interfaces
│   └── hooks/
│       └── useOrders.ts              # TODO: Custom hook for order data
├── __tests__/
│   ├── components/
│   │   ├── OrderForm.test.tsx        # TODO: Form component tests
│   │   └── OrderList.test.tsx        # TODO: List component tests
│   ├── api/
│   │   └── orders.test.ts            # TODO: API route tests
│   └── integration/
│       └── orders.test.tsx           # TODO: End-to-end tests
├── package.json                      # ✅ Dependencies configured
├── tailwind.config.js                # ✅ Tailwind setup
├── jest.config.js                    # ✅ Jest configuration
└── README.md                         # This file
```

## Implementation Checklist

### Backend (API Routes)
- [ ] Implement in-memory storage for orders
- [ ] Create POST /api/orders endpoint with validation
- [ ] Create GET /api/orders endpoint
- [ ] Create GET /api/orders/[id] endpoint
- [ ] Handle errors appropriately

### Frontend (Components & Pages)
- [ ] Create Order type definitions
- [ ] Build OrderForm component with validation
- [ ] Build OrderList component
- [ ] Build OrderCard component
- [ ] Implement home page with form and list
- [ ] Implement order details page
- [ ] Add proper error handling and loading states

### Testing
- [ ] Write component unit tests
- [ ] Write API route unit tests
- [ ] Write integration tests
- [ ] Achieve good test coverage

### Styling & UX
- [ ] Use Tailwind CSS for responsive design
- [ ] Add loading states
- [ ] Add error states
- [ ] Ensure good user experience

## Bonus Points
* Add order editing functionality
* Add order deletion
* Add sorting/filtering to order list
* Add form validation with real-time feedback
* Add animations/transitions
* Add responsive design considerations