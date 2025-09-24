// TODO: Implement Zod schemas for validation
// Requirements:
// - Schema for creating orders with proper validation rules
// - productName required (non-empty string)
// - quantity must be >= 1
// - unitPrice must be >= 0

import { z } from 'zod'

// TODO: Define CreateOrderSchema
export const CreateOrderSchema = z.object({
  // TODO: Add validation rules
  // productName: required string, min length 1
  // quantity: number, min 1
  // unitPrice: number, min 0
})

// TODO: Export type from schema
export type CreateOrderInput = z.infer<typeof CreateOrderSchema>

// TODO: Optional - Add other validation schemas as needed