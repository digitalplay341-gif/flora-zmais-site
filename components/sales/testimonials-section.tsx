import Image from "next/image"
import { Star, CheckCircle2 } from "lucide-react"

const testimonials = [
  {
    name: "Maria Silva",
    location: "São Paulo, SP",
    text: "Sofria com acne há anos e nada funcionava. Depois de 3 semanas usando FloraZmais, minha pele melhorou muito! Recomendo demais para qualquer pessoa que sofre com espinhas.",
    rating: 5,
    photo: "/testimonials/maria.jpg",
    result: "Resultado em 3 semanas",
  },
  {
    name: "Ana Costa",
    location: "Rio de Janeiro, RJ",
    text: "Minha pele era muito oleosa e cheia de cravos. Com o FloraZmais, a oleosidade diminuiu bastante e minha pele está muito mais limpa, bonita e saudável.",
    rating: 5,
    photo: "/testimonials/ana.jpg",
    result: "Pele menos oleosa",
  },
  {
    name: "Carla Mendes",
    location: "Belo Horizonte, MG",
    text: "Estou impressionada com os resultados! Em apenas 1 mês, as espinhas diminuíram muito e minha pele está mais bonita do que nunca. Já indiquei para minhas amigas.",
    rating: 5,
    photo: "/testimonials/carla.jpg",
    result: "1 mês de uso",
  },
  {
    name: "Camila Rocha",
    location: "Porto Alegre, RS",
    text: "Nunca achei que um suplemento pudesse fazer tanta diferença na minha pele. As manchas de acne clarearam, a pele ficou mais uniforme e eu me sinto muito mais confiante!",
    rating: 5,
    photo: "/testimonials/camila.jpg",
    result: "Manchas clarearam",
  },
  {
    name: "Fernanda Lima",
    location: "Fortaleza, CE",
    text: "Produto incrível! Já tentei cremes, dermatologista, antibiótico... nada resolvia. O FloraZmais age de dentro para fora e os resultados são visíveis. Vale cada centavo.",
    rating: 5,
    photo: "/testimonials/fernanda.jpg",
    result: "Ação de dentro para fora",
  },
  {
    name: "Patricia Alves",
    location: "Curitiba, PR",
    text: "Comprei o kit de 3 frascos e não me arrependo. Já estou no segundo mês e a diferença é enorme. A pele está mais lisa, sem oleosidade e as espinhas sumiram quase completamente.",
    rating: 5,
    photo: "/testimonials/patricia.jpg",
    result: "2 meses de uso",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            O que nossos clientes dizem sobre o FloraZmais
          </h2>
          <p className="text-lg text-muted-foreground">
            Mais de 10.000 pessoas já transformaram a sua pele com o FloraZmais!
          </p>
          {/* Barra de avaliação geral */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl font-bold text-foreground">4.9</span>
            <span className="text-muted-foreground text-sm">(2.847 avaliações)</span>
          </div>
        </div>

        {/* Grid de depoimentos com foto */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col"
            >
              {/* Cabeçalho do card */}
              <div className="flex items-center gap-4 p-5 border-b border-border">
                <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-[#1a2a4a]/20">
                  <Image
                    src={testimonial.photo}
                    alt={`Foto de ${testimonial.name}`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-foreground truncate">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Texto do depoimento */}
              <div className="p-5 flex-1">
                <p className="text-foreground leading-relaxed italic text-sm">
                  {`"${testimonial.text}"`}
                </p>
              </div>

              {/* Badge de resultado */}
              <div className="px-5 pb-5">
                <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 text-xs font-medium px-3 py-1.5 rounded-full">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {testimonial.result}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Depoimento destaque com foto da modelo */}
        <div className="bg-gradient-to-r from-[#1a2a4a] to-[#1e3a5f] rounded-3xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-[500px] md:min-h-[550px]">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/masod192837%20%282%29-Gqz2h4T35VUGSJFmJSRefig1lrABbi.png"
                alt="Juliana Pereira — cliente satisfeita com FloraZmais"
                fill
                className="object-contain object-top md:object-cover md:object-top"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-8 md:p-12 text-white flex flex-col justify-center">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-xl md:text-2xl leading-relaxed mb-6 italic">
                {`"Eu sempre tive problemas com acne e oleosidade. Depois que comecei a usar o FloraZmais, minha pele transformou completamente. Me sinto muito mais confiante agora!"`}
              </p>
              <p className="font-semibold text-lg">Juliana Pereira</p>
              <p className="text-white/70">Curitiba, PR</p>
              <div className="mt-6 inline-flex items-center gap-2 bg-green-500/20 border border-green-500/40 px-4 py-2 rounded-full w-fit">
                <CheckCircle2 className="h-4 w-4 text-green-400" />
                <span className="text-green-400 text-sm font-medium">Compra verificada</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
