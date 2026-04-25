"use client"

import { useState } from "react"
import { Phone, Mail, MapPin, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Thank you for your message! We will contact you shortly.")
    setFormData({ name: "", email: "", phone: "", message: "" })
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["0912.378.378", "0792.910.109"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["vtk.forklift@gmail.com"],
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["48 Thạnh Xuân 48, Phường Thới An", "TP. Hồ Chí Minh, Vietnam"],
    },
  ]

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-bold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">Contact Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6 text-balance">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ready to optimize your warehouse operations? Contact us for a free consultation and quote
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-[#fff8f3] to-[#ffefe3] rounded-3xl p-10 border-2 border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-8">Send us a Message</h3>
            <form onSubmit={handleSubmit}>
              <FieldGroup>
                <Field>
                  <FieldLabel className="text-foreground font-medium">Your Name</FieldLabel>
                  <Input
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-white border-2 border-border focus:border-primary h-12"
                  />
                </Field>
                <Field>
                  <FieldLabel className="text-foreground font-medium">Email Address</FieldLabel>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-white border-2 border-border focus:border-primary h-12"
                  />
                </Field>
                <Field>
                  <FieldLabel className="text-foreground font-medium">Phone Number</FieldLabel>
                  <Input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="bg-white border-2 border-border focus:border-primary h-12"
                  />
                </Field>
                <Field>
                  <FieldLabel className="text-foreground font-medium">Message</FieldLabel>
                  <Textarea
                    placeholder="Tell us about your requirements..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="bg-white border-2 border-border focus:border-primary"
                  />
                </Field>
              </FieldGroup>
              <Button type="submit" size="lg" className="w-full mt-8 gap-2 h-14 text-lg font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all">
                <Send className="h-5 w-5" />
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Contact Information</h3>
              <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
                VTK Optimal Solutions Co., Ltd is committed to providing optimal solutions that 
                give customers peace of mind while operating warehouses, maximize productivity, 
                and sustainably reduce costs.
              </p>
            </div>

            <div className="space-y-5">
              {contactInfo.map((info) => (
                <div
                  key={info.title}
                  className="flex items-start gap-5 p-6 rounded-2xl bg-gradient-to-br from-[#fff8f3] to-[#ffefe3] border-2 border-primary/20 hover:border-primary transition-colors group"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                    <info.icon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-lg mb-1">{info.title}</h4>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-muted-foreground">{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Business Info */}
            <div className="p-8 rounded-2xl bg-gradient-to-r from-primary to-[#e86a30] text-white shadow-xl shadow-primary/30">
              <h4 className="font-bold text-xl mb-3">Company Registration</h4>
              <p className="text-white/90">
                VTK Optimal Solutions Co., Ltd<br />
                Tax ID: 0318785751
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
