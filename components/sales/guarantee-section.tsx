import { Shield, Award, CheckCircle2, Lock } from "lucide-react"

export function GuaranteeSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-[#1a2a4a] to-[#1e3a5f] text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Guarantee */}
          <div className="text-center mb-16">
            <div className="w-24 h-24 mx-auto bg-green-500/20 rounded-full flex items-center justify-center mb-6">
              <Shield className="h-12 w-12 text-green-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Satisfação Garantida ou Seu Dinheiro de Volta!
            </h2>
            <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
              Não acredita em nós? Nós colocamos nossa confiança em nossa fórmula a ponto de oferecer uma{" "}
              <strong className="text-green-400">Garantia de Satisfação de 90 dias</strong>. Isso significa que se você não estiver completamente satisfeito com os resultados do tratamento, reembolsaremos 100% do seu dinheiro na hora. Não há riscos, apenas resultados eficazes.
            </p>
          </div>
          
          {/* Quality badges */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-center mb-8">
              Fabricado sob a mais alta qualidade
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Produto Registrado</h4>
                  <p className="text-white/70">
                    Aprovado pela ANVISA, seguindo todos os padrões de qualidade exigidos.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">100% Natural</h4>
                  <p className="text-white/70">
                    Fórmula com ingredientes naturais de alta qualidade e eficácia comprovada.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Lock className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Compra Segura</h4>
                  <p className="text-white/70">
                    Site 100% protegido. Seus dados pessoais e financeiros estão seguros.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Entrega Garantida</h4>
                  <p className="text-white/70">
                    Logística eficaz com entregas feitas no prazo combinado para todo Brasil.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
