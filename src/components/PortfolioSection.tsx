import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Expand, ArrowRight } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  onSelectQuotePreset: (presetText: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectQuotePreset,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>('Todos');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    activeCategory === 'Todos'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    if (selectedItem) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedItem]);

  return (
    <section
      id="portafolio"
      className="bg-[#FAF6FD] text-[#160826] border-b border-purple-200/70 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-purple-200/80">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#DB2777] uppercase">
              Portafolio seleccionado
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-tight text-[#160826] leading-[1.08] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Prendas, estampados y mockups listos para producción.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar portafolio por categoría"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-white p-1 border border-purple-200/80"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#160826] text-white shadow-xs'
                      : 'text-[#523A6E] hover:text-[#160826]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const isLeadCard =
                activeCategory === 'Todos' && idx === 0 && item.featured;

              return (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className={`group flex flex-col rounded-xl overflow-hidden border border-purple-200/80 bg-white transition-colors duration-150 hover:border-[#DB2777] ${
                    isLeadCard ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="relative w-full overflow-hidden bg-[#160826] aspect-[4/3] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB2777]"
                    aria-label={`Ampliar proyecto: ${item.title}`}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160826]/85 via-[#160826]/15 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-95"
                    />
                    <span className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#160826]/80 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                      <div className="flex items-center gap-2 text-xs text-purple-100">
                        <span className="text-[#F472B6] font-semibold">
                          {item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {item.dimensions}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold tracking-tight text-white">
                        {item.title}
                      </h3>
                    </div>
                  </button>

                  <div className="flex flex-col justify-between flex-1 p-5 bg-white">
                    <p className="text-sm leading-relaxed text-[#4A3264]">
                      {item.description}
                    </p>
                    <div className="mt-4 pt-3 border-t border-purple-100 flex items-center justify-between gap-3 text-xs text-[#6B4E8A]">
                      <span className="truncate">{item.technique}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="font-semibold text-[#160826] hover:text-[#DB2777] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Ver detalle
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#160826]/90 p-4 sm:p-6 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-xl border border-[#3B1D5E] bg-[#1E0B33] text-white"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Cerrar vista ampliada"
                className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#160826]/85 border border-[#4C267A] text-white hover:border-[#F472B6] hover:text-[#F472B6] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 bg-[#160826] flex items-center justify-center">
                  <ResilientImage
                    src={selectedItem.image}
                    alt={selectedItem.alt}
                    fallbackTitle={selectedItem.title}
                    className="w-full h-full max-h-[65vh] object-cover"
                  />
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-purple-200/80">
                      <span className="font-semibold text-[#F472B6]">
                        {selectedItem.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>PADILLA STUDIO</span>
                    </div>

                    <h3
                      id="lightbox-title"
                      className="mt-3 font-display text-2xl font-bold text-white"
                    >
                      {selectedItem.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-purple-100/85">
                      {selectedItem.description}
                    </p>

                    <dl className="mt-6 space-y-3 border-t border-[#3B1D5E] pt-5 text-sm">
                      <div>
                        <dt className="text-xs text-purple-300/70">Técnica aplicada</dt>
                        <dd className="mt-0.5 font-medium text-white">
                          {selectedItem.technique}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-purple-300/70">Dimensiones de arte</dt>
                        <dd className="mt-0.5 font-mono text-white tabular-nums">
                          {selectedItem.dimensions}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-purple-300/70">Resolución</dt>
                        <dd className="mt-0.5 font-mono text-white tabular-nums">
                          {selectedItem.resolution}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-purple-300/70">Formatos entregados</dt>
                        <dd className="mt-0.5 text-purple-100">
                          {selectedItem.formats}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#3B1D5E]">
                    <button
                      type="button"
                      onClick={() => {
                        const title = selectedItem.title;
                        setSelectedItem(null);
                        onSelectQuotePreset(
                          `Me interesa un proyecto similar a "${title}".`
                        );
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md bg-[#DB2777] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BE185D] transition-colors cursor-pointer"
                    >
                      <span>Cotizar proyecto similar</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
