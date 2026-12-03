import React from 'react';
import './brandlogo.css';
import logoIcon from '../assets/icon-title.png';

const TAGLINE_ITEMS = ['Knowledge', 'Rights', 'Opportunities', 'For Everyone'];

export default function UlaguLogo({ className = '' }) {
  return (
    <div className={`ulagu-brand-lockup ${className}`.trim()}>
      <img
        src={logoIcon}
        alt="ULAGU Emblem"
        className="ulagu-logo-img"
      />

      <div className="ulagu-text-area">
        <h1 className="ulagu-title-en">ULAGU</h1>

        <div className="ulagu-tamil-row">
          <span className="ulagu-title-ta">உலகு</span>
          <span className="ulagu-accent-bar" aria-hidden="true" />
        </div>

        <p className="ulagu-tagline">
          {TAGLINE_ITEMS.map((item, index) => (
            <React.Fragment key={item}>
              <span>{item}</span>
              {index < TAGLINE_ITEMS.length - 1 && (
                <span className="ulagu-dot" aria-hidden="true">
                  &bull;
                </span>
              )}
            </React.Fragment>
          ))}
        </p>
      </div>
    </div>
  );
}