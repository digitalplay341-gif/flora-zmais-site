import Image from "next/image"
import { CheckCircle2 } from "lucide-react"

const benefits = [
  "Combate a acne de dentro para fora",
  "Reduz a oleosidade da pele naturalmente",
  "Ação antioxidante poderosa",
  "Melhora a textura e luminosidade",
  "Ingredientes 100% naturais",
  "60 cápsulas por frasco"
]

export function SolutionSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-[#1a2a4a] to-[#1e3a5f] text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mas o que podemos fazer para nos proteger?
          </h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
            Especialistas confirmam: aumentar a produção de antioxidantes essenciais e fornecer os nutrientes certos para a pele é fundamental para combater a acne e manter uma pele saudável e radiante.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <Image
              src="/products/florazmais-bottle.jpg"
              alt="FloraZmais - Suplemento Natural"
              width={450}
              height={450}
              className="drop-shadow-2xl"
            />
          </div>
          
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              <span className="font-serif text-green-400">FloraZmais</span> é a solução completa para sua pele
            </h3>
            
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">{benefit}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <p className="text-white/90 leading-relaxed">
                <strong className="text-green-400">FloraZmais</strong> é formulado com ingredientes naturais selecionados que atuam de dentro para fora, fornecendo os nutrientes essenciais que sua pele precisa para se regenerar e manter-se saudável.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
