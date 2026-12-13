import React from 'react';
import { motion } from 'motion/react';
import { ResilientImage } from './ResilientImage';

const STUDIO_PILLARS = [
  {
    title: '01. Criterio estético y comercial',
    text: 'Cada trazo, tipografía y composición se diseña pensando en cómo caerá sobre la prenda real y cómo comunicará tu marca.',
  },
  {
    title: '02. Precisión técnica para prensa',
    text: 'Entregamos archivos limpios en tamaño real, perfil de color calibrado y sin bordes fantasmas para impresión DTF y serigrafía.',
  },
  {
    title: '03. Comunicación directa sin rodeos',
    text: 'Te acompañamos desde el boceto inicial y los mockups 3D hasta el último ajuste antes de enviar a producción.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="nosotros"
      className="bg-white text-[#160826] border-b border-purple-100 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial Photo */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-xl overflow-hidden border border-purple-200/80 bg-[#FAF6FD] min-h-[300px] lg:min-h-[460px]"
          >
            <ResilientImage
              src="/src/assets/images/designer_studio_purple_1797122004967.jpg"
              alt="Diseñadora gráfica de Padilla Studio trabajando frente a su computadora en diseños de camisetas moradas y rosas"
              fallbackTitle="Estudio creativo Padilla Studio"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold tracking-wider text-[#DB2777] uppercase">
              Nosotros
            </p>

            <h2
              className="mt-3 font-display font-bold tracking-tight text-[#160826] leading-[1.08] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Un estudio creativo dedicado a convertir ideas en diseños que visten marcas.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#3B2654] max-w-xl">
              En <strong className="font-semibold text-[#160826]">PADILLA STUDIO</strong>{' '}
              combinamos dirección de arte gráfico con dominio técnico de
              estampado textil. No hacemos gráficos genéricos de archivo:
              diseñamos piezas pensadas exclusivamente para camisetas urbanas,
              equipaciones deportivas, colecciones comerciales y transferencias
              DTF de alto impacto.
            </p>

            <div className="mt-8 divide-y divide-purple-100 border-t border-b border-purple-100">
              {STUDIO_PILLARS.map((pillar) => (
                <div key={pillar.title} className="py-4">
                  <h3 className="font-display text-base font-bold text-[#160826]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#523A6E]">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
