import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CLINIC_CONTACT, SERVICES } from '../data/clinicData';

interface ContactSectionProps {
  selectedSpecialty: string;
  onClearSpecialty?: () => void;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  specialty: string;
  preferredDate: string;
  shift: 'Manhã' | 'Tarde' | 'Indiferente';
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

function formatBrazilianPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedSpecialty,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    specialty: selectedSpecialty || SERVICES[0].title,
    preferredDate: '',
    shift: 'Indiferente',
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedSpecialty) {
      const normalized = selectedSpecialty.toLowerCase();
      const matched = SERVICES.find(
        (service) =>
          service.title === selectedSpecialty ||
          service.title.toLowerCase().includes(normalized) ||
          service.categoryLabel.toLowerCase().includes(normalized)
      );
      setForm((prev) => ({
        ...prev,
        specialty: matched ? matched.title : 'Avaliação Odontológica Geral',
      }));
      setSubmitted(false);
    }
  }, [selectedSpecialty]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (form.name.trim().length < 3) {
      nextErrors.name = 'Informe seu nome completo para o pré-agendamento.';
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Verifique o formato do e-mail informado.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const buildWhatsAppSummaryUrl = () => {
    const messageLines = [
      `Olá, Dra. Vanessa Paixão. Gostaria de solicitar agendamento de avaliação.`,
      `Nome: ${form.name}`,
      `Telefone: ${form.phone}`,
      `Especialidade: ${form.specialty}`,
      form.preferredDate ? `Data preferencial: ${form.preferredDate}` : null,
      `Turno preferencial: ${form.shift}`,
      form.notes.trim() ? `Observações: ${form.notes.trim()}` : null,
    ].filter(Boolean);

    return `https://wa.me/5500000000000?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <section
      id="contato"
      className="bg-surface-subtle py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Informações do Consultório e Canal Direto */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-gold-ink">
                Contato e Agendamento
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.1] text-ink text-balance">
                Solicite sua avaliação clínica personalizada.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-ink">
                Preencha o formulário de agendamento online ou utilize nosso
                canal direto via WhatsApp para confirmar disponibilidade de
                horários com a equipe da Dra. Vanessa Paixão.
              </p>

              {/* Lista de Dados de Contato */}
              <div className="mt-8 space-y-5 border-t border-hairline pt-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold-hairline bg-gold-soft">
                    <MapPin className="h-4 w-4 text-gold-ink" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-subtle-ink">
                      Endereço
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      {CLINIC_CONTACT.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold-hairline bg-gold-soft">
                    <Phone className="h-4 w-4 text-gold-ink" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-subtle-ink">
                      Telefone e WhatsApp
                    </p>
                    <a
                      href={CLINIC_CONTACT.phoneHref}
                      className="mt-1 inline-block text-sm font-semibold text-ink tabular-figures hover:text-gold-ink transition-colors"
                    >
                      {CLINIC_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold-hairline bg-gold-soft">
                    <Clock className="h-4 w-4 text-gold-ink" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-subtle-ink">
                      Horário de Atendimento
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      {CLINIC_CONTACT.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bloco Direto WhatsApp */}
            <div className="mt-10 rounded-xl border border-hairline bg-surface p-6 shadow-card-subtle">
              <p className="text-xs font-semibold text-gold-ink">
                Atendimento Ágil
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                Prefere conversar diretamente pelo WhatsApp?
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
                Envie sua dúvida ou solicite horários disponíveis diretamente
                para o número {CLINIC_CONTACT.phoneDisplay}.
              </p>
              <a
                href={CLINIC_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg border border-gold-hairline bg-gold-soft px-5 text-xs font-semibold text-gold-ink transition-all duration-150 hover:bg-[hsl(var(--gold))]/15 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Coluna Direita: Formulário de Agendamento Online */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-8 lg:p-10 shadow-card-elegant">
              {submitted ? (
                <div className="py-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]">
                    <CheckCircle2 className="h-6 w-6" strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-ink">
                    Solicitação de agendamento registrada
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                    Obrigado, <strong className="text-ink">{form.name}</strong>.
                    Os dados da sua solicitação para{' '}
                    <strong className="text-ink">{form.specialty}</strong> estão
                    prontos. Para confirmação imediata da agenda, encaminhe o
                    resumo pelo WhatsApp da clínica.
                  </p>

                  <div className="mt-6 rounded-lg border border-hairline bg-surface-subtle p-4 text-xs space-y-2">
                    <div className="flex justify-between gap-4">
                      <span className="text-subtle-ink">Especialidade</span>
                      <span className="font-semibold text-ink text-right">{form.specialty}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-subtle-ink">Telefone</span>
                      <span className="font-semibold text-ink tabular-figures">{form.phone}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-subtle-ink">Turno preferencial</span>
                      <span className="font-semibold text-ink">{form.shift}</span>
                    </div>
                    {form.preferredDate && (
                      <div className="flex justify-between gap-4">
                        <span className="text-subtle-ink">Data sugerida</span>
                        <span className="font-semibold text-ink tabular-figures">
                          {form.preferredDate}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppSummaryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-cta px-6 text-sm font-bold text-cta-ink shadow-gold-glow transition-all hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 text-cta-ink" strokeWidth={2} />
                      <span>Confirmar pelo WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex h-12 items-center justify-center rounded-lg border border-hairline px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle whitespace-nowrap cursor-pointer"
                    >
                      Editar dados
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-hairline pb-4">
                    <h3 className="text-xl font-bold tracking-tight text-ink">
                      Agendamento Online
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-muted-ink">
                      Informe seus dados e a especialidade de interesse para retorno prioritário.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-ink"
                      >
                        Nome completo *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Ex.: Mariana Oliveira Costa"
                        className="mt-1.5 h-11 w-full rounded-lg border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-subtle-ink transition-colors focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[hsl(var(--error))]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-ink"
                      >
                        Telefone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        inputMode="numeric"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({
                            ...form,
                            phone: formatBrazilianPhone(e.target.value),
                          });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="(00) 00000-0000"
                        className="mt-1.5 h-11 w-full rounded-lg border border-hairline bg-canvas px-3.5 text-sm text-ink tabular-figures placeholder:text-subtle-ink transition-colors focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[hsl(var(--error))]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-ink"
                      >
                        E-mail (opcional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="seuemail@exemplo.com.br"
                        className="mt-1.5 h-11 w-full rounded-lg border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-subtle-ink transition-colors focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[hsl(var(--error))]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-specialty"
                        className="block text-xs font-semibold text-ink"
                      >
                        Especialidade de interesse
                      </label>
                      <select
                        id="contact-specialty"
                        value={form.specialty}
                        onChange={(e) =>
                          setForm({ ...form, specialty: e.target.value })
                        }
                        className="mt-1.5 h-11 w-full rounded-lg border border-hairline bg-canvas px-3.5 text-sm text-ink transition-colors focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Avaliação Odontológica Geral">
                          Avaliação Odontológica Geral
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-date"
                        className="block text-xs font-semibold text-ink"
                      >
                        Data preferencial
                      </label>
                      <div className="relative mt-1.5">
                        <input
                          id="contact-date"
                          type="date"
                          min={minDate}
                          value={form.preferredDate}
                          onChange={(e) =>
                            setForm({ ...form, preferredDate: e.target.value })
                          }
                          className="h-11 w-full rounded-lg border border-hairline bg-canvas px-3.5 text-sm text-ink tabular-figures transition-colors focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                        />
                        <Calendar className="pointer-events-none absolute right-3.5 top-3.5 h-4 w-4 text-subtle-ink hidden" />
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-ink">
                        Turno preferencial
                      </span>
                      <div className="mt-1.5 grid grid-cols-3 gap-2">
                        {(['Manhã', 'Tarde', 'Indiferente'] as const).map(
                          (shiftOption) => {
                            const active = form.shift === shiftOption;
                            return (
                              <button
                                key={shiftOption}
                                type="button"
                                aria-pressed={active}
                                onClick={() =>
                                  setForm({ ...form, shift: shiftOption })
                                }
                                className={`h-11 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                  active
                                    ? 'bg-cta text-cta-ink shadow-card-subtle'
                                    : 'border border-hairline bg-canvas text-muted-ink hover:text-ink'
                                }`}
                              >
                                {shiftOption}
                              </button>
                            );
                          }
                        )}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-notes"
                        className="block text-xs font-semibold text-ink"
                      >
                        Observações clínicas (opcional)
                      </label>
                      <textarea
                        id="contact-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) =>
                          setForm({ ...form, notes: e.target.value })
                        }
                        placeholder="Descreva brevemente sua necessidade ou dúvida principal..."
                        className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas p-3.5 text-sm text-ink placeholder:text-subtle-ink transition-colors focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-xs text-subtle-ink">
                      Seus dados são utilizados exclusivamente para retorno do atendimento.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-cta px-7 text-sm font-bold tracking-tight text-cta-ink shadow-gold-glow transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--surface))]"
                    >
                      <span>Entrar em contato</span>
                      <Send className="h-4 w-4 text-cta-ink" strokeWidth={2} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
