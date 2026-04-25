"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: "#about", label: "About Us" },
    { href: "#services", label: "Services" },
    { href: "#products", label: "Products" },
    { href: "#customers", label: "Customers" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <header className="sticky top-0 z-50">
      {/* Top contact bar */}
      <div className="bg-[#1a1512] border-b border-[#2a2520]">
        <div className="container mx-auto px-4">
          <div className="hidden md:flex items-center justify-end gap-8 py-2 text-sm">
            <a href="tel:0912378378" className="flex items-center gap-2 text-gray-300 hover:text-[#ea580c] transition-colors">
              <Phone className="h-4 w-4" />
              0912.378.378
            </a>
            <a href="mailto:vtk.forklift@gmail.com" className="flex items-center gap-2 text-gray-300 hover:text-[#ea580c] transition-colors">
              <Mail className="h-4 w-4" />
              vtk.forklift@gmail.com
            </a>
          </div>
        </div>
      </div>
      
      {/* Main nav */}
      <div className="bg-[#1f1a17]/95 backdrop-blur supports-[backdrop-filter]:bg-[#1f1a17]/90">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex items-center">
                <div className="bg-[#ea580c] text-white font-bold text-lg px-2 py-1.5 rounded">
                  VTK
                </div>
              </div>
              <div>
                <span className="font-semibold text-white text-lg">VTK Optimal Solutions</span>
                <span className="block text-xs text-gray-400">Lithium Battery & Forklift</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-300 hover:text-white font-medium transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
              <Button className="bg-[#ea580c] hover:bg-[#c2410c] text-white ml-2">
                Get Quote
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-white hover:bg-white/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden py-4 border-t border-[#2a2520]">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block py-3 text-gray-300 hover:text-white font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Phone className="h-4 w-4" />
                  0912.378.378
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Mail className="h-4 w-4" />
                  vtk.forklift@gmail.com
                </div>
                <Button className="w-full bg-[#ea580c] hover:bg-[#c2410c] text-white">
                  Get Quote
                </Button>
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
