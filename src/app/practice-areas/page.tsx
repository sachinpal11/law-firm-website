"use client";
import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import SlideUp from '@/components/animations/SlideUp';
import FadeIn from '@/components/animations/FadeIn';

type ServiceCategory = 'All Services' | 'Taxation' | 'Compliance' | 'Startups';

const services = [
  {
    id: 1,
    title: 'GST Services',
    description: 'GST registration, return filing, and compliance support for businesses of all sizes.',
    icon: 'receipt_long',
    category: 'Taxation'
  },
  {
    id: 2,
    title: 'Trademark Registration',
    description: 'Protect your brand identity and intellectual assets with professional trademark filing and registration.',
    icon: 'copyright',
    category: 'Compliance'
  },
  {
    id: 3,
    title: 'Startup Financial Services',
    description: 'Expert startup valuation, investor documentation, cap tables, and long-term financial planning.',
    icon: 'rocket_launch',
    category: 'Startups'
  },
  {
    id: 4,
    title: 'Accounting & Taxation',
    description: 'Accurate income tax filing, bookkeeping, accounting management, and reliable financial reporting.',
    icon: 'account_balance',
    category: 'Taxation'
  },
  {
    id: 5,
    title: 'Corporate Compliance',
    description: 'Strict corporate governance and regulatory compliance to ensure companies meet legal obligations.',
    icon: 'corporate_fare',
    category: 'Compliance'
  }
];

export default function PracticeAreas() {
  const [activeTab, setActiveTab] = useState<ServiceCategory>('All Services');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = services.filter((service) => {
    const matchesCategory = activeTab === 'All Services' || service.category === activeTab;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main>
      {/* Hero Header */}
      <section className="relative overflow-hidden px-6 pt-16 pb-12 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SlideUp className="relative z-10 flex flex-col items-center text-center">
            <div className="mb-4 inline-flex items-center rounded-full bg-primary/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              Financial Excellence
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl text-primary">
              Comprehensive CA Services
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-secondary-text">
              Dedicated to providing strategic accounting, taxation, and compliance solutions for individuals, startups, and established businesses.
            </p>
          </SlideUp>
          {/* Background Pattern */}
          <div className="absolute inset-0 -z-10 opacity-10" data-alt="Subtle geometric gray pattern background">
            <svg className="h-full w-full" fill="none" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
              <rect fill="transparent" height="400" width="400"></rect>
              <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="0.5"></circle>
              <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="0.5"></circle>
            </svg>
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="px-6 py-8 lg:px-10">
        <FadeIn delay={0.2}>
          <div className="mx-auto max-w-4xl">
            <div className="group relative flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-secondary-text group-focus-within:text-primary transition-colors">search</span>
              <input 
                className="w-full rounded-xl border-none bg-white py-4 pl-12 pr-4 text-base shadow-sm ring-1 ring-border-gray focus:ring-2 focus:ring-primary outline-none" 
                placeholder="Search for specific services (e.g. GST, Valuation, Trademark)..." 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {(['All Services', 'Taxation', 'Compliance', 'Startups'] as ServiceCategory[]).map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                    activeTab === tab 
                      ? 'bg-primary text-white font-semibold' 
                      : 'bg-white text-secondary-text shadow-sm ring-1 ring-border-gray hover:bg-slate-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Services Grid */}
      <section className="px-6 py-16 lg:px-10 min-h-[400px]">
        <div className="mx-auto max-w-7xl">
          {filteredServices.length > 0 ? (
            <motion.div 
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              initial="hidden"
              animate="show"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 },
                },
              }}
              key={activeTab + searchQuery}
            >
              <AnimatePresence>
                {filteredServices.map((service) => (
                  <motion.div 
                    key={service.id}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                    className="group rounded-xl border border-border-gray bg-white p-8 transition-all hover:shadow-lg flex flex-col"
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/5 text-primary">
                      <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-primary">{service.title}</h3>
                    <p className="mb-6 text-secondary-text flex-grow">{service.description}</p>
                    <Link href="/contact" className="inline-flex items-center text-sm font-bold text-primary transition-transform">
                      Learn More
                      <span className="material-symbols-outlined ml-1 text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 text-secondary-text"
            >
              <span className="material-symbols-outlined text-6xl mb-4 opacity-50">search_off</span>
              <p className="text-xl">No services found matching your criteria.</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveTab('All Services'); }}
                className="mt-4 text-primary font-bold hover:underline"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <FadeIn>
          <div className="relative flex flex-col items-center justify-between gap-10 overflow-hidden rounded-xl bg-primary px-8 py-16 text-center md:flex-row md:px-16 md:text-left">
            <div className="relative z-10">
              <h2 className="text-3xl font-black text-white sm:text-4xl">Ready to secure your business?</h2>
              <p className="mt-4 max-w-lg text-slate-300">Schedule a confidential consultation with our CA experts to discuss your business framework and find the right path forward.</p>
            </div>
            <div className="relative z-10 shrink-0">
              <Link href="/contact" className="inline-block rounded-full bg-white px-8 py-4 text-base font-bold text-primary shadow-xl transition-all hover:scale-105 active:scale-95">
                Get Consultation
              </Link>
            </div>
            {/* Subtle Accent */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5" data-alt="Abstract white circle pattern"></div>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
