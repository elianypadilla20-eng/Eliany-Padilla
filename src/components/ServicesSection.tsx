import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, PRINT_ZONES, PrintZoneSpec } from '../data/studioData';

interface ServicesSectionProps {
  onSelectQuotePreset: (presetText: string) => void;
}

const SIZES: Array<'S' | 'M' | 'L' | 'XL' | 'XXL'> = ['S', 'M', 'L', 'XL', 'XXL'];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectQuotePreset,
}) => {
  const [selectedZoneId, setSelectedZoneId] =
    useState<PrintZoneSpec['id']>('back-full');
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L' | 'XL' | 'XXL'>('L');

  const activeZone =
    PRINT_ZONES.find((z) => z.id === selectedZoneId) || PRINT_ZONES[2];

  const handleQuoteSpec = () => {
    const dim = activeZone.dimensionsBySize[selectedSize];
    onSelectQuotePreset(
      `Solicitud para ubicación "${activeZone.label}" en talla base ${selectedSize} (${dim}).`
    );
  };

  return (
    <section
      id="servicios"
      className="bg-[#160826] text-white border-b border-[#3B1D5E] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#3B1D5E]">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#F472B6] uppercase">
              Servicios especializados
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Del concepto creativo al archivo listo para prensa.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-purple-200/80">
            Cada servicio está estructurado para resolver tanto la estética de
            tu prenda como las exigencias reales de impresión DTF y textil.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid for the 6 Core Services */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {SERVICES.map((service, idx) => {
            const spanClass =
              idx < 2 ? 'lg:col-span-6' : 'lg:col-span-3 md:col-span-1';

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${spanClass} flex flex-col justify-between rounded-xl border p-6 sm:p-7 transition-colors duration-150 ${
                  service.highlighted
                    ? 'bg-[#210E38] border-[#4C267A] hover:border-[#F472B6]'
                    : 'bg-[#1B0A2E] border-[#3B1D5E] hover:border-[#6D28D9]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm font-medium text-[#F472B6] tabular-nums">
                      {service.number}.
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectQuotePreset(
                          `Cotización de servicio: ${service.title}.`
                        )
                      }
                      aria-label={`Cotizar ${service.title}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-purple-200/80 hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Cotizar</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-purple-200/80">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#3B1D5E]">
                  <p className="text-xs text-white font-medium">
                    Entrega:{' '}
                    <span className="text-purple-200/75 font-normal">
                      {service.deliverable}
                    </span>
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive DTF Placement & Sizing Tool */}
        <div className="mt-12 rounded-xl border border-[#3B1D5E] bg-[#210E38] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#F472B6] uppercase">
                Guía interactiva de medidas DTF
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white [text-wrap:balance]">
                Calcula el área de impresión según ubicación y talla
              </h3>
              <p className="mt-2 text-sm text-purple-200/80 max-w-xl">
                Selecciona la zona de la camiseta y la talla de referencia para
                ver las dimensiones exactas que preparamos en tu arte final.
              </p>

              {/* Zone Selector */}
              <div className="mt-6">
                <span className="block text-xs font-medium text-purple-200/80 mb-2">
                  Ubicación en prenda
                </span>
                <div className="flex flex-wrap gap-2">
                  {PRINT_ZONES.map((zone) => (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZoneId(zone.id)}
                      className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedZoneId === zone.id
                          ? 'bg-[#DB2777] text-white'
                          : 'bg-[#2C1349] text-purple-100 border border-[#4C267A] hover:border-[#F472B6]'
                      }`}
                    >
                      {zone.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <span className="block text-xs font-medium text-purple-200/80 mb-2">
                  Talla de referencia
                </span>
                <div className="inline-flex items-center gap-1 rounded-lg bg-[#2C1349] p-1 border border-[#4C267A]">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[40px] min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors duration-150 cursor-pointer ${
                        selectedSize === size
                          ? 'bg-white text-[#160826]'
                          : 'text-purple-200 hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Readout */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#3B1D5E]">
                <div>
                  <span className="text-xs text-purple-200/80">
                    Medida recomendada ({activeZone.label} · Talla {selectedSize})
                  </span>
                  <p className="mt-1 font-mono text-2xl font-medium text-[#F472B6] tabular-nums">
                    {activeZone.dimensionsBySize[selectedSize]}
                  </p>
                </div>
                <div className="flex flex-col justify-between">
                  <p className="text-xs leading-relaxed text-purple-200/80">
                    {activeZone.note}
                  </p>
                  <button
                    type="button"
                    onClick={handleQuoteSpec}
                    className="mt-3 self-start text-xs font-semibold text-white underline decoration-[#F472B6] underline-offset-4 hover:text-[#F472B6] transition-colors cursor-pointer"
                  >
                    Cotizar con esta especificación
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Schematic Preview */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-xl border border-[#3B1D5E] bg-[#160826] p-6">
              <div className="w-full flex items-center justify-between text-xs text-purple-200/80 mb-3">
                <span>{activeZone.placement}</span>
                <span className="font-mono text-white tabular-nums">
                  {selectedZoneId === 'back-full' ? 'Vista Trasera' : 'Vista Frontal'}
                </span>
              </div>

              <svg
                viewBox="0 0 260 250"
                className="w-full max-w-[260px] h-auto"
                role="img"
                aria-label={`Esquema de camiseta mostrando zona ${activeZone.label}`}
              >
                {/* T-shirt silhouette */}
                <path
                  d="M74 28 C84 38, 102 44, 130 44 C158 44, 176 38, 186 28 L236 56 L220 102 L192 92 L192 224 L68 224 L68 92 L40 102 L24 56 Z"
                  fill="#2A1247"
                  stroke="#5B2E91"
                  strokeWidth="2"
                />
                {/* Collar line */}
                <path
                  d="M86 30 C98 48, 162 48, 174 30"
                  fill="none"
                  stroke="#5B2E91"
                  strokeWidth="2"
                />

                {/* Highlight Zone */}
                {selectedZoneId === 'chest-left' && (
                  <g>
                    <rect
                      x="142"
                      y="76"
                      width="32"
                      height="32"
                      rx="2"
                      fill="#EC4899"
                      fillOpacity="0.26"
                      stroke="#F472B6"
                      strokeWidth="2"
                      strokeDasharray="4 2"
                    />
                    <text
                      x="158"
                      y="96"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="8"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      LOGO
                    </text>
                  </g>
                )}

                {selectedZoneId === 'chest-full' && (
                  <g>
                    <rect
                      x="88"
                      y="72"
                      width="84"
                      height="104"
                      rx="3"
                      fill="#EC4899"
                      fillOpacity="0.24"
                      stroke="#F472B6"
                      strokeWidth="2"
                      strokeDasharray="4 2"
                    />
                    <text
                      x="130"
                      y="128"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {activeZone.dimensionsBySize[selectedSize]}
                    </text>
                  </g>
                )}

                {selectedZoneId === 'back-full' && (
                  <g>
                    <rect
                      x="82"
                      y="62"
                      width="96"
                      height="128"
                      rx="3"
                      fill="#EC4899"
                      fillOpacity="0.26"
                      stroke="#F472B6"
                      strokeWidth="2"
                      strokeDasharray="4 2"
                    />
                    <text
                      x="130"
                      y="130"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {activeZone.dimensionsBySize[selectedSize]}
                    </text>
                  </g>
                )}

                {selectedZoneId === 'sleeve' && (
                  <g>
                    <rect
                      x="202"
                      y="64"
                      width="24"
                      height="24"
                      rx="2"
                      transform="rotate(20 214 76)"
                      fill="#EC4899"
                      fillOpacity="0.28"
                      stroke="#F472B6"
                      strokeWidth="2"
                      strokeDasharray="4 2"
                    />
                  </g>
                )}
              </svg>

              <p className="mt-3 font-mono text-[11px] text-purple-200/75 tabular-nums">
                Formato sugerido: PNG Transparente · 300 DPI
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
