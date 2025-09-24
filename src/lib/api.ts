// TODO: Implement API client functions
// Requirements:
// - Functions to call the API endpoints
// - Proper error handling
// - TypeScript types for requests/responses

import axios from 'axios'
import { Order, CreateOrderRequest } from '@/types/order'

const api = axios.create({
  baseURL: '/api',
})

// TODO: Implement fetchOrders function
export async function fetchOrders(): Promise<Order[]> {
  // TODO: Call GET /api/orders
  // TODO: Return orders array
  // TODO: Handle errors
  throw new Error('TODO: Implement fetchOrders')
}

// TODO: Implement fetchOrderById function
export async function fetchOrderById(id: number): Promise<Order> {
  // TODO: Call GET /api/orders/[id]
  // TODO: Return order
  // TODO: Handle errors (404, etc.)
  throw new Error('TODO: Implement fetchOrderById')
}

// TODO: Implement createOrder function
export async function createOrder(orderData: CreateOrderRequest): Promise<Order> {
  // TODO: Call POST /api/orders
  // TODO: Return created order
  // TODO: Handle validation errors
  throw new Error('TODO: Implement createOrder')
}