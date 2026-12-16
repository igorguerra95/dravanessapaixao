import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#artigos', label: 'Artigos' },
  { href: '#contato', label: 'Contato' },
];

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-hairline bg-[hsl(var(--canvas))]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zona 1: Wordmark em linha única */}
          <a
            href="#inicio"
            className="text-base sm:text-lg font-bold tracking-[-0.02em] text-ink whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))] rounded-sm"
          >
            Dra. Vanessa Paixão
          </a>

          {/* Zona 2: Links de navegação desktop */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-ink"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[hsl(var(--gold))] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zona 3: Ação principal + gatilho mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onContactClick}
              className="hidden md:inline-flex items-center justify-center rounded-lg bg-cta px-4 py-2.5 text-xs font-bold tracking-tight text-cta-ink shadow-gold-glow transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--canvas))]"
            >
              Entrar em contato
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-surface text-ink transition-colors hover:bg-surface-subtle cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      {/* Drawer / Sheet Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Menu de navegação">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 flex w-[84%] max-w-[340px] flex-col justify-between border-l border-hairline bg-canvas p-6 shadow-card-elevated"
            >
              <div>
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <span className="text-base font-bold tracking-tight text-ink">
                    Dra. Vanessa Paixão
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Fechar menu de navegação"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-surface text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))]"
                  >
                    <X className="h-5 w-5" strokeWidth={1.75} />
                  </button>
                </div>

                <nav aria-label="Links do menu móvel" className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <button
                      key={link.href}
                      type="button"
                      onClick={() => handleMobileNav(link.href)}
                      className="flex h-12 w-full items-center justify-between rounded-lg px-3 text-left text-base font-medium text-ink transition-colors hover:bg-surface-subtle cursor-pointer"
                    >
                      <span>{link.label}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--gold))]" aria-hidden="true" />
                    </button>
                  ))}
                </nav>
              </div>

              <div className="border-t border-hairline pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onContactClick();
                  }}
                  className="flex h-12 w-full items-center justify-center rounded-lg bg-cta px-5 text-sm font-bold text-cta-ink shadow-gold-glow transition-transform active:scale-[0.99] cursor-pointer"
                >
                  Entrar em contato
                </button>
                <p className="mt-3 text-center text-xs text-muted-ink">
                  Odontologia Cirúrgica, Implantes e HOF
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
