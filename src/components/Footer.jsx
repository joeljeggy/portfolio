import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="bg-deep border-t border-rule">
      <div className="page py-6 flex flex-wrap justify-between gap-2 text-sm text-muted">
        <span>© {new Date().getFullYear()} {portfolioData.personal.name}</span>
        <span>{portfolioData.personal.location}</span>
      </div>
    </footer>
  );
}
