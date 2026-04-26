'use client'
import { useState } from 'react'
import Image from 'next/image'

interface Props {
  images: { id: number; src: string; alt: string }[]
  productName: string
}

export function ProductGallery({ images, productName }: Props) {
  const [active, setActive] = useState(0)

  if (images.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 rounded-xl flex
                      items-center justify-center text-gray-300 text-6xl">
        🛒
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">

      {/* Main image */}
      <div className="relative aspect-square bg-gray-50 rounded-xl
                      overflow-hidden border border-gray-100">
        <Image
          src={images[active].src}
          alt={images[active].alt || productName}
          fill
          className="object-contain p-6"
          priority
        />
      </div>

      {/* Thumbnails — only show if more than 1 image */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActive(i)}
              className={`relative w-16 h-16 shrink-0 rounded-lg
                         overflow-hidden border-2 transition-colors ${
                active === i
                  ? 'border-[#E8440A]'
                  : 'border-gray-100 hover:border-gray-300'
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt || productName}
                fill
                className="object-contain p-1"
              />
            </button>
          ))}
        </div>
      )}

    </div>
  )
}
export default ProductGallery