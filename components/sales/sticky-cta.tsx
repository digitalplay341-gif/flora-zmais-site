"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function StickyCta() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 800 && !isDismissed) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isDismissed])

  const scrollToOffer = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" })
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-[#1a2a4a] to-[#1e3a5f] py-3 px-4 shadow-lg border-t border-white/10">
      <div className="container mx-auto flex items-center justify-between gap-4">
        <div className="hidden md:block text-white">
          <p className="font-semibold">Oferta por tempo limitado!</p>
          <p className="text-sm text-white/70">Frete grátis + Garantia de 90 dias</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Button 
            onClick={scrollToOffer}
            className="flex-1 md:flex-none bg-green-500 hover:bg-green-600 text-white px-8 py-5 rounded-full font-semibold"
          >
            APROVEITAR OFERTA
          </Button>
          
          <button 
            onClick={() => setIsDismissed(true)}
            className="text-white/60 hover:text-white p-2"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
