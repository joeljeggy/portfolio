import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="page pb-8 flex flex-wrap justify-between gap-2 text-sm text-muted">
      <span>© {new Date().getFullYear()} {portfolioData.personal.name}</span>
      <span>{portfolioData.personal.location}</span>
    </footer>
  );
}
