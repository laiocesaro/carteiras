import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  TrendingUp, 
  Scissors, 
  Star, 
  ShieldCheck, 
  CreditCard, 
  Lock, 
  PlayCircle, 
  Award, 
  Heart, 
  Zap, 
  ArrowRight,
  Check
} from 'lucide-react';
import { Button } from './components/Button';
import { Carousel } from './components/Carousel';
import { FAQ } from './components/FAQ';
import { Countdown } from './components/Countdown';
import { StickyCTA } from './components/StickyCTA';
import { PurchasePopup } from './components/PurchasePopup';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 selection:bg-brand-200 selection:text-brand-900 overflow-x-hidden">
      <PurchasePopup />
      
      {/* 1) HERO SECTION */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-gradient-to-b from-brand-50 to-white">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-brand-100/50 blur-3xl"></div>
          <div className="absolute top-[40%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-200/30 blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100 text-brand-700 font-medium text-xs sm:text-sm mb-6 border border-brand-200">
              <Clock size={16} />
              <span>Oferta promocional por tempo limitado</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-serif leading-tight text-slate-900 mb-6">
              Transforme Seu Artesanato em <span className="text-brand-600">Renda Real</span> com Carteiras que Encantam e Vendem de Verdade
            </h1>
            
            <p className="text-base sm:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl">
              Aprenda a criar carteiras artesanais lindas, com acabamento impecável e altamente lucrativas.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full max-w-lg mb-12"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://carteiras-lucrativas-page-12288.lovable.app/assets/adriela-hero-LkBqvqq8.jpg" 
                alt="Adriela Trindade com suas carteiras artesanais" 
                className="w-full h-auto object-cover aspect-[4/5] sm:aspect-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white p-3 sm:p-4 rounded-xl shadow-xl border border-brand-50 flex items-center gap-3 sm:gap-4 animate-bounce w-[90%] sm:w-auto justify-center" style={{ animationDuration: '3s' }}>
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-100 border-2 border-white flex items-center justify-center text-brand-500">
                    <Star size={14} fill="currentColor" />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <p className="text-xs sm:text-sm font-bold text-slate-800">Método Comprovado</p>
                <p className="text-[10px] sm:text-xs text-slate-500">Por milhares de artesãs</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full flex flex-col items-center"
          >
            <div className="flex flex-col sm:flex-row gap-4 mb-8 w-full sm:w-auto justify-center">
              <Button href="#oferta" className="w-full sm:w-auto">
                QUERO COMEÇAR A FATURAR
              </Button>
              <Button href="#modulos" variant="outline" className="w-full sm:w-auto">
                VER TUDO O QUE VOU RECEBER
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-500" />
                <span>+ de 3.000 alunas</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-500" />
                <span>Método acessível</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-500" />
                <span>Aprenda no seu tempo</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2) FAIXA DE AUTORIDADE */}
      <section className="bg-brand-600 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-brand-500/50">
            <div className="px-4">
              <p className="text-3xl font-bold text-white mb-1">+10k</p>
              <p className="text-brand-100 text-sm font-medium">Alunas Transformadas</p>
            </div>
            <div className="px-4">
              <p className="text-3xl font-bold text-white mb-1">25+</p>
              <p className="text-brand-100 text-sm font-medium">Modelos que Vendem</p>
            </div>
            <div className="px-4">
              <p className="text-3xl font-bold text-white mb-1">100%</p>
              <p className="text-brand-100 text-sm font-medium">Método Validado</p>
            </div>
            <div className="px-4">
              <p className="text-3xl font-bold text-white mb-1">Zero</p>
              <p className="text-brand-100 text-sm font-medium">Experiência Necessária</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3) DORES */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-slate-900 mb-6 leading-tight">
              Se você ama artesanato, mas sente que ainda não consegue transformar isso em lucro de verdade, <span className="text-brand-600">o problema não é talento — é método.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            {[
              "Suas carteiras não ficam com acabamento profissional",
              "Você perde material por erro de medida",
              "Trabalha muito e lucra pouco",
              "Vende barato porque não sabe precificar",
              "Vê outras artesãs vendendo mais",
              "Sente insegurança para cobrar o valor justo",
              "Refaz peças por erro de execução",
              "Não sabe quais modelos têm mais saída"
            ].map((dor, i) => (
              <div key={i} className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <XCircle className="text-red-400 shrink-0 mt-0.5" size={20} />
                <span className="text-slate-700 font-medium">{dor}</span>
              </div>
            ))}
          </div>

          <div className="text-center bg-brand-50 p-8 rounded-2xl border border-brand-100">
            <p className="text-xl font-serif font-medium text-brand-800">
              A boa notícia é que, com o passo a passo certo, isso pode mudar muito mais rápido do que você imagina.
            </p>
          </div>
        </div>
      </section>

      {/* 4) SOLUÇÃO */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-brand-500 uppercase mb-3">A Solução Definitiva</h2>
            <h3 className="text-3xl md:text-5xl font-bold font-serif text-slate-900 mb-6">
              Conheça o Carteiras Perfeitas
            </h3>
            <p className="text-lg text-slate-600">
              O método completo para você criar carteiras bonitas, bem-acabadas e lucrativas, com foco em qualidade, venda e resultado real. Não é só sobre costurar, é sobre construir um negócio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform duration-300 text-center sm:text-left">
              <div className="w-14 h-14 bg-brand-100 rounded-2xl flex items-center justify-center text-brand-600 mb-6 mx-auto sm:mx-0">
                <Zap size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Rapidez</h4>
              <p className="text-slate-600 leading-relaxed">
                Aprenda técnicas validadas que aceleram sua produção diária sem perder um pingo de qualidade no acabamento final.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform duration-300 text-center sm:text-left">
              <div className="w-14 h-14 bg-brand-100 rounded-2xl flex items-center justify-center text-brand-600 mb-6 mx-auto sm:mx-0">
                <TrendingUp size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Lucratividade</h4>
              <p className="text-slate-600 leading-relaxed">
                Descubra como precificar corretamente cada peça, valorizar seu trabalho e vender com margem de lucro real e justa.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform duration-300 text-center sm:text-left">
              <div className="w-14 h-14 bg-brand-100 rounded-2xl flex items-center justify-center text-brand-600 mb-6 mx-auto sm:mx-0">
                <Scissors size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Zero Desperdício</h4>
              <p className="text-slate-600 leading-relaxed">
                Reduza erros, elimine o retrabalho e evite a perda de material caro com técnicas de corte e costura muito mais precisas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5) ESPECIALISTA */}
      <section className="py-20 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-slate-900 mb-6 leading-tight">
                Aprenda com quem transformou carteiras artesanais em referência, método e negócio
              </h2>
              
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                <strong>Adriela Trindade</strong> é referência nacional em carteiras artesanais. Com anos de experiência, milhares de alunas e resultados reais, desenvolveu um método claro e prático para ajudar mulheres a saírem do zero e criarem peças bonitas, valorizadas e vendáveis.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8 text-left">
                <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm">
                  <Award className="text-brand-500 shrink-0" />
                  <span className="font-medium text-slate-700 text-sm">Participações na TV Aparecida</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm">
                  <Star className="text-brand-500 shrink-0" />
                  <span className="font-medium text-slate-700 text-sm">Destaque na Mega Artesanal</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm">
                  <Heart className="text-brand-500 shrink-0" />
                  <span className="font-medium text-slate-700 text-sm">+10 mil alunas formadas</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm">
                  <ShieldCheck className="text-brand-500 shrink-0" />
                  <span className="font-medium text-slate-700 text-sm">Especialista em carteiras</span>
                </div>
              </div>

              <blockquote className="border-l-4 border-brand-500 pl-6 italic text-xl font-serif text-slate-700 text-left">
                “Minha missão não é só te ensinar a fazer carteiras bonitas. É te mostrar como transformar isso em renda, confiança e liberdade.”
              </blockquote>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://carteiras-lucrativas-page-12288.lovable.app/assets/adriela-workshop-BC9uDZAA.jpg" 
                  alt="Adriela Trindade ensinando" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-200 rounded-full -z-10"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-brand-300 rounded-full -z-10 opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 6) PROVA SOCIAL */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-slate-900 mb-6">
              Quem entra no método começa a enxergar o artesanato como <span className="text-brand-600">renda de verdade</span>
            </h2>
          </div>

          {/* Image Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
              <img src="https://carteiras-lucrativas-page-12288.lovable.app/assets/testimonial-1-B4vkHU03.png" alt="Depoimento de aluna" className="w-full h-auto" referrerPolicy="no-referrer" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
              <img src="https://carteiras-lucrativas-page-12288.lovable.app/assets/testimonial-2-C6etlKku.jpeg" alt="Depoimento de aluna" className="w-full h-auto" referrerPolicy="no-referrer" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
              <img src="https://carteiras-lucrativas-page-12288.lovable.app/assets/testimonial-3-CNh8_lI4.jpeg" alt="Depoimento de aluna" className="w-full h-auto" referrerPolicy="no-referrer" />
            </div>
          </div>

          {/* Text Testimonials */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-brand-50 p-8 rounded-2xl relative">
              <div className="flex text-brand-500 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 italic mb-6">
                "Estou sem carteiras à pronta entrega e a feira semanal que eu faço é um sucesso! Fiat, Liz, Claire e Big Claire, de todas são as mais pedidas."
              </p>
              <p className="font-bold text-slate-900">— Laura</p>
            </div>
            
            <div className="bg-brand-50 p-8 rounded-2xl relative">
              <div className="flex text-brand-500 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 italic mb-6">
                "Vendo suas carteiras o ano inteiro e não tem por ninguém! Você é top!"
              </p>
              <p className="font-bold text-slate-900">— Franciele</p>
            </div>

            <div className="bg-brand-50 p-8 rounded-2xl relative">
              <div className="flex text-brand-500 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 italic mb-6">
                "Ai Dri, como vende essa peça tão perfeita. Fiz 12 dela. Já vendemos praticamente todas."
              </p>
              <p className="font-bold text-slate-900">— Tânia</p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Button href="#oferta">QUERO TER ESSES RESULTADOS</Button>
          </div>
        </div>
      </section>

      {/* 7) PARA QUEM É */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-6">
              O Carteiras Perfeitas é exatamente para você que é:
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 text-center sm:text-left">
              <div className="w-12 h-12 bg-brand-500/20 rounded-full flex items-center justify-center text-brand-400 mb-6 mx-auto sm:mx-0">
                <span className="font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Artesã Iniciante</h3>
              <p className="text-slate-400">Quer aprender do zero com segurança, passo a passo, e sem se sentir perdida no processo.</p>
            </div>

            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 text-center sm:text-left">
              <div className="w-12 h-12 bg-brand-500/20 rounded-full flex items-center justify-center text-brand-400 mb-6 mx-auto sm:mx-0">
                <span className="font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Artesã que Já Produz</h3>
              <p className="text-slate-400">Quer melhorar o acabamento, refinar a técnica e aumentar significativamente o faturamento.</p>
            </div>

            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 text-center sm:text-left">
              <div className="w-12 h-12 bg-brand-500/20 rounded-full flex items-center justify-center text-brand-400 mb-6 mx-auto sm:mx-0">
                <span className="font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Em Busca de Renda</h3>
              <p className="text-slate-400">Quer começar uma nova fonte de renda sólida e lucrativa trabalhando no conforto de casa.</p>
            </div>

            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 text-center sm:text-left">
              <div className="w-12 h-12 bg-brand-500/20 rounded-full flex items-center justify-center text-brand-400 mb-6 mx-auto sm:mx-0">
                <span className="font-bold text-xl">4</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Empreendedora</h3>
              <p className="text-slate-400">Quer transformar uma habilidade manual em um negócio criativo, estruturado e muito lucrativo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8) CARROSSEL DE MODELOS */}
      <section className="py-24 bg-brand-50 overflow-hidden">
        <div className="text-center max-w-3xl mx-auto px-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-slate-900 mb-4">
            Modelos lindos, desejados e com potencial real de venda
          </h2>
          <p className="text-xl text-brand-700 font-medium mb-4">
            Aprenda peças que encantam clientes e fazem seu trabalho ser valorizado
          </p>
          <p className="text-slate-600">
            São mais de 25 modelos para você aprender, adaptar e vender o ano inteiro.
          </p>
        </div>

        <Carousel images={[
          { src: "https://carteiras-lucrativas-page-12288.lovable.app/assets/carteira-vanessa-Ck_e1HXV.jpeg", alt: "Carteira Vanessa", title: "Carteira Vanessa" },
          { src: "https://carteiras-lucrativas-page-12288.lovable.app/assets/carteira-anne-yeKIu_Bh.jpeg", alt: "Carteira Anne", title: "Carteira Anne" },
          { src: "https://carteiras-lucrativas-page-12288.lovable.app/assets/carteira-liz-2-DHxE0LQS.jpeg", alt: "Carteira Liz 2.0", title: "Carteira Liz 2.0" },
          { src: "https://carteiras-lucrativas-page-12288.lovable.app/assets/carteira-big-claire-CNTTGeJy.jpeg", alt: "Carteira Big Claire", title: "Carteira Big Claire" },
          { src: "https://carteiras-lucrativas-page-12288.lovable.app/assets/carteira-lisa-BmAQ6nCB.jpeg", alt: "Carteira Lisa", title: "Carteira Lisa" }
        ]} />
      </section>

      {/* 9) MÓDULOS */}
      <section id="modulos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-slate-900 mb-4">
              Tudo o que você vai receber ao entrar hoje
            </h2>
            <p className="text-lg text-slate-600">Um passo a passo estruturado para o seu sucesso.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Fundamentos das Carteiras",
                price: "R$ 197",
                items: ["Escolha correta de materiais", "Ferramentas essenciais", "Organização do ateliê"]
              },
              {
                title: "Técnicas Profissionais",
                price: "R$ 297",
                items: ["Corte perfeito", "Costura impecável", "Acabamento premium"]
              },
              {
                title: "Modelos Best-Sellers",
                price: "R$ 397",
                items: ["Fiat, Liz, Claire e Big Claire", "Variações e personalizações", "Dicas de produção em escala"]
              },
              {
                title: "Precificação e Vendas",
                price: "R$ 247",
                items: ["Cálculo de custos", "Margem de lucro ideal", "Estratégias para vender melhor"]
              }
            ].map((mod, i) => (
              <div key={i} className="bg-white border-2 border-slate-100 rounded-2xl p-8 hover:border-brand-200 transition-colors shadow-sm text-center sm:text-left">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start mb-6 gap-4 sm:gap-0">
                  <div>
                    <span className="text-brand-500 font-bold text-sm uppercase tracking-wider">Módulo {i+1}</span>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">{mod.title}</h3>
                  </div>
                  <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-sm font-medium line-through">
                    {mod.price}
                  </span>
                </div>
                <ul className="space-y-3 text-left inline-block sm:block">
                  {mod.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-slate-700">
                      <CheckCircle2 size={18} className="text-brand-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10) BÔNUS */}
      <section className="py-20 bg-brand-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-6">
              E para acelerar ainda mais seus resultados, você recebe bônus exclusivos
            </h2>
            <div className="inline-block bg-brand-500 px-6 py-2 rounded-full font-bold tracking-wide shadow-inner">
              INCLUSO SEM CUSTO ADICIONAL
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-brand-700/50 backdrop-blur-sm p-8 rounded-2xl border border-brand-500 text-center sm:text-left">
              <h3 className="text-xl font-bold mb-2">Grupo VIP no WhatsApp</h3>
              <p className="text-brand-200 line-through text-sm mb-4">Valor: R$ 97</p>
              <p className="text-brand-50">Suporte direto, troca de experiências com outras alunas e acompanhamento de perto.</p>
            </div>
            <div className="bg-brand-700/50 backdrop-blur-sm p-8 rounded-2xl border border-brand-500 text-center sm:text-left">
              <h3 className="text-xl font-bold mb-2">Aulas Extras de Modelagem</h3>
              <p className="text-brand-200 line-through text-sm mb-4">Valor: R$ 147</p>
              <p className="text-brand-50">Novos modelos e atualizações constantes para expandir seu portfólio e sua produção.</p>
            </div>
            <div className="bg-brand-700/50 backdrop-blur-sm p-8 rounded-2xl border border-brand-500 text-center sm:text-left">
              <h3 className="text-xl font-bold mb-2">Planilha de Precificação</h3>
              <p className="text-brand-200 line-through text-sm mb-4">Valor: R$ 47</p>
              <p className="text-brand-50">Ferramenta prática e automática para calcular seu preço de venda com total segurança.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 11) OFERTA */}
      <section id="oferta" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xl text-slate-500 line-through mb-2 font-medium">Valor total do curso + bônus: R$ 1.429</p>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-slate-900 mb-6 max-w-3xl mx-auto">
              Mas hoje você não precisa investir tudo isso para começar a transformar sua habilidade em renda.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
            {/* Plano Anual */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-200 text-center md:text-left">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">ACESSO POR 1 ANO</h3>
              <p className="text-slate-500 mb-6">Ideal para quem quer focar agora.</p>
              
              <div className="mb-6">
                <p className="text-sm text-slate-500 line-through mb-1">De R$ 297 por apenas</p>
                <div className="flex items-baseline gap-2 justify-center md:justify-start">
                  <span className="text-5xl font-bold text-slate-900">R$ 97</span>
                  <span className="text-slate-500">à vista</span>
                </div>
                <p className="text-brand-600 font-bold mt-2">ou 12x de R$ 9,49</p>
              </div>

              <ul className="space-y-4 mb-8 text-left">
                <li className="flex items-center gap-3 text-slate-700"><Check size={20} className="text-green-500 shrink-0" /> Acesso por 12 meses</li>
                <li className="flex items-center gap-3 text-slate-700"><Check size={20} className="text-green-500 shrink-0" /> Todos os módulos</li>
                <li className="flex items-center gap-3 text-slate-700"><Check size={20} className="text-green-500 shrink-0" /> Todos os bônus</li>
                <li className="flex items-center gap-3 text-slate-700"><Check size={20} className="text-green-500 shrink-0" /> Suporte no grupo VIP</li>
              </ul>

              <Button variant="outline" fullWidth>GARANTIR POR R$ 97</Button>
            </div>

            {/* Plano Vitalício */}
            <div className="bg-brand-600 rounded-3xl p-8 shadow-2xl border-2 border-brand-400 relative transform md:-translate-y-4 text-white text-center md:text-left">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-brand-600 px-4 py-1 rounded-full text-sm font-bold tracking-wider shadow-md whitespace-nowrap">
                MAIS ESCOLHIDO
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">ACESSO VITALÍCIO</h3>
              <p className="text-brand-100 mb-6">A melhor escolha para o seu negócio.</p>
              
              <div className="mb-6">
                <p className="text-sm text-brand-200 line-through mb-1">De R$ 497 por apenas</p>
                <div className="flex items-baseline gap-2 justify-center md:justify-start">
                  <span className="text-5xl font-bold text-white">R$ 147</span>
                  <span className="text-brand-100">à vista</span>
                </div>
                <p className="text-brand-200 font-bold mt-2">ou 12x de R$ 14,34</p>
              </div>

              <ul className="space-y-4 mb-8 text-left">
                <li className="flex items-center gap-3 text-white font-medium"><Check size={20} className="text-brand-200 shrink-0" /> Acesso para sempre</li>
                <li className="flex items-center gap-3 text-white"><Check size={20} className="text-brand-200 shrink-0" /> Todos os módulos</li>
                <li className="flex items-center gap-3 text-white"><Check size={20} className="text-brand-200 shrink-0" /> <strong>Bônus:</strong> Grupo VIP WhatsApp</li>
                <li className="flex items-center gap-3 text-white"><Check size={20} className="text-brand-200 shrink-0" /> <strong>Bônus:</strong> Aulas Extras de Modelagem</li>
                <li className="flex items-center gap-3 text-white"><Check size={20} className="text-brand-200 shrink-0" /> <strong>Bônus:</strong> Planilha de Precificação</li>
                <li className="flex items-center gap-3 text-white font-medium"><Check size={20} className="text-brand-200 shrink-0" /> Atualizações futuras</li>
                <li className="flex items-center gap-3 text-white font-medium"><Check size={20} className="text-brand-200 shrink-0" /> Novos modelos incluídos</li>
              </ul>

              <Button fullWidth variant="white" className="!border-none">QUERO MEU ACESSO VITALÍCIO</Button>
              
              <div className="flex justify-center gap-4 mt-6 text-brand-200">
                <ShieldCheck size={24} />
                <CreditCard size={24} />
                <Lock size={24} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12) GARANTIA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-50 rounded-3xl p-8 md:p-12 border border-brand-100 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="w-32 h-32 shrink-0 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-brand-100">
              <ShieldCheck size={64} className="text-brand-500" />
            </div>
            <div>
              <h2 className="text-3xl font-bold font-serif text-slate-900 mb-4">Seu risco é zero: você tem 7 dias para testar</h2>
              <p className="text-slate-600 text-lg mb-6">
                Você pode assistir às aulas, conhecer o método e avaliar com calma. Se sentir que não é para você, basta pedir reembolso dentro do prazo e devolvemos 100% do seu investimento.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm font-bold text-brand-700">
                <span className="bg-white px-4 py-2 rounded-full shadow-sm">Garantia incondicional</span>
                <span className="bg-white px-4 py-2 rounded-full shadow-sm">Sem burocracia</span>
                <span className="bg-white px-4 py-2 rounded-full shadow-sm">Sem risco</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13) FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-serif text-slate-900">Perguntas Frequentes</h2>
          </div>
          <FAQ items={[
            {
              question: "Eu nunca fiz artesanato, vou conseguir?",
              answer: "Com certeza! O método foi desenhado passo a passo, desde o básico até o acabamento profissional. Você não precisa de experiência prévia para começar a criar peças lindas."
            },
            {
              question: "Quanto tempo tenho de acesso?",
              answer: "Depende do plano escolhido. No plano anual você tem 12 meses de acesso. No plano vitalício (o mais escolhido), seu acesso é para sempre, incluindo todas as atualizações futuras."
            },
            {
              question: "Preciso de máquinas caras?",
              answer: "Não! Todo o método foi pensado para que você consiga produzir carteiras perfeitas utilizando apenas uma máquina de costura doméstica comum."
            },
            {
              question: "Quanto vou investir em materiais?",
              answer: "Muito pouco. No curso, ensino como escolher materiais acessíveis e como evitar desperdícios, garantindo que você tenha uma ótima margem de lucro desde a primeira peça."
            },
            {
              question: "Como funciona o suporte?",
              answer: "Você terá acesso ao nosso Grupo VIP no WhatsApp, onde eu e minha equipe tiramos dúvidas, além da troca rica de experiências com outras alunas da comunidade."
            },
            {
              question: "Em quanto tempo posso começar a vender?",
              answer: "Muitas alunas já vendem suas primeiras peças na primeira semana de curso. Assim que você dominar os primeiros modelos, já estará pronta para oferecer e lucrar."
            },
            {
              question: "O curso ensina a precificar?",
              answer: "Sim! Temos um módulo inteiro dedicado a precificação e vendas, além de uma planilha automática de bônus para você nunca mais ter dúvidas na hora de cobrar."
            }
          ]} />
        </div>
      </section>

      {/* 14) URGÊNCIA FINAL */}
      <section className="py-20 bg-brand-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-6">
            Essa condição promocional está nos últimos momentos
          </h2>
          <p className="text-xl text-brand-100 mb-10">
            Depois que o prazo acabar, os valores sobem e essa oportunidade deixa de existir nas condições atuais.
          </p>
          
          <div className="mb-10">
            <Countdown hours={4} minutes={32} seconds={15} />
          </div>

          <Button href="#oferta" className="bg-white text-brand-600 hover:bg-brand-50 !border-none">
            GARANTIR MINHA VAGA AGORA
          </Button>
        </div>
      </section>

      {/* 15) DUAS ESCOLHAS */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <XCircle className="text-red-500" /> O Caminho Difícil
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-600"><ArrowRight className="shrink-0 text-slate-400 mt-1" size={18} /> Continuar errando medidas e acabamento</li>
                <li className="flex items-start gap-3 text-slate-600"><ArrowRight className="shrink-0 text-slate-400 mt-1" size={18} /> Perder material caro</li>
                <li className="flex items-start gap-3 text-slate-600"><ArrowRight className="shrink-0 text-slate-400 mt-1" size={18} /> Trabalhar muito e lucrar pouco</li>
                <li className="flex items-start gap-3 text-slate-600"><ArrowRight className="shrink-0 text-slate-400 mt-1" size={18} /> Seguir tentando sozinha e frustrada</li>
              </ul>
            </div>

            <div className="bg-brand-50 p-8 rounded-3xl border-2 border-brand-200 shadow-lg">
              <h3 className="text-2xl font-bold text-brand-800 mb-6 flex items-center gap-3">
                <CheckCircle2 className="text-brand-500" /> O Caminho Certo
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-700 font-medium"><Check className="shrink-0 text-brand-500 mt-1" size={20} /> Aprender um método validado</li>
                <li className="flex items-start gap-3 text-slate-700 font-medium"><Check className="shrink-0 text-brand-500 mt-1" size={20} /> Criar carteiras que encantam clientes</li>
                <li className="flex items-start gap-3 text-slate-700 font-medium"><Check className="shrink-0 text-brand-500 mt-1" size={20} /> Vender com mais segurança</li>
                <li className="flex items-start gap-3 text-slate-700 font-medium"><Check className="shrink-0 text-brand-500 mt-1" size={20} /> Ter lucro real e consistente</li>
                <li className="flex items-start gap-3 text-slate-700 font-medium"><Check className="shrink-0 text-brand-500 mt-1" size={20} /> Contar com suporte e direção clara</li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-2xl font-serif font-bold text-slate-900">
              A decisão que você toma hoje pode mudar o valor que o seu artesanato gera amanhã.
            </p>
          </div>
        </div>
      </section>

      {/* 16) CTA FINAL */}
      <section className="py-24 bg-slate-900 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-400 via-transparent to-transparent"></div>
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-white mb-6 leading-tight">
            Comece hoje a construir uma renda com suas próprias mãos
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Aprenda a criar carteiras lindas, valorizadas e vendáveis com um método claro, acessível e lucrativo.
          </p>
          <Button href="#oferta" className="text-lg px-10 py-5">
            QUERO ENTRAR NO CARTEIRAS PERFEITAS
          </Button>
          
          <div className="flex justify-center gap-6 mt-8 text-slate-400">
            <div className="flex items-center gap-2"><ShieldCheck size={20} /> <span className="text-sm">Pagamento Seguro</span></div>
            <div className="flex items-center gap-2"><CreditCard size={20} /> <span className="text-sm">Até 12x</span></div>
            <div className="flex items-center gap-2"><CheckCircle2 size={20} /> <span className="text-sm">Garantia 7 dias</span></div>
          </div>
        </div>
      </section>

      {/* 17) RODAPÉ */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-serif text-2xl font-bold mb-4">Carteiras Perfeitas</h3>
              <p className="text-sm">O método definitivo para transformar seu artesanato em um negócio lucrativo e reconhecido.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contato</h4>
              <p className="text-sm mb-2">contato@carteirasperfeitas.com</p>
              <p className="text-sm">WhatsApp: (11) 94332-3735</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Segurança</h4>
              <div className="flex gap-4">
                <ShieldCheck size={24} />
                <Lock size={24} />
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-xs text-center md:text-left">
            <p className="mb-4">
              “Este site não faz parte do Facebook ou Facebook Inc. e não é endossado pelo Facebook de nenhuma maneira. Facebook é uma marca comercial da Meta.”
            </p>
            <p>&copy; {new Date().getFullYear()} Carteiras Perfeitas. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      <StickyCTA />
    </div>
  );
}

export default App;
