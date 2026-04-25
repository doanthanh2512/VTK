"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Battery, Zap, Wrench, Award, CheckCircle, Shield, Clock } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const stats = [
    { value: "20+", label: "Years Experience", icon: Clock },
    { value: "500+", label: "Customers", icon: CheckCircle },
    { value: "30+", label: "Technicians", icon: Shield },
  ]

  const services = [
    {
      icon: Battery,
      title: "Lithium Batteries",
      description: "High-capacity lithium batteries for forklifts with 3000+ cycle life",
      highlight: "80V - 460Ah",
    },
    {
      icon: Zap,
      title: "Deep Cycle Batteries",
      description: "TNE series valve-regulated lead acid batteries for industrial applications",
      highlight: "6V - 12V Series",
    },
  ]

  const features = [
    "Authorized Tianneng Distributor",
    "24/7 Technical Support",
    "500+ Spare Parts in Stock",
    "Free Consultation",
  ]

  return (
    <section className="relative min-h-[90vh] bg-gradient-to-br from-[#1a1512] via-[#251e19] to-[#1a1512] overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#ea580c]/15 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#ea580c]/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ea580c]/10 rounded-full blur-[150px]" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptMCAwdi02aC02djZoNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />

      <div className="container mx-auto px-4 py-16 md:py-20 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left content - 7 columns */}
          <div className="lg:col-span-7 space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#d97b3b]/20 to-transparent border border-[#d97b3b]/40 text-[#d97b3b] px-5 py-2.5 rounded-full text-sm font-semibold backdrop-blur-sm">
              <Award className="h-4 w-4" />
              <span>Authorized Tianneng Distributor in Vietnam</span>
              <span className="h-2 w-2 bg-[#d97b3b] rounded-full animate-pulse" />
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                <span className="bg-gradient-to-r from-[#d97b3b] via-[#e8944f] to-[#d97b3b] bg-clip-text text-transparent">
                  Premium Battery
                </span>
                <br />
                <span className="text-white">
                  Solutions for
                </span>
                <br />
                <span className="text-white relative">
                  Your Business
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                    <path d="M2 10C50 4 150 4 298 10" stroke="#d97b3b" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed">
              Vietnam&apos;s trusted partner for industrial battery solutions. 
              We provide <span className="text-white font-medium">high-quality Tianneng batteries</span> with 
              expert installation and maintenance services.
            </p>

            {/* Feature list */}
            <div className="grid grid-cols-2 gap-3">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-gray-300">
                  <CheckCircle className="h-5 w-5 text-[#d97b3b] flex-shrink-0" />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#products">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-[#d97b3b] to-[#e8944f] hover:from-[#c56a2a] hover:to-[#d97b3b] text-white gap-2 px-8 py-6 text-lg font-semibold shadow-lg shadow-[#d97b3b]/30 hover:shadow-xl hover:shadow-[#d97b3b]/40 transition-all duration-300"
                >
                  Explore Products
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </a>
              <a href="#contact">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-gray-600 bg-white/5 text-white hover:bg-white hover:text-[#1a1512] px-8 py-6 text-lg font-semibold backdrop-blur-sm transition-all duration-300"
                >
                  Get Free Quote
                </Button>
              </a>
            </div>

            {/* Stats row - horizontal */}
            <div className="flex flex-wrap gap-8 md:gap-12 pt-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-[#d97b3b]/20 to-[#d97b3b]/5 flex items-center justify-center border border-[#d97b3b]/30">
                    <stat.icon className="h-6 w-6 text-[#d97b3b]" />
                  </div>
                  <div>
                    <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                    <div className="text-gray-500 text-sm">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right content - 5 columns - Product showcase */}
          <div className="lg:col-span-5 relative">
            {/* Main product image */}
            <div className="relative">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#d97b3b]/30 to-transparent rounded-3xl blur-2xl scale-110" />
              
              {/* Product card */}
              <div className="relative bg-gradient-to-br from-[#2a2520] to-[#1f1a17] rounded-3xl p-8 border border-[#3a3530]/50 shadow-2xl">
                <div className="absolute top-4 right-4 bg-[#d97b3b] text-white text-xs font-bold px-3 py-1 rounded-full">
                  BEST SELLER
                </div>
                
                <div className="aspect-square relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#3a3530] to-[#2a2520] mb-6">
                  <Image
                    src="/images/batteries/1.png"
                    alt="Tianneng Lithium Battery"
                    fill
                    className="object-contain p-4"
                    priority
                  />
                </div>

                <h3 className="text-white text-xl font-bold mb-2">Pin 80V - 404Ah</h3>
                <p className="text-gray-400 text-sm mb-4">Industrial Lithium Battery Pack</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="bg-[#d97b3b]/20 text-[#d97b3b] text-xs font-medium px-2 py-1 rounded">3000+ Cycles</span>
                    <span className="bg-[#d97b3b]/20 text-[#d97b3b] text-xs font-medium px-2 py-1 rounded">BMS Included</span>
                  </div>
                </div>
              </div>

              {/* Floating service cards */}
              <div className="absolute -left-8 top-1/4 hidden lg:block">
                <div className="bg-[#2a2520]/90 backdrop-blur-sm rounded-xl p-4 border border-[#3a3530]/50 shadow-lg w-48 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                  <Battery className="h-8 w-8 text-[#d97b3b] mb-2" />
                  <div className="text-white text-sm font-semibold">Lithium Series</div>
                  <div className="text-gray-400 text-xs">80V - 460Ah Range</div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/4 hidden lg:block">
                <div className="bg-[#2a2520]/90 backdrop-blur-sm rounded-xl p-4 border border-[#3a3530]/50 shadow-lg w-48 transform rotate-6 hover:rotate-0 transition-transform duration-300">
                  <Zap className="h-8 w-8 text-[#d97b3b] mb-2" />
                  <div className="text-white text-sm font-semibold">Deep Cycle</div>
                  <div className="text-gray-400 text-xs">TNE 6V - 12V Series</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1a1512] to-transparent" />
    </section>
  )
}
