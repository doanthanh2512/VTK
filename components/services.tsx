import { ShoppingCart, Wrench, Truck, Monitor, Package, FileText } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: ShoppingCart,
      title: "Buy & Sell Batteries",
      description: "Wide range of forklift batteries varying in power and size, suitable for many types of vehicles",
    },
    {
      icon: Truck,
      title: "Battery & Forklift Rental",
      description: "Rent batteries at reasonable prices for both old and new forklifts from major brands",
    },
    {
      icon: Wrench,
      title: "Maintenance & Repair",
      description: "Optimized repair process with quick turnaround time by our experienced technical team",
    },
    {
      icon: Monitor,
      title: "Remote Monitoring",
      description: "Smart monitoring system to track battery and forklift data remotely via app or webpage",
    },
    {
      icon: Package,
      title: "Spare Parts",
      description: "Over 500 types of genuine spare parts from major brands, always in stock and ready",
    },
    {
      icon: FileText,
      title: "24/7 Support",
      description: "Round-the-clock support via hotline, Zalo, or email with detailed working reports",
    },
  ]

  const serviceProcess = [
    {
      step: "01",
      title: "Information",
      description: "Receive info 24/7 via phone, Zalo, or email",
    },
    {
      step: "02",
      title: "Diagnosis",
      description: "Online advice & remote diagnosis for quick support",
    },
    {
      step: "03",
      title: "On-site Service",
      description: "Technical team goes directly to your location",
    },
    {
      step: "04",
      title: "Report",
      description: "Detailed working report for your records",
    },
  ]

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-bold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6 text-balance">
            Comprehensive <span className="text-primary">Solutions</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From sales to maintenance, we provide end-to-end services for all your forklift and battery needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="p-8 rounded-2xl bg-gradient-to-br from-[#fff8f3] to-white border-2 border-transparent hover:border-primary shadow-md hover:shadow-xl hover:shadow-primary/15 transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-white mb-6 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                <service.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Service Process */}
        <div className="bg-gradient-to-r from-primary to-[#e86a30] rounded-3xl p-10 md:p-14">
          <h3 className="text-3xl font-bold text-white text-center mb-12">Our Service Process</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceProcess.map((item, index) => (
              <div key={item.step} className="text-center relative">
                <div className="text-6xl font-bold text-white/20 mb-4">{item.step}</div>
                <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                <p className="text-white/80">{item.description}</p>
                {index < serviceProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-1 bg-white/20 -translate-x-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Technical Team */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="p-10 rounded-3xl bg-gradient-to-br from-[#fff8f3] to-[#ffefe3] border-2 border-primary/20 hover:border-primary transition-colors">
            <h3 className="text-2xl font-bold text-foreground mb-4">Expert Technical Team</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our team of 30+ technicians with over 10 years of experience helps us proactively 
              carry out maintenance and repair processes quickly and efficiently.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-foreground font-medium">Chief Technicians (10+ years experience)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-foreground font-medium">Technicians (5+ years experience)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-foreground font-medium">10+ fully equipped service vehicles</span>
              </div>
            </div>
          </div>
          <div className="p-10 rounded-3xl bg-gradient-to-br from-[#fff8f3] to-[#ffefe3] border-2 border-primary/20 hover:border-primary transition-colors">
            <h3 className="text-2xl font-bold text-foreground mb-4">Smart Remote Monitoring</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Integrated black box system for remote tracking of battery and forklift data. 
              Manage your fleet via mobile app or web platform with periodic performance reports.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-foreground font-medium">Real-time remote monitoring</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-foreground font-medium">Individual efficiency tracking</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-foreground font-medium">Periodic performance reports</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
