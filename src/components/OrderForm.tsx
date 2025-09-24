// TODO: Implement order creation form component
// Requirements:
// - Use React Hook Form for form handling
// - Use Zod schema for validation
// - Handle form submission
// - Show validation errors
// - Show loading state during submission
// - Reset form after successful submission

'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
// TODO: Import validation schema and types

interface OrderFormProps {
  onSubmit: (data: any) => Promise<void> // TODO: Use proper type
  isLoading?: boolean
}

export default function OrderForm({ onSubmit, isLoading }: OrderFormProps) {
  // TODO: Setup React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    // TODO: Add resolver with Zod schema
  })

  // TODO: Handle form submission
  const onFormSubmit = async (data: any) => {
    try {
      // TODO: Call onSubmit prop
      // TODO: Reset form on success
    } catch (error) {
      // TODO: Handle errors
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      {/* TODO: Product Name Field */}
      <div>
        <label htmlFor="productName" className="block text-sm font-medium text-gray-700">
          Product Name
        </label>
        <input
          type="text"
          id="productName"
          className="mt-1 input-field"
          placeholder="Enter product name"
          // TODO: Add register and validation
        />
        {/* TODO: Show validation error */}
      </div>

      {/* TODO: Quantity Field */}
      <div>
        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">
          Quantity
        </label>
        <input
          type="number"
          id="quantity"
          min="1"
          className="mt-1 input-field"
          placeholder="Enter quantity"
          // TODO: Add register and validation
        />
        {/* TODO: Show validation error */}
      </div>

      {/* TODO: Unit Price Field */}
      <div>
        <label htmlFor="unitPrice" className="block text-sm font-medium text-gray-700">
          Unit Price ($)
        </label>
        <input
          type="number"
          id="unitPrice"
          min="0"
          step="0.01"
          className="mt-1 input-field"
          placeholder="Enter unit price"
          // TODO: Add register and validation
        />
        {/* TODO: Show validation error */}
      </div>

      {/* TODO: Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full disabled:opacity-50"
      >
        {isLoading ? 'Creating Order...' : 'Create Order'}
      </button>
    </form>
  )
}