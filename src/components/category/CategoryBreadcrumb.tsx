// src/components/category/CategoryBreadcrumb.tsx
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface Props {
  categoryName: string
}

export function CategoryBreadcrumb({ categoryName }: Props) {
  return (
    <nav className="flex items-center gap-1 text-xs text-gray-500 mb-4">
      <Link href="/" className="hover:text-brand-primary transition-colors">
        Home
      </Link>
      <ChevronRight size={12} className="text-gray-300" />
      <span className="text-gray-900 font-medium">{categoryName}</span>
    </nav>
  )
}