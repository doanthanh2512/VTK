"use client"

import { useState } from "react"
import Image from "next/image"
import { Battery, Zap, Ruler, Weight, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

interface Product {
  id: string
  name: string
  category: string
  image: string
  description: string
  specs: {
    voltage: string
    capacity: string
    dimensions: string
    weight: string
    cycleLife: string
    application: string
  }
}

const products: Product[] = [
  {
    id: "1",
    name: "Pin 80V - 404Ah",
    category: "Lithium Battery",
    image: "/images/batteries/1.png",
    description: "High-capacity lithium battery for Hangcha, Heli, Toyota 80V forklifts",
    specs: {
      voltage: "80V",
      capacity: "404Ah",
      dimensions: "820 x 630 x 580mm",
      weight: "520 kg",
      cycleLife: "3000+ cycles",
      application: "Hangcha, Heli, Toyota 80V forklifts"
    }
  },
  {
    id: "2",
    name: "Pin 51.2V - 304Ah",
    category: "Lithium Battery",
    image: "/images/batteries/2.png",
    description: "Versatile battery for balance forklift 1.5-2.5 tons",
    specs: {
      voltage: "51.2V",
      capacity: "304Ah",
      dimensions: "680 x 520 x 480mm",
      weight: "380 kg",
      cycleLife: "3000+ cycles",
      application: "Balance Forklift 1.5-2.5 tons"
    }
  },
  {
    id: "3",
    name: "Pin 51.2V - 346Ah",
    category: "Lithium Battery",
    image: "/images/batteries/3.png",
    description: "Enhanced capacity for Japan Reachtruck 1.5-2.5 tons",
    specs: {
      voltage: "51.2V",
      capacity: "346Ah",
      dimensions: "720 x 540 x 500mm",
      weight: "420 kg",
      cycleLife: "3000+ cycles",
      application: "Japan Reachtruck 1.5-2.5 tons"
    }
  },
  {
    id: "4",
    name: "Pin 51.2V - 460Ah",
    category: "Lithium Battery",
    image: "/images/batteries/4.png",
    description: "High-capacity battery for Linde/PT Reachtruck 1.6-2.0 tons",
    specs: {
      voltage: "51.2V",
      capacity: "460Ah",
      dimensions: "780 x 580 x 520mm",
      weight: "480 kg",
      cycleLife: "3000+ cycles",
      application: "Linde/PT Reachtruck 1.6-2.0 tons"
    }
  },
  {
    id: "5",
    name: "TNEP6 - 400",
    category: "Deep Cycle Battery",
    image: "/images/batteries/5.png",
    description: "6V 400Ah deep cycle premium battery for long mileage applications",
    specs: {
      voltage: "6V",
      capacity: "400Ah (C20 to 1.80Vpc@25°C)",
      dimensions: "260 x 180 x 295mm",
      weight: "38 kg",
      cycleLife: "1200+ cycles",
      application: "Golf carts, floor scrubbers, electric vehicles"
    }
  },
  {
    id: "6",
    name: "TNEP6 - 240",
    category: "Deep Cycle Battery",
    image: "/images/batteries/6.png",
    description: "6V 240Ah deep cycle battery for medium-duty applications",
    specs: {
      voltage: "6V",
      capacity: "240Ah (C20 to 1.80Vpc@25°C)",
      dimensions: "260 x 180 x 250mm",
      weight: "28 kg",
      cycleLife: "1200+ cycles",
      application: "Floor machines, scissor lifts, aerial platforms"
    }
  },
  {
    id: "7",
    name: "TNE8 - 180",
    category: "Deep Cycle Battery",
    image: "/images/batteries/7.png",
    description: "8V 180Ah deep cycle battery for general applications",
    specs: {
      voltage: "8V",
      capacity: "180Ah (C20 to 1.80Vpc@25°C)",
      dimensions: "260 x 180 x 275mm",
      weight: "32 kg",
      cycleLife: "1200+ cycles",
      application: "Electric vehicles, utility vehicles, golf carts"
    }
  },
  {
    id: "8",
    name: "TNE12 - 65",
    category: "Deep Cycle Battery",
    image: "/images/batteries/8.png",
    description: "12V 65Ah compact deep cycle battery for light applications",
    specs: {
      voltage: "12V",
      capacity: "65Ah (C20 to 1.80Vpc@25°C)",
      dimensions: "350 x 167 x 178mm",
      weight: "21 kg",
      cycleLife: "1000+ cycles",
      application: "UPS systems, solar storage, backup power"
    }
  },
  {
    id: "9",
    name: "TNE12 - 75",
    category: "Deep Cycle Battery",
    image: "/images/batteries/9.png",
    description: "12V 75Ah valve-regulated lead acid battery (AGM GEL)",
    specs: {
      voltage: "12V",
      capacity: "75Ah (C20 to 1.80Vpc@25°C)",
      dimensions: "350 x 167 x 178mm",
      weight: "23 kg",
      cycleLife: "1000+ cycles",
      application: "Solar systems, marine, RV applications"
    }
  },
  {
    id: "10",
    name: "TNE12 - 100",
    category: "Deep Cycle Battery",
    image: "/images/batteries/10.png",
    description: "12V 100Ah general deep cycle battery for versatile use",
    specs: {
      voltage: "12V",
      capacity: "100Ah (C20 to 1.80Vpc@25°C)",
      dimensions: "330 x 173 x 212mm",
      weight: "30 kg",
      cycleLife: "1200+ cycles",
      application: "Telecom, solar storage, backup systems"
    }
  },
  {
    id: "11",
    name: "TNE12 - 125",
    category: "Deep Cycle Battery",
    image: "/images/batteries/11.png",
    description: "12V 125Ah valve-regulated lead acid battery (AGM GEL)",
    specs: {
      voltage: "12V",
      capacity: "125Ah (C20 to 1.80Vpc@25°C)",
      dimensions: "407 x 173 x 210mm",
      weight: "37 kg",
      cycleLife: "1200+ cycles",
      application: "Industrial equipment, solar systems, marine"
    }
  },
  {
    id: "12",
    name: "TNE12 - 175",
    category: "Deep Cycle Battery",
    image: "/images/batteries/12.png",
    description: "12V 175Ah high-capacity deep cycle battery",
    specs: {
      voltage: "12V",
      capacity: "175Ah (C20 to 1.80Vpc@25°C)",
      dimensions: "485 x 170 x 240mm",
      weight: "52 kg",
      cycleLife: "1200+ cycles",
      application: "Large solar systems, industrial backup, telecom"
    }
  }
]

const categories = ["All", "Lithium Battery", "Deep Cycle Battery"]

export function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-[#fff8f3] to-[#fff0e6]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-bold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">Our Products</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6 text-balance">
            Tianneng <span className="text-primary">Batteries</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Click on any product to view detailed specifications, dimensions, and technical data
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-14">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-6 py-2 text-base font-semibold transition-all duration-300 ${
                selectedCategory === cat 
                  ? "shadow-lg shadow-primary/30" 
                  : "hover:bg-primary/10 hover:text-primary hover:border-primary"
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="text-left bg-card rounded-2xl p-6 border-2 border-transparent hover:border-primary shadow-md hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 group cursor-pointer transform hover:-translate-y-1"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/5 to-primary/15 rounded-xl flex items-center justify-center mb-5 group-hover:from-primary/10 group-hover:to-primary/25 transition-all duration-300 relative overflow-hidden p-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={280}
                  height={280}
                  className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-3">
                <span className="inline-block text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
                  {product.category}
                </span>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
                <div className="pt-3 flex items-center gap-2">
                  <span className="text-sm text-primary font-bold group-hover:underline">
                    View Details
                  </span>
                  <span className="text-primary group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Product Detail Modal */}
        <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold flex items-center gap-4">
                <div className="w-20 h-20 rounded-lg bg-secondary/50 p-2 flex-shrink-0">
                  {selectedProduct && (
                    <Image
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      width={80}
                      height={80}
                      className="object-contain w-full h-full"
                    />
                  )}
                </div>
                {selectedProduct?.name}
              </DialogTitle>
              <DialogDescription className="text-base">
                {selectedProduct?.description}
              </DialogDescription>
            </DialogHeader>
            
            {selectedProduct && (
              <div className="mt-6 space-y-6">
                <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  {selectedProduct.category}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
                    <Zap className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-muted-foreground">Voltage</div>
                      <div className="font-semibold text-foreground">{selectedProduct.specs.voltage}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
                    <Battery className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-muted-foreground">Capacity</div>
                      <div className="font-semibold text-foreground">{selectedProduct.specs.capacity}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
                    <Ruler className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-muted-foreground">Dimensions</div>
                      <div className="font-semibold text-foreground">{selectedProduct.specs.dimensions}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
                    <Weight className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-muted-foreground">Weight</div>
                      <div className="font-semibold text-foreground">{selectedProduct.specs.weight}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
                    <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-muted-foreground">Cycle Life</div>
                      <div className="font-semibold text-foreground">{selectedProduct.specs.cycleLife}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-primary/10 rounded-xl border border-primary/20">
                    <div>
                      <div className="text-sm text-muted-foreground">Application</div>
                      <div className="font-semibold text-foreground">{selectedProduct.specs.application}</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-border">
                  <Button className="flex-1">Request Quote</Button>
                  <Button variant="outline" className="flex-1">Download Specs</Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
