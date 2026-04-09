"use client"

import { useState, useEffect } from "react"
import { AlertTriangle } from "lucide-react"

export function UrgentBanner() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible((prev) => !prev)
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-red-600 text-white py-3 px-4">
      <div className="container mx-auto flex items-center justify-center gap-2 text-center">
        <AlertTriangle className={`h-5 w-5 transition-opacity ${isVisible ? "opacity-100" : "opacity-50"}`} />
        <p className="text-sm md:text-base font-semibold">
          ATENÇÃO: Devido a alta demanda, nossos frascos estão quase esgotados! ÚLTIMAS UNIDADES
        </p>
        <AlertTriangle className={`h-5 w-5 transition-opacity ${isVisible ? "opacity-100" : "opacity-50"}`} />
      </div>
    </div>
  )
}
