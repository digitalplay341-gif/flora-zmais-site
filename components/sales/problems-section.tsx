import { AlertCircle, Frown, Ban, TrendingDown } from "lucide-react"

const problems = [
  {
    icon: AlertCircle,
    title: "Acne Persistente",
    description: "A acne afeta a autoestima e pode deixar marcas permanentes na pele quando não tratada corretamente com os nutrientes adequados."
  },
  {
    icon: Frown,
    title: "Pele Oleosa",
    description: "O excesso de oleosidade obstrui os poros, causando cravos e espinhas, além de deixar a pele com aspecto brilhoso e pouco saudável."
  },
  {
    icon: Ban,
    title: "Inflamação Cutânea",
    description: "Processos inflamatórios internos refletem na pele, causando vermelhidão, irritação e dificultando a cicatrização."
  },
  {
    icon: TrendingDown,
    title: "Envelhecimento Precoce",
    description: "A falta de antioxidantes acelera o envelhecimento da pele, causando rugas, linhas de expressão e perda de firmeza."
  }
]

export function ProblemsSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Quais são as consequências dos problemas de pele?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Os problemas de pele não tratados podem evoluir e afetar sua qualidade de vida
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-secondary/50 rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1 border border-border"
            >
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <problem.icon className="h-7 w-7 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{problem.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
