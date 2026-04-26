'use client'
// src/app/[category]/[slug]/AddToCart.tsx
// This file re-exports the AddToCartButton from the components directory.
// This allows us to import AddToCartButton directly from the product page without needing to know its internal path.
export { AddToCartButton } from '@/components/cart/AddToCartButton'