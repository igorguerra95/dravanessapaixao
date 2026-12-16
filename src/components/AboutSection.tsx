import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Award, Quote } from 'lucide-react';
import portraitDraVanessaImg from '../assets/images/portrait_dra_vanessa_1797421512730.jpg';
import { QUALIFICATIONS, TESTIMONIALS } from '../data/clinicData';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onContactClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  return (
    <section id="sobre" className="border-b border-hairline bg-canvas py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Bloco Principal: Retrato e Trajetória */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Coluna Esquerda: Retrato Editorial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-xl border border-hairline bg-surface shadow-card-elevated">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <ResilientImage
                  src={portraitDraVanessaImg}
                  alt="Dra. Vanessa Paixão, cirurgiã-dentista especialista em implantes, próteses e harmonização orofacial"
                  fallbackTitle="Dra. Vanessa Paixão"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="border-t border-hairline bg-surface p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-ink">Dra. Vanessa Paixão</p>
                    <p className="text-xs text-muted-ink mt-0.5">
                      Cirurgiã-Dentista · Implantodontia, Prótese e HOF
                    </p>
                  </div>
                  <Award className="h-5 w-5 text-gold-ink shrink-0" strokeWidth={1.6} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Coluna Direita: Formação e Filosofia Clínica */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-gold-ink">
              Sobre a Especialista
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-ink text-balance">
              Rigor anatômico, ética profissional e planejamento sem pressa.
            </h2>

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-muted-ink max-w-2xl">
              <p>
                À frente do consultório que leva o seu nome, a{' '}
                <strong className="font-semibold text-ink">Dra. Vanessa Paixão</strong> dedica
                sua prática à reabilitação oral integral — unindo cirurgia guiada,
                implantodontia, próteses de alta estética e harmonização orofacial
                em protocolos clínicos individualizados.
              </p>
              <p>
                Cada atendimento parte de uma investigação minuciosa da estrutura
                óssea, oclusal e facial do paciente. Em vez de intervenções
                padronizadas, priorizamos condutas conservadoras, materiais
                biocompatíveis de referência internacional e transparência integral
                sobre prazos, etapas e prognóstico.
              </p>
            </div>

            {/* Grade de Formação e Pilares */}
            <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {QUALIFICATIONS.map((item) => (
                <div
                  key={item.title}
                  className="border-t border-hairline pt-4"
                >
                  <dt className="text-sm font-bold text-ink">{item.title}</dt>
                  <dd className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted-ink">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <button
                type="button"
                onClick={onContactClick}
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-cta px-6 text-sm font-bold tracking-tight text-cta-ink shadow-gold-glow transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))]"
              >
                <span>Entrar em contato</span>
                <ArrowRight
                  className="h-4 w-4 text-cta-ink transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Prova Social Adjacente: Depoimentos de Pacientes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mt-20 border-t border-hairline pt-14"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-gold-ink">
                Relatos de Pacientes
              </p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-ink">
                Confiança construída em cada etapa do tratamento.
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-subtle-ink max-w-sm">
              Experiências clínicas documentadas de pacientes acompanhados em reabilitação oral e estética facial.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: 'easeOut' }}
                className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 shadow-card-subtle transition-all duration-200 hover:-translate-y-1 hover:shadow-card-elegant"
              >
                <div>
                  <Quote className="h-5 w-5 text-gold-accent" strokeWidth={1.6} />
                  <p className="mt-4 text-sm leading-relaxed text-ink">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="mt-6 border-t border-hairline pt-4">
                  <p className="text-sm font-bold text-ink">{item.patientName}</p>
                  <p className="mt-0.5 text-xs text-muted-ink">
                    {item.procedure}
                  </p>
                  <p className="mt-1 text-xs font-medium text-gold-ink">
                    {item.outcome}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
