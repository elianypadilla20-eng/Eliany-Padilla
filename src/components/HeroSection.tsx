import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { StudioLogo } from './StudioLogo';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onQuoteClick: () => void;
}

const STUDIO_SPECS = [
  { label: 'Resolución técnica', value: '300 DPI · Escala 1:1' },
  { label: 'Especialidad', value: 'DTF · Serigrafía · Sublimación' },
  { label: 'Visualización', value: 'Mockups frente y espalda' },
  { label: 'Escalado textil', value: 'Adaptación S a XXL' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onQuoteClick }) => {
  return (
    <section
      id="inicio"
      className="relative bg-[#160826] text-white border-b border-[#3B1D5E] overflow-hidden"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <StudioLogo size="lg" className="mb-8" />

              <p className="text-xs font-semibold tracking-wider text-[#F472B6] uppercase mb-4">
                Diseño gráfico · Personalización textil · Arte DTF
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.02] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4.25rem)' }}
              >
                DISEÑO QUE SE{' '}
                <span className="text-[#F472B6]">LLEVA PUESTO</span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-purple-100/85">
                Convertimos tus ideas en camisetas personalizadas, indumentaria
                deportiva y artes DTF de alta definición listos para impresión.
                Estética de agencia, precisión técnica para taller.
              </p>
            </div>

            {/* Action Hierarchy */}
            <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onQuoteClick}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md bg-[#DB2777] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#BE185D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#160826]"
              >
                <span>Cotizar ahora</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#portafolio"
                className="inline-flex items-center justify-center min-h-[44px] rounded-md border border-[#5B2E91] bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
              >
                Ver portafolio
              </a>

              <a
                href="#servicios"
                className="inline-flex items-center justify-center min-h-[44px] px-3 py-3 text-sm font-semibold text-purple-200 underline decoration-[#5B2E91] underline-offset-4 transition-colors duration-150 hover:text-[#F472B6] hover:decoration-[#F472B6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded-md"
              >
                Nuestros servicios
              </a>
            </div>
          </motion.div>

          {/* Right Dominant Visual Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-xl overflow-hidden border border-[#3B1D5E] bg-[#210E38] min-h-[320px] sm:min-h-[420px] lg:min-h-[480px]"
          >
            <ResilientImage
              src="/src/assets/images/hero_purple_pink_tee_1797122002024.jpg"
              alt="Camiseta oversize blanca y morada con estampado gráfico rosa diseñado por Padilla Studio"
              fallbackTitle="Camiseta morada y blanca con estampado rosa"
              priority
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160826]/90 via-[#160826]/20 to-transparent"
            />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#F472B6] tracking-wide">
                  ESPALDA COMPLETA · 32 × 42 CM
                </p>
                <p className="mt-1 font-display text-base sm:text-lg font-bold text-white">
                  Gráfica Streetwear Morado & Rosa
                </p>
              </div>
              <span className="hidden sm:inline-block font-mono text-xs text-purple-200 tabular-nums whitespace-nowrap">
                300 DPI · DTF
              </span>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Technical Specs Strip */}
        <div className="mt-10 pt-8 border-t border-[#3B1D5E] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STUDIO_SPECS.map((spec) => (
            <div key={spec.label} className="flex flex-col">
              <span className="text-xs font-medium text-purple-200/75">
                {spec.label}
              </span>
              <span className="mt-1 font-display text-base font-semibold text-white tabular-nums">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
