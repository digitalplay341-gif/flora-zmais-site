"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Check, Truck, Shield, Clock, Gift } from "lucide-react"

const packages = [
  {
    name: "1 Frasco",
    subtitle: "Experimente",
    price: "R$ 197",
    originalPrice: "R$ 297",
    perUnit: "R$ 197/un",
    savings: null,
    featured: false,
    bottles: 1
  },
  {
    name: "3 Frascos",
    subtitle: "Mais Vendido",
    price: "R$ 447",
    originalPrice: "R$ 591",
    perUnit: "R$ 149/un",
    savings: "Economize R$ 144",
    featured: true,
    bottles: 3
  },
  {
    name: "5 Frascos",
    subtitle: "Tratamento Completo",
    price: "R$ 597",
    originalPrice: "R$ 985",
    perUnit: "R$ 119/un",
    savings: "Economize R$ 388",
    featured: false,
    bottles: 5
  }
]

export function OfferSection() {
  return (
    <section id="oferta" className="py-16 md:py-24 bg-gradient-to-b from-white to-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            NÃO SOFRA MAIS COM PROBLEMAS DE PELE!
          </h2>
          <p className="text-lg text-muted-foreground">
            Resultados notáveis nas primeiras semanas de uso
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {packages.map((pkg, index) => (
            <div 
              key={index}
              className={`relative rounded-3xl p-6 transition-all hover:-translate-y-2 ${
                pkg.featured 
                  ? "bg-gradient-to-b from-[#1a2a4a] to-[#1e3a5f] text-white shadow-2xl scale-105 z-10" 
                  : "bg-white border border-border shadow-lg"
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  MAIS VENDIDO
                </div>
              )}
              
              <div className="text-center mb-6">
                <p className={`text-sm font-medium mb-1 ${pkg.featured ? "text-green-400" : "text-primary"}`}>
                  {pkg.subtitle}
                </p>
                <h3 className={`text-2xl font-bold ${pkg.featured ? "text-white" : "text-foreground"}`}>
                  {pkg.name}
                </h3>
              </div>
              
              <div className="flex justify-center mb-4">
                <div className="flex gap-1">
                  {[...Array(pkg.bottles)].map((_, i) => (
                    <div key={i} className="w-12 h-16 relative">
                      <Image
                        src="/products/florazmais-bottle.jpg"
                        alt="FloraZmais"
                        fill
                        className="object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="text-center mb-6">
                <p className={`text-sm line-through ${pkg.featured ? "text-white/60" : "text-muted-foreground"}`}>
                  {pkg.originalPrice}
                </p>
                <p className={`text-4xl font-bold ${pkg.featured ? "text-white" : "text-foreground"}`}>
                  {pkg.price}
                </p>
                <p className={`text-sm ${pkg.featured ? "text-white/80" : "text-muted-foreground"}`}>
                  {pkg.perUnit}
                </p>
                {pkg.savings && (
                  <p className="text-green-400 font-semibold text-sm mt-2">{pkg.savings}</p>
                )}
              </div>
              
              <Button 
                className={`w-full py-6 text-lg rounded-full ${
                  pkg.featured 
                    ? "bg-green-500 hover:bg-green-600 text-white" 
                    : "bg-primary hover:bg-primary/90 text-primary-foreground"
                }`}
              >
                COMPRAR AGORA
              </Button>
              
              <div className={`mt-4 space-y-2 ${pkg.featured ? "text-white/80" : "text-muted-foreground"}`}>
                <div className="flex items-center gap-2 text-sm">
                  <Truck className="h-4 w-4 text-green-400" />
                  <span>Frete Grátis</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-4 w-4 text-green-400" />
                  <span>Garantia de 90 dias</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Check className="h-5 w-5 text-green-500" />
            <span>Compra Segura</span>
          </div>
          <div className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-green-500" />
            <span>Entrega em todo Brasil</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-green-500" />
            <span>Envio em 24h</span>
          </div>
          <div className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-green-500" />
            <span>Embalagem Discreta</span>
          </div>
        </div>
      </div>
    </section>
  )
}
