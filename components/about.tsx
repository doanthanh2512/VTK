import { Building2, Users, Award, Clock } from "lucide-react"

export function About() {
  const stats = [
    { icon: Building2, value: "2024", label: "Established" },
    { icon: Users, value: "500+", label: "Customers Served" },
    { icon: Award, value: "20", label: "Years Experience" },
    { icon: Clock, value: "24/7", label: "Support Available" },
  ]

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-bold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">About Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6 text-balance">
            VTK <span className="text-primary">Optimal Solutions</span> Co., Ltd
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Established in 2024 with a core mission to deliver cost-efficient lifting solutions 
            that maximize operational performance and enhance overall productivity. With support 
            from a strong ecosystem of member companies with nearly 20 years of experience in 
            the forklift industry, we deliver comprehensive products and services designed to 
            optimize operational efficiency for factories, warehouses, and manufacturing operations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-8 rounded-2xl bg-gradient-to-br from-[#fff8f3] to-[#ffefe3] border-2 border-transparent hover:border-primary shadow-md hover:shadow-xl hover:shadow-primary/15 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-white mb-5 shadow-lg shadow-primary/30">
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Authorized Distributor Section */}
        <div className="mt-20 p-10 rounded-3xl bg-gradient-to-r from-primary to-[#e86a30] text-white">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h3 className="text-3xl font-bold mb-4">Authorized Distributor</h3>
              <p className="text-white/90 leading-relaxed text-lg">
                VTK is an authorized partner for Tianneng (China) forklift lithium batteries 
                in the Vietnamese market since 2024. Our member companies are also authorized 
                partners for major forklift brands including Combilift (Ireland) since 2021 
                and Noblelift (China) since 2024.
              </p>
            </div>
            <div className="flex gap-5">
              <div className="w-28 h-28 bg-white rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                <span className="text-xl font-bold text-primary">TIANNENG</span>
              </div>
              <div className="w-28 h-28 bg-white rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                <span className="text-lg font-bold text-foreground">COMBILIFT</span>
              </div>
              <div className="w-28 h-28 bg-white rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                <span className="text-lg font-bold text-foreground">NOBLELIFT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
