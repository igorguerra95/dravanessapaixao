import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight, ShieldCheck } from 'lucide-react';
import heroSuiteImg from '../assets/images/hero_dental_suite_1797421511653.jpg';
import { CLINIC_CONTACT, HERO_METRICS } from '../data/clinicData';
import { CountUpMetric } from './CountUpMetric';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onContactClick: () => void;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut' as const,
    },
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  return (
    <section
      id="inicio"
      className="relative border-b border-hairline bg-grain-subtle pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Posicionamento Institucional e Headline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Credencial CRO Arquitetônica */}
              <motion.div variants={itemVariants} className="mb-7 inline-flex items-center gap-2.5 border border-gold-hairline bg-gold-soft px-3.5 py-1.5 rounded-md">
                <ShieldCheck className="h-4 w-4 text-gold-ink shrink-0" strokeWidth={1.75} />
                <span className="text-xs font-semibold tracking-tight text-gold-ink">
                  {CLINIC_CONTACT.croBadge}
                </span>
              </motion.div>

              {/* Headline Display com tracking negativo e clamp fluido */}
              <motion.h1
                variants={itemVariants}
                className="text-[clamp(2.5rem,5.2vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink text-balance"
              >
                Precisão cirúrgica que preserva sua essência.
              </motion.h1>

              {/* Subheadline formal e de alta conversão */}
              <motion.p
                variants={itemVariants}
                className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-muted-ink"
              >
                Odontologia de alta complexidade conduzida pela{' '}
                <strong className="font-semibold text-ink">Dra. Vanessa Paixão</strong>.
                Planejamento digital em implantes dentários, próteses estéticas,
                harmonização orofacial e cirurgias com segurança clínica absoluta.
              </motion.p>

              {/* Ações Principais */}
              <motion.div
                variants={itemVariants}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={onContactClick}
                  className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-cta px-6 text-sm font-bold tracking-tight text-cta-ink shadow-gold-glow transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--canvas))]"
                >
                  <span>Entrar em contato</span>
                  <ArrowRight
                    className="h-4 w-4 text-cta-ink transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </button>

                <a
                  href="#servicos"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-hairline-strong bg-surface px-5 text-sm font-semibold text-ink transition-all duration-200 hover:border-gold-hairline hover:bg-surface-subtle whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))]"
                >
                  <span>Conhecer especialidades</span>
                  <ArrowDownRight className="h-4 w-4 text-gold-ink" strokeWidth={1.75} />
                </a>
              </motion.div>
            </div>

            {/* Nota Institucional Discreta */}
            <motion.div
              variants={itemVariants}
              className="mt-10 border-t border-hairline pt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-subtle-ink"
            >
              <span>Atendimento individualizado com hora marcada</span>
              <span aria-hidden="true">·</span>
              <span>Planejamento digital 3D</span>
              <span aria-hidden="true">·</span>
              <span>Protocolos de biossegurança hospitalar</span>
            </motion.div>
          </motion.div>

          {/* Coluna Direita: Fotografia Arquitetônica do Consultório */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 overflow-hidden rounded-xl border border-hairline bg-surface shadow-card-elevated">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full">
                <ResilientImage
                  src={heroSuiteImg}
                  alt="Consultório odontológico Dra. Vanessa Paixão com equipamentos de precisão e iluminação natural"
                  fallbackTitle="Consultório Odontológico Dra. Vanessa Paixão"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle-ink flex items-center justify-between gap-4">
              <span>Ambiente clínico projetado para conforto cirúrgico e acústico</span>
              <span className="h-[1px] flex-1 bg-[hsl(var(--border))] hidden sm:block" aria-hidden="true" />
              <span className="font-medium text-gold-ink whitespace-nowrap">Atendimento Clínico</span>
            </p>
          </motion.div>
        </div>

        {/* Faixa de Métricas Institucionais (Full-width abaixo do Hero Split) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="mt-14 rounded-xl border border-hairline bg-surface shadow-card-subtle overflow-hidden"
        >
          <div className="grid grid-cols-1 divide-y divide-[hsl(var(--border))] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-6 sm:p-7 ${
                  idx === 1 ? 'sm:border-l sm:border-[hsl(var(--border))] lg:border-l-0' : ''
                } ${
                  idx >= 2 ? 'sm:border-t sm:border-[hsl(var(--border))] lg:border-t-0' : ''
                }`}
              >
                <div className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                  <CountUpMetric
                    value={metric.value}
                    decimals={metric.decimals}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </div>
                <div className="mt-2 text-sm font-semibold text-ink">
                  {metric.label}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-ink">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
