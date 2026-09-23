'use client'

import { ShoppingCart, Check } from 'lucide-react'
import { useCart } from '@/store/cartStore'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'

interface Props {
  product: {
    id: string
    title: string
    price: number
    brand: string
    image?: string
  }
  size?: 'sm' | 'default' | 'lg'
  className?: string
  disabled?: boolean
}

export function AddToCartButton({ product, size = 'default', className, disabled = false }: Props) {
  const addItem = useCart((s) => s.addItem)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 1500)
    return () => clearTimeout(timer)
  }, [added])

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
  }

  return (
    <>
      <Button onClick={handleAdd} size={size} className={className} disabled={disabled}>
        {disabled ? (
          'Немає в наявності'
        ) : added ? (
          <>
            <Check className="w-4 h-4 mr-2" />
            Додано
          </>
        ) : (
          <>
            <ShoppingCart className="w-4 h-4 mr-2" />В кошик
          </>
        )}
      </Button>
      <span className="sr-only" aria-live="polite">
        {added ? `${product.title} додано в кошик` : ''}
      </span>
    </>
  )
}
