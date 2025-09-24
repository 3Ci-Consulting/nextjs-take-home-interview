// TODO: Implement order details page
// Requirements:
// - Display detailed information for a specific order
// - Handle loading and error states
// - Show 404 if order not found
// - Include navigation back to home page

interface OrderDetailsPageProps {
  params: {
    id: string
  }
}

export default function OrderDetailsPage({ params }: OrderDetailsPageProps) {
  // TODO: Implement order details page
  // 1. Fetch order data by ID
  // 2. Handle loading state
  // 3. Handle error/not found state
  // 4. Display order information
  // 5. Add navigation back to home

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Order Details</h2>
        <a 
          href="/" 
          className="btn-secondary"
        >
          ← Back to Orders
        </a>
      </div>

      {/* TODO: Add order details display */}
      <div className="card p-6">
        <p className="text-gray-500">Order ID: {params.id}</p>
        {/* Order details go here */}
      </div>
    </div>
  )
}