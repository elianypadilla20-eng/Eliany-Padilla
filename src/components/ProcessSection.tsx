import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/studioData';

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="proceso"
      className="bg-[#160826] text-white border-b border-[#3B1D5E] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#3B1D5E]">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#F472B6] uppercase">
              Proceso de trabajo
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Cuatro pasos claros desde tu idea hasta el arte final.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-purple-200/80">
            Un flujo ordenado para que valides visualmente cada detalle antes de
            imprimir una sola prenda.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col justify-between rounded-xl border border-[#3B1D5E] bg-[#210E38] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-[#F472B6] tabular-nums">
                    {item.step}
                  </span>
                  <span className="h-[1px] flex-1 ml-4 bg-[#3B1D5E]" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-purple-200/80">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#3B1D5E]">
                <p className="text-xs font-medium text-white">
                  Resultado:{' '}
                  <span className="text-purple-200/75 font-normal">
                    {item.output}
                  </span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
