import React from 'react';
import { CLINIC_CONTACT } from '../data/clinicData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-hairline bg-canvas py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base font-bold tracking-tight text-ink">
              {CLINIC_CONTACT.doctorName}
            </p>
            <p className="mt-1 text-xs text-muted-ink">
              {CLINIC_CONTACT.specialtyLine}
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-muted-ink"
          >
            <a href="#inicio" className="hover:text-ink transition-colors whitespace-nowrap">
              Início
            </a>
            <a href="#servicos" className="hover:text-ink transition-colors whitespace-nowrap">
              Serviços
            </a>
            <a href="#sobre" className="hover:text-ink transition-colors whitespace-nowrap">
              Sobre
            </a>
            <a href="#artigos" className="hover:text-ink transition-colors whitespace-nowrap">
              Artigos
            </a>
            <a href="#contato" className="hover:text-ink transition-colors whitespace-nowrap">
              Contato
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-hairline pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-subtle-ink">
          <p>
            © {new Date().getFullYear()} {CLINIC_CONTACT.doctorName} · Consultório Odontológico. Todos os direitos reservados.
          </p>
          <p className="tabular-figures">
            {CLINIC_CONTACT.address} · Tel: {CLINIC_CONTACT.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
};
