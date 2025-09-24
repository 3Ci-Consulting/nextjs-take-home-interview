// TODO: Implement in-memory storage for orders
// Requirements:
// - Store orders in memory (array)
// - Provide functions to get all orders, get by ID, and add order
// - Generate unique IDs for new orders
// - Data persists only during application runtime

import { Order } from '@/types/order'

// TODO: Create in-memory storage
let orders: Order[] = []
let nextId = 1

// TODO: Implement getAllOrders function
export function getAllOrders(): Order[] {
  // TODO: Return all orders
  return []
}

// TODO: Implement getOrderById function
export function getOrderById(id: number): Order | undefined {
  // TODO: Find and return order by ID
  return undefined
}

// TODO: Implement addOrder function
export function addOrder(orderData: Omit<Order, 'id' | 'totalPrice'>): Order {
  // TODO: Create new order with ID and calculated totalPrice
  // TODO: Add to storage
  // TODO: Return created order

  const newOrder: Order = {
    id: nextId++,
    ...orderData,
    totalPrice: 0 // TODO: Calculate totalPrice
  }

  return newOrder
}

// TODO: Optional - Add functions for update/delete if implementing bonus features