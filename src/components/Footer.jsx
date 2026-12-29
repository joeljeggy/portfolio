import React from 'react';
import LocalTime from './LocalTime';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="bg-silk text-board/70 border-t border-board/25 px-4 sm:px-6 py-4 flex flex-wrap justify-between gap-2 text-[13px]">
      <span>© {new Date().getFullYear()} {portfolioData.personal.name}</span>
      <span>{portfolioData.personal.location}, <LocalTime /> IST</span>
    </footer>
  );
}
