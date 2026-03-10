import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Truck,
  TrendingUp,
  Target,
  Wallet,
  AlertCircle,
  CheckCircle2,
  Users,
  Coins
} from 'lucide-react';
import logo from './assets/logo_new.png';
import bgVideo from './assets/3052883-uhd_3840_2160_30fps.mp4';

const slides = [
  {
    id: 1,
    type: 'cover',
    title: 'CargoGO',
    subtitle: 'Conecta. Transporta. Entrega.',
    content: 'La revolución del transporte de mercancías bajo demanda.',
  },
  {
    id: 2,
    type: 'content',
    title: 'RESUMEN EJECUTIVO',
    icon: <Truck className="w-12 h-12 text-blue-500" />,
    items: [
      'Plataforma digital para transporte de mercancía con vehículos verificados.',
      'Sistema flexible de subasta: el usuario propone, el conductor acepta o contraoferta.',
      'Wallet prepago que garantiza cobro automático de comisiones.',
      'Transparencia, eficiencia y seguridad en cada trayecto.'
    ]
  },
  {
    id: 3,
    type: 'split',
    title: 'MISIÓN & VISIÓN',
    left: {
      title: 'Misión',
      content: 'Facilitar el transporte de mercancías mediante una plataforma tecnológica que conecte oferta y demanda de forma segura, flexible y transparente. Visibilidad directa para transportistas y usuarios.'
    },
    right: {
      title: 'Visión',
      content: 'Convertirse en la plataforma líder de transporte flexible bajo demanda en España y expandirse a nivel europeo y americano, digitalizando un sector tradicional.'
    }
  },
  {
    id: 4,
    type: 'list',
    title: 'PROBLEMA DEL MERCADO',
    icon: <AlertCircle className="w-12 h-12 text-red-500" />,
    items: [
      'Falta de transparencia en precios.',
      'Procesos informales (llamadas / WhatsApp).',
      'Ausencia de reputación estructurada.',
      'Riesgos en pagos y cumplimiento.',
      'Mercado altamente fragmentado.'
    ]
  },
  {
    id: 5,
    type: 'steps',
    title: 'SOLUCIÓN CARGOGO',
    steps: [
      'Publicación de envío A → B',
      'Propuesta de precio por el usuario',
      'Conductores aceptan o contraofertan',
      'Elección del conductor por el usuario',
      'Seguimiento en tiempo real',
      'Calificación bidireccional',
      'Comisión automática del 15%'
    ]
  },
  {
    id: 6,
    type: 'grid',
    title: 'MERCADO OBJETIVO',
    icon: <Users className="w-12 h-12 text-blue-500" />,
    items: [
      { name: 'Particulares', desc: 'Mudanzas y envíos ocasionales' },
      { name: 'PYMES', desc: 'Logística diaria y suministros' },
      { name: 'E-commerce', desc: 'Entregas de última milla' },
      { name: 'Autónomos', desc: 'Transporte profesional' },
      { name: 'Empresas con flota ociosa', desc: 'Optimización de recursos' }
    ]
  },
  {
    id: 7,
    type: 'security',
    title: 'SEGURIDAD Y CONFIANZA',
    icon: <ShieldCheck className="w-12 h-12 text-green-500" />,
    requirements: [
      'Licencia de conducir vigente',
      'DNI/NIE validado',
      'Seguro de mercancía',
      'Documentación del vehículo',
      'Sistema de reputación visible'
    ]
  },
  {
    id: 8,
    type: 'wallet',
    title: 'MODELO DE NEGOCIO',
    icon: <Wallet className="w-12 h-12 text-yellow-500" />,
    commission: '15% por servicio',
    advantages: [
      'Comisión asegurada vía Prepago',
      'Flujo de caja positivo',
      'Escalable y bajo riesgo',
      'Descuento automático al finalizar'
    ]
  },
  {
    id: 9,
    type: 'financial',
    title: 'PROYECCIONES FINANCIERAS',
    icon: <TrendingUp className="w-12 h-12 text-blue-500" />,
    data: [
      { year: 'Año 1', services: '500/mes', volume: '720k €', revenue: '108k €' },
      { year: 'Año 2', services: '1.500/mes', volume: '2.1M €', revenue: '324k €' },
      { year: 'Año 3', services: '5.000/mes', volume: '7.2M €', revenue: '1.08M €' }
    ]
  },
  {
    id: 10,
    type: 'investment',
    title: 'NECESIDAD DE INVERSIÓN',
    target: '250.000€',
    valuation: '1.2M€ pre-money',
    distribution: [
      { label: 'Desarrollo tecnológico', value: '40%' },
      { label: 'Marketing y captación', value: '35%' },
      { label: 'Operaciones', value: '15%' },
      { label: 'Legal/Admin', value: '10%' }
    ]
  }
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-[#030712] text-white font-sans overflow-hidden flex flex-col items-center justify-center p-8 relative">
      {/* Background Video (Only on cover) */}
      {currentSlide === 0 && (
        <div className="absolute inset-0 z-0 transition-opacity duration-1000">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          >
            <source src={bgVideo} type="video/mp4" />
          </video>
          {/* Gradients and Overlays to ensure contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-transparent to-[#030712]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-transparent to-[#030712]" />
          <div className="absolute inset-0 bg-[#030712]/40" />
        </div>
      )}

      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-[20%] right-[15%] w-[30%] h-[30%] bg-indigo-600/5 rounded-full blur-[100px]" />
      </div>

      {/* Header / Logo with Enhanced Visibility Container */}
      <div className="absolute top-8 left-8 flex items-center gap-4 z-20">
        <div className="bg-white/10 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <img src={logo} alt="CargoGO Logo" className="h-12 w-auto object-contain brightness-125 contrast-125" />
        </div>
      </div>

      {/* Page Indicator (Right) */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentSlide
                ? 'bg-blue-500 scale-125 ring-4 ring-blue-500/20'
                : 'bg-slate-700 hover:bg-slate-500'
              }`}
          />
        ))}
      </div>

      {/* Slide Content */}
      <main className="w-full max-w-6xl z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full flex flex-col items-center"
          >
            {slide.type === 'cover' && (
              <div className="text-center space-y-8">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-blue-500/20 blur-[60px] rounded-full scale-150" />
                  <img 
                    src={logo} 
                    alt="CargoGO Logo" 
                    className="relative mx-auto h-40 w-auto mb-12 drop-shadow-[0_15px_35px_rgba(59,130,246,0.4)] animate-fade-in brightness-110" 
                  />
                </div>
                <div className="h-1.5 w-32 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)]" />
                <p className="text-2xl text-slate-300 max-w-3xl mx-auto font-medium leading-relaxed">
                  {slide.content}
                </p>
              </div>
            )}

            {slide.type === 'content' && (
              <div className="w-full space-y-10">
                <div className="flex items-center gap-6">
                  {slide.icon}
                  <h2 className="text-5xl font-bold border-b-4 border-blue-500 pb-2 inline-block">
                    {slide.title}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {slide.items.map((item, i) => (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={i}
                      className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/80 transition-colors"
                    >
                      <div className="flex gap-4">
                        <CheckCircle2 className="w-8 h-8 text-blue-500 shrink-0" />
                        <p className="text-2xl leading-relaxed text-slate-200">{item}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {slide.type === 'split' && (
              <div className="w-full space-y-12">
                <h2 className="text-5xl font-bold text-center mb-12">{slide.title}</h2>
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="bg-slate-800/40 p-10 rounded-3xl border border-blue-500/20 relative group">
                    <Target className="w-16 h-16 text-blue-500 mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-3xl font-bold mb-4">{slide.left.title}</h3>
                    <p className="text-xl text-slate-300 leading-relaxed">{slide.left.content}</p>
                  </div>
                  <div className="bg-slate-800/40 p-10 rounded-3xl border border-blue-400/20 relative group">
                    <TrendingUp className="w-16 h-16 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-3xl font-bold mb-4">{slide.right.title}</h3>
                    <p className="text-xl text-slate-300 leading-relaxed">{slide.right.content}</p>
                  </div>
                </div>
              </div>
            )}

            {slide.type === 'list' && (
              <div className="w-full max-w-4xl space-y-10">
                <div className="flex items-center gap-6 justify-center text-center">
                  <h2 className="text-5xl font-bold text-red-400">{slide.title}</h2>
                </div>
                <div className="flex flex-col gap-4">
                  {slide.items.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-6 bg-red-500/10 p-6 rounded-xl border-l-8 border-red-500"
                    >
                      <span className="text-4xl font-black text-red-500/40">{i + 1}</span>
                      <p className="text-2xl font-medium text-slate-100">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {slide.type === 'steps' && (
              <div className="w-full space-y-10">
                <h2 className="text-5xl font-bold text-center">{slide.title}</h2>
                <div className="grid md:grid-cols-7 gap-4">
                  {slide.steps.map((step, i) => (
                    <div key={i} className="flex flex-col items-center text-center group">
                      <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4 ring-8 ring-blue-600/10 group-hover:scale-110 transition-transform">
                        {i + 1}
                      </div>
                      <p className="text-sm font-semibold text-slate-300">{step}</p>
                      {i < slide.steps.length - 1 && (
                        <div className="hidden md:block absolute w-px h-8 bg-blue-600/20 mt-20" />
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-12 p-8 bg-blue-600/10 rounded-2xl border border-blue-500/20 text-center">
                  <p className="text-3xl font-bold text-blue-400">Comisión del 15% AUTOMÁTICA</p>
                </div>
              </div>
            )}

            {slide.type === 'grid' && (
              <div className="w-full space-y-12">
                <h2 className="text-5xl font-bold text-center">{slide.title}</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                  {slide.items.map((item, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ y: -10 }}
                      className="bg-slate-800/60 p-8 rounded-3xl text-center border border-slate-700"
                    >
                      <div className="w-16 h-16 bg-blue-500/20 rounded-2xl mx-auto flex items-center justify-center mb-6">
                        <Users className="text-blue-500" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
                      <p className="text-slate-400">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {slide.type === 'security' && (
              <div className="w-full max-w-4xl space-y-12">
                <h2 className="text-5xl font-bold text-center text-green-400">{slide.title}</h2>
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="grid gap-4">
                    {slide.requirements.map((req, i) => (
                      <div key={i} className="flex items-center gap-4 bg-slate-800 p-4 rounded-xl border border-green-500/30">
                        <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                        <span className="text-xl">{req}</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-green-500/10 p-8 rounded-3xl border border-green-500/20 flex flex-col items-center justify-center text-center">
                    <ShieldCheck className="w-32 h-32 text-green-500 mb-6 animate-pulse" />
                    <p className="text-2xl font-bold">Conductores 100% Verificados</p>
                  </div>
                </div>
              </div>
            )}

            {slide.type === 'wallet' && (
              <div className="w-full space-y-12">
                <h2 className="text-5xl font-bold text-center">{slide.title}</h2>
                <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
                  <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/5 p-12 rounded-[3rem] border-2 border-yellow-500/30 text-center max-w-md w-full">
                    <Wallet className="w-24 h-24 text-yellow-500 mx-auto mb-6" />
                    <h3 className="text-3xl font-bold mb-4">Wallet Prepago</h3>
                    <p className="text-5xl font-black text-yellow-500">{slide.commission}</p>
                  </div>
                  <div className="grid gap-4 w-full max-w-lg">
                    {slide.advantages.map((adv, i) => (
                      <div key={i} className="flex items-center gap-4 bg-slate-800/80 p-6 rounded-2xl border border-slate-700">
                        <Coins className="text-yellow-500 shrink-0" />
                        <span className="text-xl font-medium">{adv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {slide.type === 'financial' && (
              <div className="w-full space-y-12">
                <h2 className="text-5xl font-bold text-center mb-12">{slide.title}</h2>
                <div className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-800/40 backdrop-blur-md">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-700/50">
                        <th className="p-8 text-2xl">Periodo</th>
                        <th className="p-8 text-2xl">Métricas</th>
                        <th className="p-8 text-2xl">Volumen Transaccionado</th>
                        <th className="p-8 text-2xl text-blue-400">Ingresos (15%)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {slide.data.map((row, i) => (
                        <tr key={i} className="border-t border-slate-700 hover:bg-slate-700/20 transition-colors">
                          <td className="p-8 text-2xl font-bold">{row.year}</td>
                          <td className="p-8 text-xl text-slate-300">{row.services}</td>
                          <td className="p-8 text-xl text-slate-300">{row.volume}</td>
                          <td className="p-8 text-3xl font-black text-blue-400">{row.revenue}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {slide.type === 'investment' && (
              <div className="w-full space-y-12">
                <h2 className="text-5xl font-bold text-center text-blue-400">{slide.title}</h2>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-8">
                    <div className="bg-blue-600 p-10 rounded-3xl shadow-2xl shadow-blue-600/20">
                      <p className="text-xl opacity-80 mb-2 uppercase tracking-widest font-bold">Capital Buscado</p>
                      <p className="text-7xl font-black">{slide.target}</p>
                    </div>
                    <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700">
                      <p className="text-sm opacity-60 mb-1 uppercase">Valoración Pre-Money</p>
                      <p className="text-3xl font-bold text-slate-200">{slide.valuation}</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold mb-6">Distribución de Fondos</h3>
                    {slide.distribution.map((item, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex justify-between font-bold">
                          <span>{item.label}</span>
                          <span className="text-blue-400">{item.value}</span>
                        </div>
                        <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: item.value }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            className="h-full bg-blue-500 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Controls */}
      <div className="fixed bottom-8 flex gap-6 z-20">
        <button
          onClick={prevSlide}
          className={`p-6 bg-slate-800 rounded-full border border-slate-700 hover:bg-slate-700 transition-all ${currentSlide === 0 ? 'opacity-30 cursor-not-allowed' : 'opacity-100 hover:scale-110 active:scale-95'
            }`}
          disabled={currentSlide === 0}
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <div className="flex items-center px-8 bg-slate-800 rounded-full border border-slate-700 text-2xl font-mono">
          <span className="text-blue-500 font-bold">{currentSlide + 1}</span>
          <span className="mx-2 opacity-30">/</span>
          <span className="opacity-50">{slides.length}</span>
        </div>
        <button
          onClick={nextSlide}
          className={`p-6 bg-blue-600 rounded-full hover:bg-blue-500 transition-all ${currentSlide === slides.length - 1 ? 'opacity-30 cursor-not-allowed' : 'opacity-100 hover:scale-110 active:scale-95 shadow-lg shadow-blue-500/20'
            }`}
          disabled={currentSlide === slides.length - 1}
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>

      {/* Footer Text */}
      <div className="absolute bottom-4 right-8 text-slate-600 text-xs font-medium uppercase tracking-widest">
        CargoGO Private Presentation © 2024
      </div>
    </div>
  );
}

export default App;
