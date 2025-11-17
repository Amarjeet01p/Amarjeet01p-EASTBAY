import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { 
  Monitor, 
  ShoppingCart, 
  CreditCard, 
  Users, 
  Target,
  Heart,
  Eye,
  Users2,
  TrendingUp,
  ArrowRight,
  Mail,
  HelpCircle,
  FileText,
  Phone,
  Award
} from 'lucide-react';
import sfsuImage from 'figma:asset/2ed49f0388f2c4abebf385a92d6b0ca2658a42ea.png';
import csuebImage from 'figma:asset/d44345118e2b6cb8566b8b082b018eb2407b071a.png';
import ssuImage from 'figma:asset/4a518a9060eb92224857385f34932b14ed846dc9.png';

interface AboutPageProps {
  onNavigate: (page: 'home' | 'about') => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const heroImage = 'https://images.unsplash.com/photo-1603857365671-93cd96dc1df8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1600&q=80';

  return (
    <div className="min-h-screen bg-[#F5F6F8]">
      <Header onNavigate={onNavigate} />

      {/* SECTION 1 — HERO */}
      <section className="relative h-[500px] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-[#0A1A3F] opacity-70"></div>
        </div>

        <div className="relative z-10 max-w-[1000px] mx-auto px-8 text-center">
          <h1 
            className="text-white mb-6"
            style={{ 
              fontSize: '52px',
              textShadow: '0 2px 12px rgba(0,0,0,0.3)'
            }}
          >
            About the SF Bay Area Network (SFBRN)
          </h1>
          
          <p 
            className="text-white opacity-95 max-w-[850px] mx-auto leading-relaxed"
            style={{ fontSize: '22px' }}
          >
            A unified service collaboration between Sonoma State University, San Francisco State University, and California State University, East Bay, built to streamline IT, Procurement, Accounts Payable, and HR services across the region.
          </p>
        </div>
      </section>

      {/* SECTION 2 — OUR PURPOSE */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-[#0A1A3F] text-4xl mb-6">
                Why the SF Bay Area Network Exists
              </h2>
              <div className="space-y-4 text-[#4A4A4A] text-lg leading-relaxed">
                <p>
                  The SF Bay Area Network (SFBRN) was created to strengthen collaboration across three CSU campuses in the San Francisco Bay region. By combining knowledge, resources, and support teams, the Network delivers consistent, high-quality services that help each university operate more effectively.
                </p>
                <p className="text-[#0A1A3F]">
                  <strong>The goal is simple:</strong>
                </p>
                <p>
                  Shared service excellence that reduces duplication, increases transparency, and improves service delivery for students, faculty, and staff.
                </p>
              </div>
            </div>

            <div className="bg-[#F5F6F8] rounded-[24px] p-8 border-l-4 border-[#F9A826]">
              <h3 className="text-[#0A1A3F] text-2xl mb-6">Key Benefits</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#CC0000] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#4A4A4A] text-lg">Reduced operational duplication across campuses</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#CC0000] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#4A4A4A] text-lg">Consistent service standards and delivery</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#CC0000] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#4A4A4A] text-lg">Enhanced transparency in service operations</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#CC0000] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#4A4A4A] text-lg">Improved efficiency through shared expertise</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#CC0000] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#4A4A4A] text-lg">Better outcomes for the entire CSU community</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — WHO WE SERVE */}
      <section className="py-20 bg-[#F5F6F8]">
        <div className="max-w-[1200px] mx-auto px-8">
          <h2 className="text-[#0A1A3F] text-4xl mb-4 text-center">Who We Serve</h2>
          <p className="text-[#4A4A4A] text-center text-lg mb-12 max-w-[700px] mx-auto">
            Three distinguished California State University campuses serving the greater Bay Area
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sonoma State */}
            <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="h-[220px] overflow-hidden">
                <img 
                  src={ssuImage} 
                  alt="Sonoma State University"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-[#0A1A3F] text-2xl mb-3">Sonoma State University</h3>
                <p className="text-[#4A4A4A] leading-relaxed mb-4">
                  Student-centered campus in Rohnert Park, focused on personalized learning, sustainability, and innovation.
                </p>
                <a 
                  href="https://www.sonoma.edu" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#CC0000] hover:underline flex items-center gap-2 group"
                >
                  Visit Campus Website
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </Card>

            {/* San Francisco State */}
            <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="h-[220px] overflow-hidden">
                <img 
                  src={sfsuImage} 
                  alt="San Francisco State University"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-[#0A1A3F] text-2xl mb-3">San Francisco State University</h3>
                <p className="text-[#4A4A4A] leading-relaxed mb-4">
                  A diverse urban university known for social justice, research excellence, and transformative community impact.
                </p>
                <a 
                  href="https://www.sfsu.edu" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#CC0000] hover:underline flex items-center gap-2 group"
                >
                  Visit Campus Website
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </Card>

            {/* CSU East Bay */}
            <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="h-[220px] overflow-hidden">
                <img 
                  src={csuebImage} 
                  alt="California State University, East Bay"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-[#0A1A3F] text-2xl mb-3">California State University, East Bay</h3>
                <p className="text-[#4A4A4A] leading-relaxed mb-4">
                  Serving the East Bay with excellence in business, STEM, healthcare, and public service programs.
                </p>
                <a 
                  href="https://www.csueastbay.edu" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#CC0000] hover:underline flex items-center gap-2 group"
                >
                  Visit Campus Website
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION 4 — WHAT WE DO (SERVICE AREAS) */}
      <section className="py-20 bg-[#0A1A3F]">
        <div className="max-w-[1200px] mx-auto px-8">
          <h2 className="text-white text-4xl mb-4 text-center">What We Do</h2>
          <p className="text-white text-center text-lg mb-12 max-w-[700px] mx-auto opacity-90">
            Four core service areas supporting the operational excellence of our partner campuses
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* IT Services */}
            <div className="bg-white/10 backdrop-blur-sm rounded-[20px] p-6 hover:bg-white/15 transition-all duration-300 border border-white/20">
              <Monitor className="w-14 h-14 text-[#F9A826] mb-4" strokeWidth={1.5} />
              <h3 className="text-white text-xl mb-3">Information Technology</h3>
              <p className="text-white/80 leading-relaxed text-sm">
                Identity and Access Management, Applications, User Support, Network Services, and Security.
              </p>
            </div>

            {/* Procurement */}
            <div className="bg-white/10 backdrop-blur-sm rounded-[20px] p-6 hover:bg-white/15 transition-all duration-300 border border-white/20">
              <ShoppingCart className="w-14 h-14 text-[#F9A826] mb-4" strokeWidth={1.5} />
              <h3 className="text-white text-xl mb-3">Procurement</h3>
              <p className="text-white/80 leading-relaxed text-sm">
                Purchasing, vendor onboarding, CSU Buy marketplace, and competitive bid processes.
              </p>
            </div>

            {/* Accounts Payable */}
            <div className="bg-white/10 backdrop-blur-sm rounded-[20px] p-6 hover:bg-white/15 transition-all duration-300 border border-white/20">
              <CreditCard className="w-14 h-14 text-[#F9A826] mb-4" strokeWidth={1.5} />
              <h3 className="text-white text-xl mb-3">Accounts Payable</h3>
              <p className="text-white/80 leading-relaxed text-sm">
                Payments, reimbursements, invoice processing, and travel claims management.
              </p>
            </div>

            {/* Human Resources */}
            <div className="bg-white/10 backdrop-blur-sm rounded-[20px] p-6 hover:bg-white/15 transition-all duration-300 border border-white/20 relative">
              <div className="absolute top-4 right-4 bg-[#CC0000] text-white px-3 py-1 rounded-full text-xs">
                Coming Soon
              </div>
              <Users className="w-14 h-14 text-[#F9A826] mb-4" strokeWidth={1.5} />
              <h3 className="text-white text-xl mb-3">Human Resources</h3>
              <p className="text-white/80 leading-relaxed text-sm">
                Onboarding, forms, employee requests, classification and compensation support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — OUR SERVICE MODEL */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-8">
          <h2 className="text-[#0A1A3F] text-4xl mb-4 text-center">How We Deliver Services</h2>
          <p className="text-[#4A4A4A] text-center text-lg mb-12 max-w-[800px] mx-auto">
            SFBRN follows a standardized Service Management Framework (ITSM) combining processes from industry best practices and CSU system guidelines.
          </p>

          {/* Service Delivery Process */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#0A1A3F] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl">1</span>
              </div>
              <h3 className="text-[#0A1A3F] text-xl mb-3">Request Submission</h3>
              <p className="text-[#4A4A4A]">
                Users submit service requests through the portal, email, or phone.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#F9A826] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl">2</span>
              </div>
              <h3 className="text-[#0A1A3F] text-xl mb-3">Routing to Team</h3>
              <p className="text-[#4A4A4A]">
                Requests are automatically routed to the correct delivery team based on service type.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#CC0000] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl">3</span>
              </div>
              <h3 className="text-[#0A1A3F] text-xl mb-3">Resolution & Follow-up</h3>
              <p className="text-[#4A4A4A]">
                Teams resolve requests and follow up to ensure satisfaction and closure.
              </p>
            </div>
          </div>

          {/* Service Guarantees */}
          <div className="bg-[#F5F6F8] rounded-[24px] p-8">
            <h3 className="text-[#0A1A3F] text-2xl mb-6 text-center">This Ensures:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="text-center">
                <Target className="w-10 h-10 text-[#0A1A3F] mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-[#4A4A4A]">Clear service expectations</p>
              </div>
              <div className="text-center">
                <Users2 className="w-10 h-10 text-[#0A1A3F] mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-[#4A4A4A]">Consistent delivery across campuses</p>
              </div>
              <div className="text-center">
                <Eye className="w-10 h-10 text-[#0A1A3F] mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-[#4A4A4A]">Transparent service tiers</p>
              </div>
              <div className="text-center">
                <ArrowRight className="w-10 h-10 text-[#0A1A3F] mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-[#4A4A4A]">Efficient routing to teams</p>
              </div>
              <div className="text-center">
                <TrendingUp className="w-10 h-10 text-[#0A1A3F] mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-[#4A4A4A]">Continuous improvement</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — OUR COMMITMENT */}
      <section className="py-20 bg-[#F5F6F8]">
        <div className="max-w-[1200px] mx-auto px-8">
          <h2 className="text-[#0A1A3F] text-4xl mb-4 text-center">Our Commitment to the CSU Community</h2>
          <p className="text-[#4A4A4A] text-center text-lg mb-12 max-w-[700px] mx-auto">
            The values that guide every service interaction and decision we make
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="p-6 text-center hover:shadow-xl transition-all duration-300">
              <Award className="w-12 h-12 text-[#0A1A3F] mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-[#0A1A3F] mb-2">Service Excellence</h3>
              <p className="text-[#4A4A4A] text-sm">
                Delivering high-quality, reliable services every time
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-all duration-300">
              <Eye className="w-12 h-12 text-[#0A1A3F] mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-[#0A1A3F] mb-2">Transparency</h3>
              <p className="text-[#4A4A4A] text-sm">
                Clear communication and open processes
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-all duration-300">
              <Heart className="w-12 h-12 text-[#0A1A3F] mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-[#0A1A3F] mb-2">Accessibility</h3>
              <p className="text-[#4A4A4A] text-sm">
                Services available to all who need them
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-all duration-300">
              <Users2 className="w-12 h-12 text-[#0A1A3F] mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-[#0A1A3F] mb-2">Collaborative Problem Solving</h3>
              <p className="text-[#4A4A4A] text-sm">
                Working together to find the best solutions
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-all duration-300">
              <TrendingUp className="w-12 h-12 text-[#0A1A3F] mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-[#0A1A3F] mb-2">Continuous Improvement</h3>
              <p className="text-[#4A4A4A] text-sm">
                Always seeking ways to enhance our services
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION 7 — CONTACT & SUPPORT */}
      <section className="py-20 bg-white">
        <div className="max-w-[1000px] mx-auto px-8">
          <Card className="p-12 shadow-xl">
            <div className="text-center mb-10">
              <h2 className="text-[#0A1A3F] text-4xl mb-4">Contact & Support</h2>
              <p className="text-[#4A4A4A] text-lg">
                We're here to help. Reach out to us through any of the following channels.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <div className="text-center p-4 bg-[#F5F6F8] rounded-[16px]">
                <Mail className="w-10 h-10 text-[#0A1A3F] mx-auto mb-3" strokeWidth={1.5} />
                <h4 className="text-[#0A1A3F] mb-2">Email Support</h4>
                <a href="mailto:support@sfbrn.edu" className="text-[#CC0000] hover:underline text-sm">
                  support@sfbrn.edu
                </a>
              </div>

              <div className="text-center p-4 bg-[#F5F6F8] rounded-[16px]">
                <Phone className="w-10 h-10 text-[#0A1A3F] mx-auto mb-3" strokeWidth={1.5} />
                <h4 className="text-[#0A1A3F] mb-2">Phone</h4>
                <a href="tel:+1-555-123-4567" className="text-[#CC0000] hover:underline text-sm">
                  (555) 123-4567
                </a>
              </div>

              <div className="text-center p-4 bg-[#F5F6F8] rounded-[16px]">
                <HelpCircle className="w-10 h-10 text-[#0A1A3F] mx-auto mb-3" strokeWidth={1.5} />
                <h4 className="text-[#0A1A3F] mb-2">FAQs</h4>
                <a href="#faqs" className="text-[#CC0000] hover:underline text-sm">
                  View FAQs
                </a>
              </div>

              <div className="text-center p-4 bg-[#F5F6F8] rounded-[16px]">
                <FileText className="w-10 h-10 text-[#0A1A3F] mx-auto mb-3" strokeWidth={1.5} />
                <h4 className="text-[#0A1A3F] mb-2">Submit Request</h4>
                <button onClick={() => onNavigate('home')} className="text-[#CC0000] hover:underline text-sm">
                  Request Portal
                </button>
              </div>
            </div>

            <div className="text-center">
              <Button
                onClick={() => onNavigate('home')}
                className="bg-[#CC0000] hover:bg-[#A00000] text-white px-10 py-6 h-auto shadow-lg transition-all hover:shadow-xl mr-4"
              >
                Browse Service Catalog
              </Button>
              <Button
                variant="outline"
                className="bg-white border-2 border-[#0A1A3F] text-[#0A1A3F] hover:bg-[#F5F6F8] px-10 py-6 h-auto shadow-lg transition-all hover:shadow-xl"
              >
                <a href="mailto:support@sfbrn.edu">Contact Support</a>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
