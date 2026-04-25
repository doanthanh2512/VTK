import { Factory, Truck, Package, Pill, Leaf } from "lucide-react"

export function Customers() {
  const industries = [
    {
      icon: Truck,
      name: "Logistics & Supply Chain",
      description: "Distribution centers, warehouses, and shipping facilities",
    },
    {
      icon: Factory,
      name: "Construction & Industrial",
      description: "Building materials and heavy industrial operations",
    },
    {
      icon: Package,
      name: "Packaging & Paper",
      description: "Paper mills, packaging plants, and printing facilities",
    },
    {
      icon: Pill,
      name: "Pharmaceuticals",
      description: "Pharmaceutical warehouses and medical distribution",
    },
    {
      icon: Leaf,
      name: "Agriculture & Food",
      description: "Food processing plants and agricultural storage",
    },
  ]

  return (
    <section id="customers" className="py-24 bg-gradient-to-b from-[#fff8f3] to-[#fff0e6]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-bold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">Our Customers</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6 text-balance">
            Trusted by <span className="text-primary">500+</span> Businesses
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            VTK and our member companies have supplied forklifts and batteries to over 500 customers 
            across diverse industries for nearly 20 years in the Vietnam market
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="text-center p-8 rounded-2xl bg-white border-2 border-transparent hover:border-primary shadow-md hover:shadow-xl hover:shadow-primary/15 transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="inline-flex items-center justify-center w-18 h-18 rounded-2xl bg-primary text-white mb-5 p-4 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                <industry.icon className="h-10 w-10" />
              </div>
              <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{industry.name}</h3>
              <p className="text-sm text-muted-foreground">{industry.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Banner */}
        <div className="bg-gradient-to-r from-primary via-[#e86a30] to-primary rounded-3xl p-10 md:p-14 shadow-2xl shadow-primary/30">
          <div className="grid md:grid-cols-3 gap-10 text-center">
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-6xl md:text-7xl font-bold text-white mb-3">500+</div>
              <div className="text-white/90 text-lg font-medium">Satisfied Customers</div>
            </div>
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-6xl md:text-7xl font-bold text-white mb-3">20</div>
              <div className="text-white/90 text-lg font-medium">Years of Experience</div>
            </div>
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-6xl md:text-7xl font-bold text-white mb-3">24/7</div>
              <div className="text-white/90 text-lg font-medium">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
