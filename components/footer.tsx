import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  const quickLinks = [
    { href: "#about", label: "About Us" },
    { href: "#products", label: "Products" },
    { href: "#services", label: "Services" },
    { href: "#customers", label: "Customers" },
    { href: "#contact", label: "Contact" },
  ]

  const products = [
    "Lithium Batteries",
    "Electric Forklifts",
    "Pallet Trucks",
    "Reach Trucks",
    "Spare Parts",
  ]

  return (
    <footer className="bg-[#1f1a17] text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-r from-[#d35400] to-[#e86a30] text-white font-bold text-2xl px-4 py-2 rounded-xl shadow-lg">
                VTK
              </div>
              <div>
                <span className="font-bold text-xl">Optimal Solutions</span>
                <p className="text-gray-400 text-sm">Lithium Battery & Forklift</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              VTK Optimal Solutions Co., Ltd provides cost-efficient lithium battery and 
              forklift solutions for factories, warehouses, and manufacturing operations.
            </p>
            <p className="text-gray-500 text-sm">
              Tax ID: 0318785751
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#e86a30]">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#e86a30] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#e86a30]">Products</h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product}>
                  <span className="text-gray-400 text-sm">{product}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#e86a30]">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <div className="w-10 h-10 rounded-lg bg-[#e86a30]/20 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-[#e86a30]" />
                </div>
                <span>0912.378.378 | 0792.910.109</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <div className="w-10 h-10 rounded-lg bg-[#e86a30]/20 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-[#e86a30]" />
                </div>
                <span>vtk.forklift@gmail.com</span>
              </div>
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <div className="w-10 h-10 rounded-lg bg-[#e86a30]/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-[#e86a30]" />
                </div>
                <span className="pt-2">48 Thạnh Xuân 48, Phường Thới An, TP.HCM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} VTK Optimal Solutions Co., Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#e86a30] animate-pulse" />
            <p className="text-[#e86a30] text-sm font-medium">
              Authorized Tianneng Distributor in Vietnam
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
