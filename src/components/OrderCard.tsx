// TODO: Implement individual order card component
// Requirements:
// - Display order information in a card format
// - Make card clickable to navigate to order details
// - Show product name, quantity, unit price, total price
// - Use proper formatting for prices
// - Add hover effects

import Link from 'next/link'
import { Order } from '@/types/order'

interface OrderCardProps {
  order: Order
}

export default function OrderCard({ order }: OrderCardProps) {
  // TODO: Format price display
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  return (
    <Link href={`/orders/${order.id}`}>
      <div className="card p-6 hover:shadow-lg transition-shadow duration-200 cursor-pointer">
        {/* TODO: Display order information */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-gray-900">
            {/* TODO: Show product name */}
            Product Name
          </h3>

          <div className="text-sm text-gray-600 space-y-1">
            <p>Quantity: {/* TODO: Show quantity */}</p>
            <p>Unit Price: {/* TODO: Show formatted unit price */}</p>
          </div>

          <div className="pt-2 border-t">
            <p className="text-lg font-bold text-primary-600">
              Total: {/* TODO: Show formatted total price */}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}