import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlignCenter,
  ArrowUpRight,
  Ear,
  Layers,
  ScanLine,
  ShieldPlus,
  Sparkles,
  Sun,
} from 'lucide-react';
import clinicImplantologyImg from '../assets/images/clinic_implantology_lab_1797421511161.jpg';
import dentalAestheticsImg from '../assets/images/dental_aesthetics_detail_1797421514782.jpg';
import { SERVICE_CATEGORIES, SERVICES } from '../data/clinicData';
import type { ServiceCategory, ServiceItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceAndContact: (serviceTitle: string) => void;
}

const ICON_MAP: Record<ServiceItem['iconName'], React.ReactNode> = {
  scan: <ScanLine className="h-5 w-5 text-gold-ink" strokeWidth={1.65} />,
  layers: <Layers className="h-5 w-5 text-gold-ink" strokeWidth={1.65} />,
  sparkles: <Sparkles className="h-5 w-5 text-gold-ink" strokeWidth={1.65} />,
  shield: <ShieldPlus className="h-5 w-5 text-gold-ink" strokeWidth={1.65} />,
  align: <AlignCenter className="h-5 w-5 text-gold-ink" strokeWidth={1.65} />,
  sun: <Sun className="h-5 w-5 text-gold-ink" strokeWidth={1.65} />,
  ear: <Ear className="h-5 w-5 text-gold-ink" strokeWidth={1.65} />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceAndContact,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todas');

  const filteredServices =
    activeCategory === 'todas'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="servicos"
      className="border-b border-hairline bg-surface-subtle py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-gold-ink">
              Especialidades Clínicas
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-ink text-balance">
              Reabilitação oral, cirurgia e estética facial sob um único critério técnico.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-muted-ink">
              Cada plano terapêutico é estruturado a partir de exames de imagem,
              análise oclusal e escuta clínica, integrando função mastigatória e
              harmonia estética de longo prazo.
            </p>
          </div>
        </motion.div>

        {/* Destaque Visual Assimétrico (Bento Showcase) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 overflow-hidden rounded-xl border border-hairline bg-surface shadow-card-subtle">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <ResilientImage
                src={clinicImplantologyImg}
                alt="Sala cirúrgica com scanner intraoral e planejamento 3D para implantes dentários"
                fallbackTitle="Implantodontia Digital e Cirurgia Guiada"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-hairline p-5 sm:p-6">
              <div>
                <p className="text-xs font-medium text-gold-ink">
                  Planejamento Cirúrgico 3D · Alta Previsibilidade
                </p>
                <h3 className="mt-1 text-base font-semibold text-ink">
                  Implantodontia guiada e cirurgias de alta e baixa complexidade
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectServiceAndContact('Implantes Dentários Guiados')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-gold-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Entrar em contato</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 overflow-hidden rounded-xl border border-hairline bg-surface shadow-card-subtle flex flex-col">
            <div className="aspect-[4/3] w-full overflow-hidden flex-1">
              <ResilientImage
                src={dentalAestheticsImg}
                alt="Coroas cerâmicas artesanais e instrumentais de precisão odontológica"
                fallbackTitle="Próteses Dentárias e Estética Dental"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            <div className="border-t border-hairline p-5 sm:p-6">
              <p className="text-xs font-medium text-gold-ink">
                Cerâmicas Puras · Adaptação Micrométrica
              </p>
              <h3 className="mt-1 text-base font-semibold text-ink">
                Próteses dentárias com anatomia e translucidez natural
              </h3>
            </div>
          </div>
        </motion.div>

        {/* Controles Interativos de Filtro por Categoria */}
        <div
          role="group"
          aria-label="Filtrar especialidades"
          className="mt-14 flex flex-wrap items-center gap-2 border-b border-hairline pb-5"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))] ${
                  isActive
                    ? 'bg-cta text-cta-ink shadow-gold-glow'
                    : 'border border-hairline bg-surface text-muted-ink hover:border-gold-hairline hover:text-ink'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Grid de Cards de Serviços */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, index) => {
            const isFullWidthTail =
              filteredServices.length % 3 === 1 &&
              index === filteredServices.length - 1;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.06, 0.24),
                  ease: 'easeOut',
                }}
                className={`group flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 sm:p-7 shadow-card-subtle transition-all duration-200 hover:-translate-y-1 hover:border-gold-hairline hover:shadow-card-elegant ${
                  isFullWidthTail ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-gold-hairline bg-gold-soft">
                    {ICON_MAP[service.iconName]}
                  </div>
                  <span className="text-xs font-semibold tracking-wider text-subtle-ink tabular-figures">
                    {service.number} · {service.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-6 text-lg sm:text-xl font-bold tracking-tight text-ink">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                  {service.summary}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-subtle-ink">
                  {service.clinicalDetail}
                </p>
              </div>

              <div className="mt-6 border-t border-hairline pt-4">
                <p className="text-xs text-subtle-ink">{service.indication}</p>

                <button
                  type="button"
                  onClick={() => onSelectServiceAndContact(service.title)}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-ink transition-colors group-hover:text-gold-ink whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))] rounded-sm"
                >
                  <span>Entrar em contato</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </button>
              </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
