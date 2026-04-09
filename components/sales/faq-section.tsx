"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "O que é FloraZmais?",
    answer: "FloraZmais é um suplemento natural desenvolvido para melhorar a saúde da pele de dentro para fora. Sua fórmula exclusiva combina ingredientes naturais que combatem a acne, reduzem a oleosidade e proporcionam ação antioxidante poderosa."
  },
  {
    question: "Como o FloraZmais funciona?",
    answer: "FloraZmais atua fornecendo os nutrientes essenciais que sua pele precisa para se regenerar. Os ingredientes naturais trabalham em conjunto para combater a inflamação, regular a produção de sebo e proteger as células da pele contra os danos dos radicais livres."
  },
  {
    question: "Existem efeitos colaterais?",
    answer: "FloraZmais é seguro, pois sua fórmula é baseada em ingredientes naturais. No entanto, recomendamos consultar um profissional de saúde antes de iniciar qualquer suplemento, especialmente se você estiver grávida, amamentando ou em tratamento médico."
  },
  {
    question: "Qual é a dose recomendada?",
    answer: "Recomendamos tomar 2 cápsulas de FloraZmais por dia, de preferência com as refeições principais. Cada frasco contém 60 cápsulas, o suficiente para 1 mês de tratamento."
  },
  {
    question: "Em quanto tempo verei resultados?",
    answer: "Os primeiros resultados podem ser notados já nas primeiras semanas de uso. No entanto, para resultados mais significativos e duradouros, recomendamos o uso contínuo por pelo menos 3 meses."
  },
  {
    question: "Qual o prazo de entrega?",
    answer: "Nós entendemos a importância de ter acesso rápido aos produtos que você precisa. Garantimos entregas em até 15 dias úteis para todo o Brasil, com frete grátis em todas as compras."
  }
]

export function FaqSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Dúvidas Frequentes
            </h2>
            <p className="text-lg text-muted-foreground">
              Separamos os questionamentos mais comuns para que você sinta total confiança na hora de adquirir o FloraZmais.
            </p>
          </div>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-secondary/30 rounded-xl border border-border px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="text-lg font-semibold text-foreground">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
