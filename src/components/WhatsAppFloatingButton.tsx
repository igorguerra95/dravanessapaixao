import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CLINIC_CONTACT } from '../data/clinicData';

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[hsl(var(--gold))]/35 animate-whatsapp-ring"
      />
      <a
        href={CLINIC_CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Conversar pelo WhatsApp no telefone ${CLINIC_CONTACT.phoneDisplay}`}
        title={`WhatsApp: ${CLINIC_CONTACT.phoneDisplay}`}
        className="relative flex h-13 w-13 items-center justify-center rounded-full border border-gold-hairline bg-cta text-cta-ink shadow-gold-glow transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--canvas))]"
      >
        <MessageCircle className="h-6 w-6" strokeWidth={2} />
      </a>
    </div>
  );
};
