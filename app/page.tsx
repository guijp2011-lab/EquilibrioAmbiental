'use client';

// Build hash update: 2026-03-10-1506
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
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
  Info
} from 'lucide-react';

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
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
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
          </motion.div>
        )}
      </AnimatePresence>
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
        <motion.div 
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
        </motion.div>
      </div>
    </section>
  );
};

const Services = ({ onOpenDetail }: { onOpenDetail: (service: any) => void }) => {
  const [activeTab, setActiveTab] = useState(0);
  
  const services = [
    {
      id: 'insetos',
      title: 'Controle de Insetos',
      shortTitle: 'Insetos',
      description: 'Eliminação especializada de baratas, formigas, escorpiões e outros insetos rasteiros e voadores.',
      icon: Bug,
      imageUrl: 'https://picsum.photos/seed/pest-control-insects/800/800',
      items: ['Baratas e Formigas', 'Pulgas e Carrapatos', 'Aranhas e Escorpiões'],
      process: 'Utilizamos métodos de barreira química, iscas em gel e pulverização estratégica com produtos de baixa toxicidade, garantindo a eliminação do foco e a prevenção de novas colônias sem comprometer a saúde dos ocupantes.'
    },
    {
      id: 'ratos',
      title: 'Desratização',
      shortTitle: 'Ratos',
      description: 'Controle de roedores com iscas atrativas e monitoramento constante para sua segurança.',
      icon: ShieldCheck,
      imageUrl: 'https://picsum.photos/seed/pest-control-rodents/800/800',
      items: ['Ratazanas', 'Ratos de Telhado', 'Camundongos'],
      process: 'Instalação de porta-iscas seguros e monitoramento para garantir a eliminação completa da colônia. Utilizamos iscas parafinadas e granuladas de alta palatabilidade.'
    },
    {
      id: 'cupins',
      title: 'Descupinização',
      shortTitle: 'Cupins',
      description: 'Tratamento preventivo e curativo contra cupins de solo e de madeira seca.',
      icon: Leaf,
      imageUrl: 'https://picsum.photos/seed/pest-control-termites/800/800',
      items: ['Cupins de Solo', 'Cupins de Madeira', 'Brocas'],
      process: 'Barreira química no solo e tratamento localizado em madeiras para proteção total do patrimônio. Utilizamos produtos com efeito transferência para atingir a rainha.'
    },
    {
      id: 'sanitizacao',
      title: 'Sanitização de Ambientes',
      shortTitle: 'Sanitização',
      description: 'Eliminação profunda de agentes patogênicos para um ar mais puro e superfícies seguras.',
      icon: Stethoscope,
      imageUrl: 'https://picsum.photos/seed/sanitization/800/800',
      items: ['Vírus e Bactérias', 'Fungos e Mofos', 'Ácaros e Alérgenos'],
      process: 'A sanitização é realizada através da nebulização a frio de um desinfetante de alto nível. O produto forma uma névoa que atinge todas as superfícies e frestas, inativando microrganismos nocivos.'
    },
    {
      id: 'agua',
      title: 'Limpeza de Caixas d\'água',
      shortTitle: 'Caixas d\'água',
      description: 'Higienização completa de reservatórios de água potável para garantir sua saúde.',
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
          <AnimatePresence mode="wait">
            <motion.div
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
            </motion.div>
          </AnimatePresence>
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
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs">Metodologia</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-3">Como Funciona Nosso Processo</h2>
          </div>
          <p className="text-slate-500 max-w-sm">Garantimos a máxima eficiência através de um método rigoroso e comprovado.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 relative">
          <div className="hidden lg:block absolute top-12 left-0 w-full h-px bg-slate-100 -z-10"></div>
          {steps.map((step, idx) => (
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
            <div className="text-4xl lg:text-5xl font-black text-emerald-500 mb-1">15+</div>
            <div className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">Anos de Experiência</div>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:gap-8 order-1 lg:order-2">
          <div>
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs">Sobre Nós</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-3 mb-6">Segurança e Responsabilidade Ambiental</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              A Equilibrio Ambiental nasceu com o propósito de transformar o setor de controle de pragas. Acreditamos que a saúde do seu ambiente não deve vir às custas do planeta.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: <ShieldCheck className="text-emerald-500" />, title: 'Equipe Técnica', desc: 'Profissionais certificados.' },
              { icon: <Leaf className="text-emerald-500" />, title: 'Eco-Consciência', desc: 'Produtos biodegradáveis.' },
              { icon: <Clock className="text-emerald-500" />, title: 'Agilidade', desc: 'Atendimento rápido.' },
              { icon: <ThumbsUp className="text-emerald-500" />, title: 'Garantia', desc: 'Satisfação total.' }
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

          <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold self-start hover:bg-slate-800 transition-colors">
            Conheça Nossa História
          </button>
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
              href="https://www.instagram.com/equilibrio_ambiental_jp_/?__pwa=1#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Serviços</h4>
          <ul className="space-y-4 text-sm">
            {['Controle de Insetos', 'Desratização', 'Descupinização', 'Sanitização', 'Limpeza de Caixas d\'água'].map(item => (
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
        <p>© 2024 Equilíbrio Ambiental. Todos os direitos reservados.</p>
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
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
    } catch (error: any) {
      // Log the full error for debugging
      console.error('Error submitting lead:', error);
      
      // Extract as much info as possible
      const errorData = {
        message: error?.message || 'Unknown error',
        details: error?.details || null,
        hint: error?.hint || null,
        code: error?.code || null,
      };
      
      console.log('Detailed error info:', errorData);
      
      const errorMessage = error?.message || 'Ocorreu um erro ao enviar sua solicitação. Por favor, tente novamente.';
      alert(errorMessage);
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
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

const ServiceDetailModal = ({ isOpen, onClose, service }: { isOpen: boolean, onClose: () => void, service: any }) => {
  if (!service) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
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
                  <p className="text-slate-600 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-100">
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const openDetail = (service: any) => {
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
      <CTA onOpenModal={() => setIsModalOpen(true)} />
      <Footer />
      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <ServiceDetailModal 
        isOpen={isDetailOpen} 
        onClose={() => setIsDetailOpen(false)} 
        service={selectedService} 
      />
    </main>
  );
}
