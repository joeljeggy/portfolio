import React, { useState } from 'react';
import { Send, Copy, Check, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(portfolioData.personal.email);
    setCopied(true);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    
    window.location.href = `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;
    
    setSubmitted(true);
    confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section className="py-14 sm:py-20 relative text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Info & Copy Email */}
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800">
                <MessageSquare className="w-3.5 h-3.5 text-white" />
                <span>Get In Touch</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                Let's talk
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg">
                Hiring for a software role, want to talk about one of these projects, or have an AI or embedded idea in mind? Email is the quickest way to reach me.
              </p>
            </div>

            {/* Direct Contact Card */}
            <div className="glass-panel p-5 sm:p-6 rounded-xl space-y-4 border border-zinc-800 bg-zinc-950/60">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Contact details</span>
              
              <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900 p-3.5 rounded-lg border border-zinc-800">
                <a href={`mailto:${portfolioData.personal.email}`} className="text-sm font-mono text-zinc-200 hover:text-white break-all">
                  {portfolioData.personal.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-md bg-white text-black text-xs font-mono font-semibold flex items-center gap-1.5 hover:bg-zinc-200 transition-colors flex-shrink-0"
                >
                  {copied ? <Check className="w-4 h-4 text-black" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900 p-3.5 rounded-lg border border-zinc-800">
                <a href={`tel:${portfolioData.personal.phone.replace(/\s/g, '')}`} className="text-sm font-mono text-zinc-200 hover:text-white">
                  {portfolioData.personal.phone}
                </a>
                <span className="text-xs font-mono text-zinc-400">Phone / WhatsApp</span>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="glass-panel p-5 sm:p-8 rounded-xl border border-zinc-800 bg-zinc-950/80 shadow-2xl relative">
            
            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 text-white mx-auto flex items-center justify-center">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Your email is ready</h3>
                <p className="text-sm text-zinc-400 max-w-sm mx-auto">
                  Your email app should have opened with the message filled in. Press send there and I'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-white">Send me a message</h3>
                <p className="text-xs text-zinc-500 -mt-3">This opens a pre-filled email in your mail app.</p>

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-zinc-400 mb-1.5">Your name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 rounded-lg glass-input text-base sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-zinc-400 mb-1.5">Your email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-lg glass-input text-base sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-zinc-400 mb-1.5">Message</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="What would you like to talk about?"
                    className="w-full px-4 py-3 rounded-lg glass-input text-base sm:text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-white hover:bg-zinc-200 text-black font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Write email</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
