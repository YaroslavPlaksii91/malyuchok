'use client'

import { ShoppingCart, Check } from 'lucide-react'
import { useCart } from '@/store/cartStore'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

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
}

export function AddToCartButton({ product, size = 'default', className }: Props) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <Button onClick={handleAdd} size={size} className={className}>
      {added ? (
        <>
          <Check className="w-4 h-4 mr-2" />
          Додано
        </>
      ) : (
        <>
          <ShoppingCart className="w-4 h-4 mr-2" />
          В кошик
        </>
      )}
    </Button>
  )
}
