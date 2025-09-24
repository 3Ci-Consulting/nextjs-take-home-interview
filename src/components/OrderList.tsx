// TODO: Implement order list component
// Requirements:
// - Display list of orders using OrderCard components
// - Handle empty state
// - Handle loading state
// - Handle error state
// - Make orders clickable to navigate to details

import OrderCard from './OrderCard'
import { Order } from '@/types/order'

interface OrderListProps {
  orders: Order[]
  isLoading?: boolean
  error?: Error | null
}

export default function OrderList({ orders, isLoading, error }: OrderListProps) {
  // TODO: Handle loading state
  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading orders...</p>
      </div>
    )
  }

  // TODO: Handle error state
  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">Error loading orders: {error.message}</p>
      </div>
    )
  }

  // TODO: Handle empty state
  if (orders.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No orders found. Create your first order above!</p>
      </div>
    )
  }

  // TODO: Render order list
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  )
}