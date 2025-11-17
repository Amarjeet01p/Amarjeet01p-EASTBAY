import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LogoScroller } from './components/LogoScroller';
import { QuickActionCard } from './components/QuickActionCard';
import { SearchFilter } from './components/SearchFilter';
import { ServiceCategoryCard } from './components/ServiceCategoryCard';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { AboutPage } from './components/AboutPage';
import { AlertTriangle, HelpCircle, ShoppingCart, Server, Monitor, CreditCard, Wallet, Users } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>('home');
  const heroImage = 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1600&q=80';

  if (currentPage === 'about') {
    return <AboutPage onNavigate={setCurrentPage} />;
  }

  return (
    <div className="min-h-screen bg-[#F5F6F8]">
      <Header onNavigate={setCurrentPage} />
      
      <Hero backgroundImage={heroImage} />

      <LogoScroller />

      {/* Quick Action Tile Row */}
      <section className="py-16 bg-[#F5F6F8]">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="flex flex-wrap justify-center gap-10">
            <QuickActionCard icon={AlertTriangle} title="Report an Issue" />
            <QuickActionCard icon={HelpCircle} title="Ask a Question" />
            <QuickActionCard icon={ShoppingCart} title="Procure-to-Pay (P2P)" />
            <QuickActionCard icon={Server} title="IT Services" />
          </div>
        </div>
      </section>

      <SearchFilter />

      {/* Service Category Grid */}
      <section className="py-16 bg-[#F5F6F8]">
        <div className="max-w-[1200px] mx-auto px-8">
          <h2 className="text-[#0A1A3F] text-4xl mb-12 text-center">Service Categories</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <ServiceCategoryCard
              icon={Monitor}
              title="Information Technology"
              services={[
                'Identity & Access Management',
                'Applications & Software',
                'User Support & Help Desk'
              ]}
            />
            
            <ServiceCategoryCard
              icon={ShoppingCart}
              title="Procurement"
              services={[
                'Purchasing & Requisitions',
                'Vendor Management',
                'CSU Buy Platform'
              ]}
            />
            
            <ServiceCategoryCard
              icon={CreditCard}
              title="Accounts Payable"
              services={[
                'Payments & Disbursements',
                'Reimbursements',
                'Invoice Services'
              ]}
            />
            
            <ServiceCategoryCard
              icon={Users}
              title="Human Resources"
              services={[
                'Onboarding & Orientation',
                'Employee Requests',
                'Forms & Documents'
              ]}
              comingSoon
            />
          </div>
        </div>
      </section>

      <AboutSection />
      
      <Footer />
    </div>
  );
}
