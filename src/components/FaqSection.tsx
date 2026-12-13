import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/studioData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="bg-white text-[#160826] border-b border-purple-100 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Header */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#DB2777] uppercase">
              Preguntas frecuentes
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-tight text-[#160826] leading-[1.08] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Dudas comunes sobre formatos, medidas y DTF.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#523A6E] max-w-md">
              Resolvemos los aspectos técnicos más importantes antes de iniciar
              tu diseño o preparar tus archivos de impresión.
            </p>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 divide-y divide-purple-100 border-t border-b border-purple-100">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB2777] rounded-sm"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#160826]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#6B4E8A] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#DB2777]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`${item.id}-panel`}
                      className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[#523A6E]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
