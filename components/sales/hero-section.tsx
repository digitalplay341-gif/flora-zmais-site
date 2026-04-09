"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Leaf, Shield, Sparkles } from "lucide-react"

export function HeroSection() {
  const scrollToOffer = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative bg-gradient-to-b from-[#1a2a4a] via-[#1e3a5f] to-[#234b7a] text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>
      
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Leaf className="h-4 w-4 text-green-400" />
              <span className="text-sm font-medium">100% Natural</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              <span className="font-serif">FloraZmais</span> é a forma mais{" "}
              <span className="text-green-400">Segura</span> para Eliminar a Acne e ter uma{" "}
              <span className="text-green-400">Pele Saudável</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
              Suplemento natural que combate a acne, reduz a oleosidade e melhora a saúde da sua pele com ação antioxidante poderosa.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: CheckCircle2, text: "Combate a acne" },
                { icon: Sparkles, text: "Reduz oleosidade" },
                { icon: Shield, text: "Melhora a pele" },
                { icon: Leaf, text: "Ação antioxidante" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <item.icon className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-sm md:text-base">{item.text}</span>
                </div>
              ))}
            </div>
            
            <Button 
              onClick={scrollToOffer}
              size="lg" 
              className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-6 rounded-full shadow-lg shadow-green-500/30 transition-all hover:scale-105"
            >
              QUERO MINHA PELE SAUDÁVEL
            </Button>
            
            <p className="text-sm text-white/60 mt-4">
              Frete grátis para todo Brasil • Satisfação garantida
            </p>
          </div>
          
          {/* Product Image */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-green-400/20 rounded-full blur-3xl scale-75" />
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/masod192837%20%281%29-gjjHKm4L8rhxVXNquUXjaOUpbNU2Rj.png"
                alt="FloraZmais - Suplemento Natural para Pele Saudável"
                width={500}
                height={500}
                className="relative z-10 drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
