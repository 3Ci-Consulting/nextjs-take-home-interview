// TODO: Implement the home page
// Requirements:
// - Display a list of all orders using OrderList component
// - Include an OrderForm component to create new orders
// - Handle loading and error states
// - Use the useOrders hook for data fetching
// - Show success message when order is created

export default function HomePage() {
  // TODO: Implement home page
  // 1. Use useOrders hook to fetch orders
  // 2. Handle form submission for creating new orders
  // 3. Display OrderList and OrderForm components
  // 4. Add proper loading and error states

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Order Management</h2>
        <p className="mt-2 text-gray-600">
          Create and manage your orders
        </p>
      </div>

      {/* TODO: Add OrderForm component */}
      <div className="card p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Create New Order</h3>
        {/* OrderForm component goes here */}
      </div>

      {/* TODO: Add OrderList component */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">All Orders</h3>
        {/* OrderList component goes here */}
      </div>
    </div>
  )
}