// src/components/layout/Footer.tsx
import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'


const SHOP_LINKS = [
  { name: 'Power Tools',       slug: 'power-tools' },
  { name: 'Hand Tools & Sets', slug: 'hand-tools-tool-sets' },
  { name: 'Solar & Lighting',  slug: 'solar-lighting' },
  { name: 'Security & CCTV',   slug: 'security-surveillance' },
  { name: 'Home & Outdoor',    slug: 'home-outdoor-equipment' },
]

const HELP_LINKS = [
  { name: 'Delivery info',  href: '/delivery' },
  { name: 'Returns',        href: '/returns' },
  { name: 'Warranty',       href: '/warranty' },
  { name: 'Contact us',     href: '/contact' },
  { name: 'FAQ',            href: '/faq' },
]

export function Footer() {
  return (
    <footer className="mt-12">

      {/* Main footer body */}
      <div className="bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-white font-bold text-lg mb-2">
              Grafine <span className="text-brand-muted">Stores</span>
            </p>
            <p className="text-gray-500 text-xs leading-relaxed mb-5 max-w-[200px]">
              Kenya's specialist for power tools, solar equipment,
              security systems and home gym gear.
            </p>
            <div className="flex gap-2">
              {/* Replace these with your actual social links */}
              {[
                { label: 'FB', href: 'https://facebook.com' },
                { label: 'IG', href: 'https://instagram.com' },
                { label: 'YT', href: 'https://youtube.com' },
              ].map(({ label, href }) => (
                <Link key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="w-7 h-7 rounded bg-brand-deeper text-gray-400
                             hover:bg-brand-primary hover:text-white
                             flex items-center justify-center text-xs font-bold
                             transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Shop
            </p>
            <ul className="space-y-2">
              {SHOP_LINKS.map(l => (
                <li key={l.slug}>
                  <Link href={`/${l.slug}`}
                    className="text-gray-500 text-xs hover:text-brand-muted transition-colors">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Help
            </p>
            <ul className="space-y-2">
              {HELP_LINKS.map(l => (
                <li key={l.href}>
                  <Link href={l.href}
                    className="text-gray-500 text-xs hover:text-brand-muted transition-colors">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Contact
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Phone size={12} className="text-brand-primary mt-0.5 shrink-0" />
                <span className="text-gray-500 text-xs leading-relaxed">
                  0700 000 000<br />Mon–Sat, 8am–6pm
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Mail size={12} className="text-brand-primary mt-0.5 shrink-0" />
                <span className="text-gray-500 text-xs">
                  info@grafinestores.co.ke
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={12} className="text-brand-primary mt-0.5 shrink-0" />
                <span className="text-gray-500 text-xs">
                  Tom Mboya St, Nairobi CBD
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-brand-deeper">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row
                        justify-between items-center gap-2">
          <p className="text-gray-600 text-xs">
            © 2025 Grafine Stores. All rights reserved.
          </p>
          {/* Payment methods 
          <div className="flex gap-2">
            {['M-PESA', 'VISA', 'MASTERCARD', 'CASH'].map(p => (
              <span key={p}
                className="bg-brand-dark text-gray-500 text-xs font-semibold
                           px-2 py-1 rounded tracking-wide">
                {p}
              </span>
            ))}
          </div>*/}
        </div>
      </div>

    </footer>
  )
}