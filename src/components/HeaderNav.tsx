import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Globe, Menu, X } from 'lucide-react';
import type { Locale } from '../i18n/config';
import { getAlternateLocale, localizePath, switchLocalePath } from '../i18n/config';
import type { NavItem, UiDictionary } from '../i18n/ui';
import { PROFILE } from '../data/profile';
import './HeaderNav.css';

interface HeaderNavProps {
  locale: Locale;
  currentPath: string;
  navItems: NavItem[];
  controls: UiDictionary['controls'];
}

export default function HeaderNav({ locale, currentPath, navItems, controls }: HeaderNavProps) {
  const [livePath, setLivePath] = useState(currentPath);
  const [menuOpen, setMenuOpen] = useState(false);
  const [focusedKey, setFocusedKey] = useState<NavItem['key'] | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    setLivePath(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const syncPath = () => {
      setLivePath(window.location.pathname);
      setMenuOpen(false);
      setFocusedKey(null);
    };
    document.addEventListener('astro:after-swap', syncPath);
    document.addEventListener('astro:page-load', syncPath);
    return () => {
      document.removeEventListener('astro:after-swap', syncPath);
      document.removeEventListener('astro:page-load', syncPath);
    };
  }, []);

  const altLocale = getAlternateLocale(locale);
  const altPath = switchLocalePath(livePath, altLocale);

  const isActive = (item: NavItem) => {
    const target = localizePath(locale, item.slug);
    if (item.key === 'home') {
      return livePath === target || livePath === `/${locale}`;
    }
    return livePath.startsWith(target);
  };

  const activeItem = navItems.find((item) => isActive(item)) ?? navItems[0];
  const previewKey = focusedKey ?? activeItem.key;
  const previewItem = navItems.find((item) => item.key === previewKey) ?? activeItem;

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const activeIdx = navItems.findIndex((item) => isActive(item));
    const focusTarget = itemRefs.current[activeIdx >= 0 ? activeIdx : 0];
    const focusTimer = setTimeout(() => focusTarget?.focus(), 120);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const currentIdx = itemRefs.current.findIndex((el) => el === document.activeElement);
        const delta = e.key === 'ArrowDown' ? 1 : -1;
        const nextIdx = (currentIdx + delta + navItems.length) % navItems.length;
        itemRefs.current[nextIdx]?.focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        itemRefs.current[0]?.focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        itemRefs.current[navItems.length - 1]?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, navItems]);

  const renderPreview = () => {
    const isPt = locale === 'pt-br';
    switch (previewKey) {
      case 'home':
        return (
          <div className="menu-preview__card">
            <span className="menu-preview__tag">01 // {isPt ? 'INÍCIO' : 'HOME'}</span>
            <h3 className="menu-preview__title">Victor Gabriel</h3>
            <p className="menu-preview__text">
              {isPt
                ? 'Estudante de ADS na UTFPR. Trabalho com Java e Spring Boot no backend, React com TypeScript no frontend e uso IA como apoio no dia a dia.'
                : 'ADS student at UTFPR. I work with Java and Spring Boot on the backend, React with TypeScript on the frontend, and use AI as a helper day to day.'}
            </p>
            <div className="menu-preview__meta">
              <span>Ponta Grossa, PR</span>
              <span>GitHub · LinkedIn · E-mail</span>
            </div>
          </div>
        );
      case 'projects':
        return (
          <div className="menu-preview__card">
            <span className="menu-preview__tag">02 // {isPt ? 'PROJETOS' : 'PROJECTS'}</span>
            <h3 className="menu-preview__title">CTRLS ITSM &amp; +6</h3>
            <img
              src="/images/projects/ctrls-itsm/dashboard_chamados.png"
              alt="CTRLS ITSM dashboard preview"
              className="menu-preview__thumb"
              width="480"
              height="270"
            />
            <p className="menu-preview__text">
              {isPt
                ? 'CTRLS ITSM, CTRLS Forms, Portal Clínico, Portal da T.I., Rewit, Job Hunter e Tocaí (conceito MusicTech/EdTech em planejamento).'
                : 'CTRLS ITSM, CTRLS Forms, Clinical Portal, IT Service Portal, Rewit, Job Hunter, and Tocaí (planned MusicTech/EdTech concept).'}
            </p>
          </div>
        );
      case 'experience':
        return (
          <div className="menu-preview__card">
            <span className="menu-preview__tag">03 // {isPt ? 'TRAJETÓRIA' : 'EXPERIENCE'}</span>
            <h3 className="menu-preview__title">{isPt ? 'Experiência profissional' : 'Career'}</h3>
            <ul className="menu-preview__list">
              <li>
                <strong>Inovare Serviços de Saúde</strong>
                <span>{isPt ? 'Jan 2025 – Out 2026 (Estagiário → Técnico de TI)' : 'Jan 2025 – Oct 2026 (IT Intern → IT Technician)'}</span>
              </li>
              <li>
                <strong>Chesiquímica Ltda.</strong>
                <span>{isPt ? 'Ago 2024 – Dez 2024 (Estagiário de TI)' : 'Aug 2024 – Dec 2024 (IT Intern)'}</span>
              </li>
            </ul>
          </div>
        );
      case 'skills':
        return (
          <div className="menu-preview__card">
            <span className="menu-preview__tag">04 // {isPt ? 'STACK' : 'TECH STACK'}</span>
            <h3 className="menu-preview__title">Java · Spring · React · IA</h3>
            <p className="menu-preview__stack">
              Java 17/21 · Spring Boot 3 · Spring Security · React · TypeScript · Next.js · PostgreSQL · Redis · Docker · Linux · Engenharia assistida por IA
            </p>
          </div>
        );
      case 'about':
        return (
          <div className="menu-preview__card">
            <span className="menu-preview__tag">05 // {isPt ? 'SOBRE MIM' : 'ABOUT ME'}</span>
            <h3 className="menu-preview__title">UTFPR · SENAI · MCT Cursos</h3>
            <p className="menu-preview__text">
              {isPt
                ? 'Comecei no suporte e na infraestrutura de TI e passei para o desenvolvimento criando sistemas para o meu trabalho. Formação técnica em TI, Administração e Logística, e ADS na UTFPR.'
                : 'Started in IT support and infrastructure, then moved into software by building systems for my own work. Technical training in IT, Business and Logistics, plus ADS at UTFPR.'}
            </p>
          </div>
        );
      case 'services':
        return (
          <div className="menu-preview__card">
            <span className="menu-preview__tag">06 // {isPt ? 'SERVIÇOS' : 'SERVICES'}</span>
            <h3 className="menu-preview__title">{isPt ? 'Como posso ajudar' : 'How I can help'}</h3>
            <ul className="menu-preview__list">
              <li>{isPt ? 'Backends e APIs em Java / Spring Boot' : 'Java / Spring Boot Backends & APIs'}</li>
              <li>{isPt ? 'Integrações entre sistemas & automação com IA' : 'System Integrations & AI Automation'}</li>
              <li>{isPt ? 'Automações no WhatsApp (Take Blip / Digisac)' : 'WhatsApp Automation (Take Blip / Digisac)'}</li>
              <li>{isPt ? 'Aplicações Web em React / Next.js' : 'Web Apps in React / Next.js'}</li>
            </ul>
          </div>
        );
      case 'contact':
        return (
          <div className="menu-preview__card">
            <span className="menu-preview__tag">07 // {isPt ? 'CONTATO' : 'CONTACT'}</span>
            <h3 className="menu-preview__title">{PROFILE.email}</h3>
            <p className="menu-preview__text">
              {isPt
                ? 'Posso começar logo em vaga Júnior (Backend ou Full Stack) e também faço projetos sob medida. O currículo tem 1 página, em PDF.'
                : 'I can start right away on Junior Backend or Full-Stack roles, and I take custom projects. The resume is a 1-page PDF.'}
            </p>
            <div className="menu-preview__meta">
              <span>GitHub: @{PROFILE.githubUsername}</span>
              <span>PDF (PT-BR / EN)</span>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <div className="header-left">
            <a href={localizePath(locale)} className="brand-mark" aria-label="Vito.dev">
              <span className="brand-mark__badge">VITO</span>
              <span className="brand-mark__dot">.DEV</span>
            </a>
            <span className="header-route-indicator" aria-hidden="true">
              <strong>{activeItem.code}</strong> // {activeItem.label}
            </span>
          </div>

          <div className="header-actions">
            <a
              href={altPath}
              className="lang-switch"
              aria-label={`${controls.languageLabel}: ${altLocale.toUpperCase()}`}
            >
              <Globe size={14} aria-hidden="true" />
              <span>{locale === 'pt-br' ? 'PT' : 'EN'}</span>
              <span className="lang-switch__sep" aria-hidden="true">/</span>
              <span className="lang-switch__alt">{altLocale === 'pt-br' ? 'PT' : 'EN'}</span>
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              className="menu-trigger"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? controls.menuClose : controls.menuOpen}
            >
              {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
              <span>MENU</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu"
            className="menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={controls.menuOpen}
            initial={{ opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
            animate={{
              opacity: 1,
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
              transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              opacity: 0,
              clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
              transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
            }}
          >
            <div className="menu-overlay__stripe-red" aria-hidden="true" />
            <div className="menu-overlay__stripe-cyan" aria-hidden="true" />
            <div className="menu-overlay__watermark" aria-hidden="true">
              {previewItem.label}
            </div>
            <div className="menu-overlay__refraction" aria-hidden="true" />
            <div className="menu-overlay__bubbles" aria-hidden="true">
              <span /><span /><span /><span />
            </div>

            <div className="container menu-overlay__inner">
              <div className="menu-overlay__top">
                <span className="menu-overlay__brand">
                  <span className="brand-mark__badge">VITO</span>
                  <span className="brand-mark__dot">.DEV</span>
                </span>
                <div className="menu-overlay__top-actions">
                  <a href={altPath} className="lang-switch">
                    <Globe size={14} aria-hidden="true" />
                    <span>{locale === 'pt-br' ? 'EN' : 'PT-BR'}</span>
                  </a>
                  <button
                    type="button"
                    className="menu-close-btn"
                    onClick={() => {
                      setMenuOpen(false);
                      menuBtnRef.current?.focus();
                    }}
                    aria-label={controls.menuClose}
                  >
                    <X size={18} aria-hidden="true" />
                    <span>ESC</span>
                  </button>
                </div>
              </div>

              <div className="menu-overlay__grid">
                <nav className="menu-nav" aria-label="Main Navigation">
                  <ul className="menu-nav__list">
                    {navItems.map((item, idx) => {
                      const active = isActive(item);
                      const highlighted = previewKey === item.key;
                      return (
                        <motion.li
                          key={item.key}
                          style={{ '--stagger-x': `${idx * 10}px` } as React.CSSProperties}
                          className="menu-nav__item"
                          initial={{ opacity: 0, x: -48 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.4,
                            delay: 0.1 + idx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <a
                            ref={(el) => {
                              itemRefs.current[idx] = el;
                            }}
                            href={localizePath(locale, item.slug)}
                            className={`menu-nav__link ${active ? 'is-active' : ''} ${highlighted ? 'is-highlighted' : ''}`}
                            aria-current={active ? 'page' : undefined}
                            onMouseEnter={() => setFocusedKey(item.key)}
                            onFocus={() => setFocusedKey(item.key)}
                            onClick={() => setMenuOpen(false)}
                          >
                            {highlighted && (
                              <>
                                <motion.span
                                  layoutId="menu-highlight-shadow"
                                  className="menu-nav__shadow-shard"
                                  transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                                />
                                <motion.span
                                  layoutId="menu-highlight"
                                  className="menu-nav__highlight"
                                  transition={{ type: 'spring', stiffness: 460, damping: 30 }}
                                />
                              </>
                            )}
                            <span className="menu-nav__code">{item.code}</span>
                            <span className="menu-nav__label">{item.label}</span>
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>

                <motion.aside
                  key={previewKey}
                  className="menu-preview"
                  initial={{ opacity: 0, x: 18, rotate: -1 }}
                  animate={{ opacity: 1, x: 0, rotate: -1 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  {renderPreview()}
                </motion.aside>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
