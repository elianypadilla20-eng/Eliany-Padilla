import React from 'react';
import { StudioLogo } from './StudioLogo';
import { ContactConfig } from './ContactSection';

interface FooterProps {
  contactConfig: ContactConfig;
}

export const Footer: React.FC<FooterProps> = ({ contactConfig }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#160826] text-purple-200/75 py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#3B1D5E]">
          <StudioLogo size="md" showTagline />

          <nav
            aria-label="Navegación de pie de página"
            className="flex flex-wrap items-center gap-6 text-sm"
          >
            <a href="#inicio" className="hover:text-white transition-colors">
              Inicio
            </a>
            <a href="#nosotros" className="hover:text-white transition-colors">
              Nosotros
            </a>
            <a href="#servicios" className="hover:text-white transition-colors">
              Servicios
            </a>
            <a href="#portafolio" className="hover:text-white transition-colors">
              Portafolio
            </a>
            <a href="#proceso" className="hover:text-white transition-colors">
              Proceso
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
            <a href="#contacto" className="hover:text-white transition-colors">
              Contacto
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-purple-300/60">
          <p>© {year} PADILLA STUDIO. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Diseño gráfico · Personalización textil · Arte DTF</span>
            {contactConfig.email && (
              <>
                <span aria-hidden="true">·</span>
                <a
                  href={`mailto:${contactConfig.email}`}
                  className="text-purple-200 hover:text-white transition-colors"
                >
                  {contactConfig.email}
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
