import { useState } from 'react';
import { motion } from 'motion/react';
import './HeroLinks.css';

export interface HeroLink {
  code: string;
  label: string;
  meta: string;
  href: string;
  download?: boolean;
}

interface HeroLinksProps {
  fullName: string;
  location: string;
  education: string;
  links: HeroLink[];
  githubUrl: string;
  linkedinUrl: string;
  email: string;
}

export default function HeroLinks({
  fullName,
  location,
  education,
  links,
  githubUrl,
  linkedinUrl,
  email,
}: HeroLinksProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="hero-links">
      <div className="hero-links__profile">
        <div className="hero-links__profile-top">
          <span className="hero-links__loc">{location}</span>
        </div>
        <h2 className="hero-links__name">{fullName}</h2>
        <p className="hero-links__edu">{education}</p>
      </div>

      <ul className="hero-links__list" role="list">
        {links.map((link, idx) => {
          const isSelected = activeIdx === idx;
          return (
            <li
              key={link.code}
              className="hero-links__item"
              style={{ '--link-offset': `${idx * 7}px` } as React.CSSProperties}
            >
              <a
                href={link.href}
                download={link.download}
                className={`hero-links__link ${isSelected ? 'is-selected' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
              >
                {isSelected && (
                  <>
                    <motion.span
                      layoutId="hero-link-shadow"
                      className="hero-links__shadow"
                      transition={{ type: 'spring', stiffness: 430, damping: 26 }}
                    />
                    <motion.span
                      layoutId="hero-link-highlight"
                      className="hero-links__highlight"
                      transition={{ type: 'spring', stiffness: 470, damping: 30 }}
                    />
                  </>
                )}
                <span className="hero-links__code">{link.code}</span>
                <span className="hero-links__label">{link.label}</span>
                <span className="hero-links__meta">{link.meta}</span>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="hero-links__channels">
        <a href={githubUrl} target="_blank" rel="noopener noreferrer">
          GITHUB ↗
        </a>
        <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
          LINKEDIN ↗
        </a>
        <a href={`mailto:${email}`}>{email}</a>
      </div>

          </div>
  );
}
