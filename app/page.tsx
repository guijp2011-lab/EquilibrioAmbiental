'use client';

// Build hash update: 2026-04-07-0020
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '@/lib/supabase';
import { 
  Leaf, 
  Bug, 
  ShieldCheck, 
  Search, 
  Stethoscope, 
  Activity, 
  CheckCircle2, 
  Clock, 
  ThumbsUp, 
  MapPin, 
  Phone, 
  Mail, 
  Menu, 
  X,
  ChevronRight,
  Instagram,
  Droplets,
  Droplet,
  Info,
  MessageCircle
} from 'lucide-react';


const SafeMotionDiv = ({ children, className, ...props }: React.ComponentPropsWithoutRef<typeof motion.div>) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={className} onClick={props.onClick as React.MouseEventHandler<HTMLDivElement>} id={props.id}>
        {children}
      </div>
    );
  }

  return (
    <motion.div className={className} {...props}>
      {children}
    </motion.div>
  );
};

const SafeMotionA = ({ children, className, ...props }: React.ComponentPropsWithoutRef<typeof motion.a>) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <a className={className} href={props.href} target={props.target} rel={props.rel} id={props.id} onClick={props.onClick as React.MouseEventHandler<HTMLAnchorElement>}>
        {children}
      </a>
    );
  }

  return (
    <motion.a className={className} {...props}>
      {children}
    </motion.a>
  );
};

const SafeAnimatePresence = ({ children, ...props }: React.ComponentPropsWithoutRef<typeof AnimatePresence>) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <>{children}</>;
  }

  return <AnimatePresence {...props}>{children}</AnimatePresence>;
};

const Navbar = ({ onOpenModal }: { onOpenModal: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Nossos Serviços', href: '#servicos' },
    { name: 'Processo', href: '#processo' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Clientes', href: '#clientes' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-emerald-500 p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
            <Droplet size={24} />
          </div>
          <h1 className={`text-xl font-bold tracking-tight transition-colors ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            Equilíbrio <span className="text-emerald-500">Ambiental</span>
          </h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-emerald-500 ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onOpenModal}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
          >
            Solicitar Orçamento
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden p-2 rounded-lg ${isScrolled ? 'text-slate-900' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <SafeAnimatePresence>
        {isMobileMenuOpen && (
          <SafeMotionDiv 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl border-t md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-slate-600 font-medium py-2 border-b border-slate-50"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenModal();
                }}
                className="bg-emerald-500 text-white py-3 rounded-xl font-bold mt-2"
              >
                Solicitar Orçamento
              </button>
            </div>
          </SafeMotionDiv>
        )}
      </SafeAnimatePresence>
    </header>
  );
};

const Hero = ({ onOpenModal }: { onOpenModal: () => void }) => {
  return (
    <section className="relative min-h-[100vh] lg:h-[90vh] lg:min-h-[700px] w-full flex items-center overflow-hidden pt-20 lg:pt-0">
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDK-HYm3aQ-C9z91kxnwttni7x5alElECWpeyMRhaIIGE52yWkuAHfO87rGlU2DaZ0G6PtKLrx0hqxW7ro7zO7v1Ii6BboKU2wdzT__aEkX6I6Fc_2ZrVuk0OwxuTitm82zHQOJmbyj2_hE6xv0Nxqk8h7GrUh1WTs0go-5VN-2uBaGeb16Zzp0C20S0CfuvvPKjK1J26WKv5_aJ2IgKKbXn4E22TjsRtTEXzZ8utlPqci2kAvNs4Xvarz_CenvJlSJa9vC3lOYkVM8"
          alt="Profissional de sanitização"
          fill
          className="object-cover brightness-[0.4]"
          priority
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <SafeMotionDiv 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/30 px-4 py-1.5 rounded-full text-emerald-400 text-xs font-bold uppercase tracking-wider mb-6">
            <ShieldCheck size={14} />
            Certificado e Seguro
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tight">
            Controle de Pragas com <span className="text-emerald-500 italic">Inteligência</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-xl">
            Soluções profissionais de dedetização e sanitização. Segurança, eficiência e responsabilidade ambiental para sua casa ou empresa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onOpenModal}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 group"
            >
              Solicitar Orçamento
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="#servicos"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md px-10 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center"
            >
              Nossos Serviços
            </a>
          </div>
        </SafeMotionDiv>
      </div>
    </section>
  );
};

interface ServiceType {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  process: string;
  items: string[];
}

const Services = ({ onOpenDetail }: { onOpenDetail: (service: ServiceType) => void }) => {
  const [activeTab, setActiveTab] = useState(0);
  
  const services = [
    {
      id: 'baratas',
      title: 'Controle de Baratas',
      shortTitle: 'Baratas',
      description: 'Tratamentos especializados (Ecológico ou de Choque) adaptados ao nível de infestação do seu ambiente.',
      icon: Bug,
      imageUrl: 'https://picsum.photos/seed/cockroach-control/800/800',
      items: ['Tratamento Ecológico', 'Tratamento de Choque', 'Barata de Esgoto', 'Barata Francesinha'],
      process: `Existem dois tipos de tratamento para baratas, depende do nível de infestação... se a infestação estiver de média pra pouca, fazemos o Tratamento Ecológico: pessoas e animais não precisam sair do local e os produtos só afetam a praga alvo, são colocadas iscas em locais específicos e a pulverização só nos ralos.
Não tem contaminação do ambiente,  porém fica a critério do cliente sair do recinto.
Esse procedimento fazemos até nas UTIs dos hospitais (fazemos esse tratamento em clínicas, maternidades, hospitais e similares)
Características de infestação: aparece só a noite geralmente em um local determinado (cozinha).


Se a infestação tiver média pra alta então fazemos o Tratamento de Choque: consiste em pulverização com produto de alto teor contaminante para eliminar de imediato uma grande parte da infestação, as pessoas e animais precisam se ausentar por no mínimo 3h do recinto e com 15 dias após a primeira aplicação voltamos para fazer uma nova para a quebra do ciclo de reprodução.
Características de infestação:  aparece em vários locais do imóvel,  é visível durante a noite e de dia, geralmente quando abre uma gaveta ou móvel da cozinha avista andando.`
    },
    {
      id: 'insetos',
      title: 'Controle de Outros Insetos',
      shortTitle: 'Outros Insetos',
      description: 'Eliminação especializada de formigas, escorpiões e outros insetos rasteiros e voadores.',
      icon: Activity,
      imageUrl: 'https://picsum.photos/seed/pest-control-insects/800/800',
      items: ['Escorpião (T. stigmurus)', 'Formiga (T. melanocephalum)', 'Aranhas', 'Moscas'],
      process: 'Para o controle de formigas e outros insetos, utilizamos iscas em gel e pulverização localizada com produtos de baixo odor e alta eficácia. O tratamento é planejado para atingir os ninhos e garantir a eliminação completa da colônia.'
    },
    {
      id: 'ratos',
      title: 'Desratização',
      shortTitle: 'Ratos',
      description: 'Controle estratégico de roedores com monitoramento de iscas e mapeamento de focos.',
      icon: ShieldCheck,
      imageUrl: 'https://picsum.photos/seed/pest-control-rodents/800/800',
      items: ['Ratazana (R. norvegicus)', 'Camundongo (M. musculus)', 'Rato de Telhado (R. rattus)'],
      process: 'O controle consiste em monitoramento minucioso com iscas específicas para cada espécie e ambiente. Realizamos mapeamento estratégico e emitimos laudos periódicos para controlar a reinfestação com eficácia total.'
    },
    {
      id: 'cupins',
      title: 'Descupinização',
      shortTitle: 'Cupins',
      description: 'Tratamento preventivo e curativo contra cupins de solo e de madeira seca.',
      icon: Leaf,
      imageUrl: 'https://picsum.photos/seed/pest-control-termites/800/800',
      items: ['Cupins de Solo', 'Cupins de Madeira Seca', 'Brocas de Madeira'],
      process: `No caso do cupim precisamos avaliar o local. Existe duas espécies de cupins predominantes aqui na região, o subterrâneo e o de madeira seca. Se tiver vídeos ou foto ajuda na identificação. Ou podemos ir até o local pra fazer uma visita.

Implementamos barreiras químicas no solo e tratamentos localizados em madeiras para proteção do patrimônio. Utilizamos produtos com efeito transferência para atingir a colônia principal e a rainha.`
    },
    {
      id: 'sanitizacao',
      title: 'Sanitização de Ambientes',
      shortTitle: 'Sanitização',
      description: 'Eliminação profunda de agentes patogênicos para um ar mais puro e superfícies seguras.',
      icon: Stethoscope,
      imageUrl: 'https://picsum.photos/seed/sanitization/800/800',
      items: ['Vírus e Bactérias', 'Fungos e Mofos', 'Tratamento Ecológico'],
      process: 'Realizamos nebulização a frio com desinfetantes de alto nível. Nosso Tratamento Ecológico é ideal para Hospitais, UTIs e Pet Shops, reduzindo em 95% o uso de químicos e sendo 100% seguro para alérgicos e gestantes.'
    },
    {
      id: 'agua',
      title: 'Limpeza de Caixas d\'água e Cisternas',
      shortTitle: 'Caixas d\'água e Cisternas',
      description: 'Higienização completa de reservatórios de água potável e cisternas para garantir sua saúde.',
      icon: Droplets,
      imageUrl: 'https://picsum.photos/seed/water-tank-cleaning/800/800',
      items: ['Residencial', 'Condominial', 'Industrial'],
      process: 'Realizamos a limpeza completa seguindo rigorosos padrões sanitários. O processo inclui o esgotamento, escovação mecânica das paredes e desinfecção com hipoclorito de sódio.'
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs">O que fazemos</span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-3 mb-4">Nossos Serviços</h2>
          <div className="w-20 h-1.5 bg-emerald-500 mx-auto rounded-full mb-8"></div>
          <p className="text-slate-500 max-w-2xl mx-auto">Oferecemos soluções completas e personalizadas para cada tipo de necessidade, sempre com foco na eficácia e no respeito ao meio ambiente.</p>
        </div>

        {/* Tabs for All Devices */}
        <div className="flex justify-start lg:justify-center gap-2 mb-12 bg-white p-2 rounded-3xl shadow-sm border border-slate-100 max-w-5xl mx-auto overflow-x-auto scrollbar-hide">
          {services.map((service, idx) => (
            <button
              key={service.id}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm transition-all whitespace-nowrap ${activeTab === idx ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <service.icon size={18} />
              {service.shortTitle}
            </button>
          ))}
        </div>

        {/* Content for All Devices */}
        <div className="block">
          <SafeAnimatePresence mode="wait">
            <SafeMotionDiv
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-[2rem] lg:rounded-[3rem] p-8 lg:p-16 shadow-xl border border-slate-100 max-w-4xl mx-auto"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-emerald-50 text-emerald-600 rounded-2xl lg:rounded-3xl flex items-center justify-center mb-6 lg:mb-8">
                  {React.createElement(services[activeTab].icon, { size: 32 })}
                </div>
                <h3 className="text-2xl lg:text-4xl font-black text-slate-900 mb-4 lg:mb-6">{services[activeTab].title}</h3>
                <p className="text-base lg:text-xl text-slate-600 mb-8 lg:mb-10 leading-relaxed max-w-2xl">
                  {services[activeTab].description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mb-10 w-full max-w-2xl">
                  {services[activeTab].items.map(item => (
                    <div key={item} className="flex items-center justify-center gap-3 text-slate-600 font-semibold text-sm lg:text-lg bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => onOpenDetail(services[activeTab])}
                  className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
                >
                  <Info size={22} />
                  Ver Detalhes do Processo
                </button>
              </div>
            </SafeMotionDiv>
          </SafeAnimatePresence>
        </div>

      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    {
      num: '01',
      title: 'Inspeção',
      desc: 'Análise técnica detalhada para identificar focos, espécies e o nível de infestação.',
      icon: <Search size={24} />
    },
    {
      num: '02',
      title: 'Tratamento',
      desc: 'Aplicação precisa de soluções específicas utilizando equipamentos de alta tecnologia.',
      icon: <Activity size={24} />
    },
    {
      num: '03',
      title: 'Monitoramento',
      desc: 'Acompanhamento pós-serviço para garantir que o ambiente permaneça protegido.',
      icon: <ShieldCheck size={24} />
    }
  ];

  return (
    <section id="processo" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs">Metodologia</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-3">Como Funciona Nosso Processo</h2>
          </div>
          <div className="max-w-md">
            <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-2xl shadow-sm space-y-4">
              <p className="text-slate-900 font-bold leading-relaxed">
                Garantimos a máxima eficiência através de um método rigoroso e comprovado.
              </p>
              <p className="text-slate-900 font-bold leading-relaxed">
                Cada praga tem um produto específico, trabalhamos com controle da praga a alvo de acordo com sua biologia e habitat.
              </p>
              <p className="text-emerald-700 font-black text-sm uppercase tracking-wide">
                Com isso cada controle de pragas tem um valor de acordo com sua especificação.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 relative">
          <div className="hidden lg:block absolute top-12 left-0 w-full h-px bg-slate-100 -z-10"></div>
          {steps.map((step) => (
            <div key={step.num} className="relative group">
              <div className="w-14 h-14 bg-white border-2 border-slate-100 text-emerald-600 rounded-2xl flex items-center justify-center font-black text-xl mb-8 group-hover:border-emerald-500 transition-colors shadow-sm">
                {step.num}
              </div>
              <div className="bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="relative rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl aspect-square lg:aspect-[4/5]">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp2iRt7SEnxftQ7uCKJs7yoHZgkaviVLasZQAW3v1aP8xCj1OG-4uAE_oZk4q7gR2zAAYxCw-bDwcGT3seVvhqEkyN3xK7HS02loD5oEjt9M7_ayyueYEO_YB4j726ko5rIkRQl1RaN0XjsiTZ19kTVpObj6WlcR-TrarRZ5Qb-ILgRT3tOdkAtn-1hwzcg7CwCchMbRtn-BGjdqkXvzKet8wYgSV8zsckbAzpOLSA4wUAhV0N2ue0BITYLq_7xpxwlT0XiGY7RHFQ"
              alt="Laboratório moderno"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 lg:-bottom-10 lg:-right-10 bg-white p-6 lg:p-8 rounded-2xl lg:rounded-[2rem] shadow-2xl hidden sm:block border border-slate-100">
            <div className="text-4xl lg:text-5xl font-black text-emerald-500 mb-1">20+</div>
            <div className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">Anos de Experiência</div>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:gap-8 order-1 lg:order-2">
          <div>
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs">Sobre Nós</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-3 mb-6">Segurança e Responsabilidade Ambiental</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Com 20 anos de experiência, a Equilíbrio Ambiental é especialista no controle de pragas e vetores. Atuamos desde residências até grandes complexos industriais e órgãos públicos, sempre focados no bem-estar social e ambiental através de metodologias modernas e eficazes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: <ShieldCheck className="text-emerald-500" />, title: 'Equipe Técnica', desc: 'Profissionais certificados e experientes.' },
              { icon: <Leaf className="text-emerald-500" />, title: 'Tratamento Ecológico', desc: 'Redução de até 95% de químicos.' },
              { icon: <Clock className="text-emerald-500" />, title: 'Agilidade', desc: 'Atendimento em João Pessoa e região.' },
              { icon: <ThumbsUp className="text-emerald-500" />, title: 'Garantia', desc: 'Laudos técnicos e monitoramento.' }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="mt-1">{item.icon}</div>
                <div>
                  <h4 className="font-bold text-slate-900">{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-slate-200">
            <h4 className="font-black text-slate-900 mb-4 uppercase tracking-widest text-[10px]">Segmentos de Atuação</h4>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-1 h-auto bg-emerald-500 rounded-full" />
                <p className="text-sm text-slate-600">
                  <strong className="text-slate-900">Comercial:</strong> Aumentamos o padrão de qualidade e confiabilidade para seus clientes.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-1 h-auto bg-emerald-500 rounded-full" />
                <p className="text-sm text-slate-600">
                  <strong className="text-slate-900">Industrial:</strong> Garantimos o bem-estar dos funcionários e a produtividade da sua empresa.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-1 h-auto bg-emerald-500 rounded-full" />
                <p className="text-sm text-slate-600">
                  <strong className="text-slate-900">Residencial:</strong> Atendimento personalizado e seguro para crianças, idosos e pets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Clients = () => {
  const clients = [
    { name: 'TV Correio', logo: 'https://i.ibb.co/Q75SZDtJ/TV-Correio.png' },
    { name: 'Atlantis', logo: 'https://i.ibb.co/hRJbKqsB/Atlantis.png' },
    { name: 'Câmara Municipal de JP', logo: 'https://i.ibb.co/PGd478P1/Camara-Municipal-JP.png' },
    { name: 'DER-PB', logo: 'https://i.ibb.co/Gf6H10g9/DER-PB.png' },
    { name: 'Justiça Federal', logo: 'https://i.ibb.co/215MdPJC/Justica-Federal.png' },
    { name: 'LACEN-PB', logo: 'https://i.ibb.co/tpDkfRkj/LACEN-PB.png' },
    { name: 'Paço dos Leões', logo: 'https://i.ibb.co/F4CJkgBJ/Pacos-dos-Leoes.png' },
    { name: 'SES-PB', logo: 'https://i.ibb.co/hRnLXgvB/SES-PB.png' }
  ];

  return (
    <section id="clientes" className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-[10px]">Confiança</span>
          <h2 className="text-3xl font-black text-slate-900 mt-2">Alguns de Nossos Clientes</h2>
          <div className="w-12 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
        </div>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {clients.map((client) => (
            <div 
              key={client.name} 
              className="flex flex-col items-center gap-4 group"
            >
              <div className="flex items-center justify-center p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] shadow-sm group-hover:shadow-xl group-hover:shadow-emerald-500/10 group-hover:border-emerald-100 group-hover:scale-105 transition-all duration-500 relative w-44 h-44 md:w-56 md:h-56 overflow-hidden bg-gradient-to-br from-white to-slate-50/50"
              >
                <Image 
                  src={client.logo}
                  alt={`Logo ${client.name}`}
                  fill
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-bold text-slate-700 text-sm md:text-base opacity-80 group-hover:opacity-100 group-hover:text-emerald-600 transition-all">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contato" className="bg-slate-900 text-slate-400 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-white">
            <Droplet className="text-emerald-500" size={28} />
            <h2 className="text-2xl font-bold tracking-tight">Equilíbrio Ambiental</h2>
          </div>
          <p className="text-sm leading-relaxed">
            Comprometidos com a excelência técnica e sustentabilidade no controle de pragas urbanas e sanitização de ambientes.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://www.instagram.com/equilibrio_ambiental_jp_/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-emerald-500 text-white hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 group"
            >
              <Instagram size={24} className="group-hover:scale-110 transition-transform" />
              <span className="font-bold text-sm uppercase tracking-wider">Instagram</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Serviços</h4>
          <ul className="space-y-4 text-sm">
            {['Controle de Insetos', 'Desratização', 'Descupinização', 'Sanitização', 'Limpeza de Caixas d\'água e Cisternas'].map(item => (
              <li key={item}><a href="#" className="hover:text-emerald-500 transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contato</h4>
          <ul className="space-y-5 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-emerald-500 shrink-0" />
              <span>R. Professora Maria Pessoa Da Silva 529<br />Cidade Dos Colibris, João Pessoa, Paraíba</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-emerald-500 shrink-0" />
              <span>(83) 98827-2637</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-emerald-500 shrink-0" />
              <span>equilibrioambientalcpv@hotmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest font-bold">
        <p>© 2026 Equilíbrio Ambiental. CNPJ: 18.368.351/0001-15</p>
        <div className="flex gap-8">
          <span>Licença Ambiental: 12345/67</span>
          <span>Responsável Técnico: CRBio 98765/01</span>
        </div>
      </div>
    </footer>
  );
};

const QuoteModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      service_type: formData.get('service_type') as string,
    };

    console.log('Attempting to submit lead data:', data);

    try {
      // Check if using placeholder credentials
      const isPlaceholder = 
        !process.env.NEXT_PUBLIC_SUPABASE_URL || 
        process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder') ||
        !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes('placeholder');

      if (isPlaceholder) {
        throw new Error('Configuração do Supabase incompleta. Por favor, configure as variáveis de ambiente NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY.');
      }

      if (!data.name || !data.email || !data.phone) {
        throw new Error('Por favor, preencha todos os campos obrigatórios.');
      }

      const { error, status, statusText } = await supabase.from('leads').insert([data]);
      
      if (error) {
        console.error('Supabase insert error:', error);
        throw error;
      }

      console.log('Lead submitted successfully:', { status, statusText });

      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 3000);
    } catch (error) {
      const err = error as Error & { details?: string; hint?: string; code?: string };
      // Log the full error for debugging
      console.error('Error submitting lead:', err);
      
      // Extract as much info as possible
      const errorData = {
        message: err?.message || 'Unknown error',
        details: err?.details || null,
        hint: err?.hint || null,
        code: err?.code || null,
      };
      
      console.log('Detailed error info:', errorData);
      
      const msg = err?.message || 'Ocorreu um erro ao enviar sua solicitação. Por favor, tente novamente.';
      setErrorMessage(msg);
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAnimatePresence>
      {isOpen && (
        <SafeMotionDiv 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
        >
          <SafeMotionDiv 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <SafeMotionDiv 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2 text-slate-400 hover:text-slate-900 transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="p-6 md:p-12">
              {isSuccess ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">Solicitação Enviada!</h3>
                  <p className="text-slate-500">Em breve um de nossos especialistas entrará em contato.</p>
                </div>
              ) : (
                <>
                    <div className="mb-8">
                      <h3 className="text-2xl font-black text-slate-900 mb-2">Solicitar Orçamento</h3>
                      <p className="text-slate-500">Preencha os dados abaixo e entraremos em contato o mais rápido possível.</p>
                    </div>

                    {errorMessage && (
                      <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-medium flex items-start gap-3">
                        <Info size={18} className="shrink-0 mt-0.5" />
                        {errorMessage}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Nome Completo</label>
                      <input 
                        required
                        name="name"
                        type="text" 
                        placeholder="Seu nome"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">E-mail</label>
                        <input 
                          required
                          name="email"
                          type="email" 
                          placeholder="seu@email.com"
                          className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Telefone</label>
                        <input 
                          required
                          name="phone"
                          type="tel" 
                          placeholder="(11) 99999-9999"
                          className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Serviço de Interesse</label>
                      <select 
                        name="service_type"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all appearance-none"
                      >
                        <option>Controle de Insetos</option>
                        <option>Desratização</option>
                        <option>Descupinização</option>
                        <option>Sanitização de Ambientes</option>
                        <option>Limpeza de Caixas d&apos;água</option>
                        <option>Limpeza de Cisternas</option>
                        <option>Outros</option>
                      </select>
                    </div>
                    <button 
                      disabled={isSubmitting}
                      className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-emerald-500/20 transition-all active:scale-[0.98] mt-4"
                    >
                      {isSubmitting ? 'Enviando...' : 'Enviar Solicitação'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </SafeMotionDiv>
        </SafeMotionDiv>
      )}
    </SafeAnimatePresence>
  );
};

const CTA = ({ onOpenModal }: { onOpenModal: () => void }) => {
  return (
    <section className="py-20 bg-emerald-500">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left text-white">
          <h2 className="text-3xl md:text-4xl font-black mb-3">Pronto para um ambiente saudável?</h2>
          <p className="text-emerald-50 text-lg">Solicite um orçamento sem compromisso hoje mesmo.</p>
        </div>
        <button 
          onClick={onOpenModal}
          className="bg-white text-emerald-600 hover:bg-slate-50 px-12 py-5 rounded-2xl font-black text-xl shadow-2xl transition-all active:scale-95 whitespace-nowrap"
        >
          Falar com Especialista
        </button>
      </div>
    </section>
  );
};

const ServiceDetailModal = ({ isOpen, onClose, service }: { isOpen: boolean, onClose: () => void, service: ServiceType | null }) => {
  if (!service) return null;

  return (
    <SafeAnimatePresence>
      {isOpen && (
        <SafeMotionDiv 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
        >
          <SafeMotionDiv 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <SafeMotionDiv 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2 text-slate-400 hover:text-slate-900 transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="p-6 md:p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                  {React.createElement(service.icon, { size: 32 })}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900">{service.title}</h3>
                  <p className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Detalhes do Processo</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <Activity size={18} className="text-emerald-500" />
                    Como funciona:
                  </h4>
                  <p className="text-slate-600 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-100 whitespace-pre-wrap">
                    {service.process}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                    O que combatemos:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.items.map((item: string) => (
                      <div key={item} className="flex items-center gap-2 text-slate-600 text-sm">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={onClose}
                  className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
                >
                  Fechar
                </button>
              </div>
            </div>
          </SafeMotionDiv>
        </SafeMotionDiv>
      )}
    </SafeAnimatePresence>
  );
};

export default function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const openDetail = (service: ServiceType) => {
    setSelectedService(service);
    setIsDetailOpen(true);
  };

  return (
    <main className="bg-white" suppressHydrationWarning>
      <Navbar onOpenModal={() => setIsModalOpen(true)} />
      <Hero onOpenModal={() => setIsModalOpen(true)} />
      <Services onOpenDetail={openDetail} />
      <Process />
      <About />
      <Clients />
      <CTA onOpenModal={() => setIsModalOpen(true)} />
      <Footer />
      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <ServiceDetailModal 
        isOpen={isDetailOpen} 
        onClose={() => setIsDetailOpen(false)} 
        service={selectedService} 
      />

      {/* Botão Flutuante do WhatsApp */}
      <SafeMotionA
        href="https://wa.me/5583988272637?text=Olá!%20Gostaria%20de%20solicitar%20um%20atendimento%20comercial."
        target="_blank"
        rel="noopener noreferrer"
        id="whatsapp-floating-button"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20ba5a] transition-all focus:outline-none focus:ring-4 focus:ring-emerald-300 active:scale-95 duration-200"
        initial={{ scale: 0, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.05 }}
      >
        {/* Efeito de Ondulação/Pulse */}
        <span className="absolute inset-0 -z-10 rounded-full bg-[#25D366]/40 animate-ping opacity-75 group-hover:scale-150 group-hover:opacity-0 transition-all duration-500"></span>
        
        {/* Texto Dinâmico Exibido no Hover */}
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out whitespace-nowrap text-sm font-bold tracking-wide pr-0 group-hover:pr-2 hidden sm:inline-block">
          Atendimento Comercial
        </span>
        
        <MessageCircle size={28} className="text-white fill-transparent stroke-white stroke-[2.2] group-hover:rotate-12 transition-transform duration-300" />
      </SafeMotionA>
    </main>
  );
}
