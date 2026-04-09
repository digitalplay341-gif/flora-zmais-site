import { MessageCircle, Lock, CreditCard, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function FooterSection() {
  return (
    <footer className="bg-[#0f1a2a] text-white">
      {/* CTA Section */}
      <div className="bg-green-600 py-8">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ainda tem dúvidas? Fale com nossos especialistas!
          </h3>
          <Button 
            size="lg" 
            className="bg-white text-green-600 hover:bg-white/90 text-lg px-8 py-6 rounded-full"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            ATENDIMENTO VIA WHATSAPP
          </Button>
          <p className="text-white/80 mt-4 text-sm">
            Atendimento: Segunda à Sexta-feira de 09h às 18h
          </p>
        </div>
      </div>
      
      {/* Trust Section */}
      <div className="py-12 border-b border-white/10">
        <div className="container mx-auto px-4">
          <h4 className="text-xl font-semibold text-center mb-8">
            Comprar FloraZmais pela internet é fácil, rápido e seguro
          </h4>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-3">
                <Lock className="h-6 w-6 text-green-400" />
              </div>
              <h5 className="font-semibold mb-1">Dados Pessoais</h5>
              <p className="text-sm text-white/60">Totalmente sigilosos e não são compartilhados</p>
            </div>
            
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-3">
                <Lock className="h-6 w-6 text-green-400" />
              </div>
              <h5 className="font-semibold mb-1">Site Confiável</h5>
              <p className="text-sm text-white/60">Monitorado por empresas de segurança digital</p>
            </div>
            
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-3">
                <CreditCard className="h-6 w-6 text-green-400" />
              </div>
              <h5 className="font-semibold mb-1">Dados Financeiros</h5>
              <p className="text-sm text-white/60">Gravados em ambiente 100% seguro</p>
            </div>
            
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-3">
                <Truck className="h-6 w-6 text-green-400" />
              </div>
              <h5 className="font-semibold mb-1">Entrega Garantida</h5>
              <p className="text-sm text-white/60">Entregas feitas no prazo combinado</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Payment Methods */}
      <div className="py-8 border-b border-white/10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white/60 mb-4">Aceitamos todos os cartões em até 12x</p>
          <div className="flex justify-center gap-4 flex-wrap">
            {["Visa", "Mastercard", "Elo", "Amex", "Pix", "Boleto"].map((method) => (
              <div key={method} className="bg-white/10 px-4 py-2 rounded-lg text-sm">
                {method}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Legal */}
      <div className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 relative">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/masod192837%20%283%29-Yyw5m8uO2h3LlBDhyaeqA9RzOGC8fs.png"
                  alt="FloraZmais"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-xl font-bold">FloraZmais</span>
            </div>
          </div>
          
          <p className="text-xs text-white/40 text-center max-w-4xl mx-auto leading-relaxed">
            Este produto não é um medicamento e sim um suplemento alimentar de uso amplo. As informações apresentadas não têm conselho médico e não substituem tratamentos e diagnósticos feitos por um profissional. Este produto recebeu o selo de aprovação da ANVISA, comprovando a sua efetividade e segurança. Esse produto não tem intenção de dar diagnósticos, tratamentos, curas ou prevenir doenças. Resultados podem variar de pessoa para pessoa. Mantenha fora do alcance de crianças. Não exceda a dose recomendada. Se você estiver fazendo tratamento para um problema de saúde ou se estiver grávida ou amamentando, consulte primeiro seu médico.
          </p>
          
          <p className="text-center text-white/40 text-sm mt-6">
            COPYRIGHT © FLORAZMAIS | TODOS OS DIREITOS RESERVADOS
          </p>
        </div>
      </div>
    </footer>
  )
}
