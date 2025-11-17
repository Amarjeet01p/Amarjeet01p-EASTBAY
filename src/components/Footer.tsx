import React from 'react';

export function Footer() {
  return (
    <footer className="bg-[#0A1A3F] text-white py-12">
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Contact Us */}
          <div>
            <h4 className="mb-4 opacity-100">Contact Us</h4>
            <ul className="space-y-2 opacity-70">
              <li>
                <a href="mailto:support@sfbrn.edu" className="hover:opacity-100 transition-opacity">
                  support@sfbrn.edu
                </a>
              </li>
              <li>
                <a href="tel:+1-555-123-4567" className="hover:opacity-100 transition-opacity">
                  (555) 123-4567
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 opacity-100">Support</h4>
            <ul className="space-y-2 opacity-70">
              <li>
                <a href="#email" className="hover:opacity-100 transition-opacity">
                  Support Email
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:opacity-100 transition-opacity">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="mb-4 opacity-100">Policies & Accessibility</h4>
            <ul className="space-y-2 opacity-70">
              <li>
                <a href="#privacy" className="hover:opacity-100 transition-opacity">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#accessibility" className="hover:opacity-100 transition-opacity">
                  Accessibility
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:opacity-100 transition-opacity">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 opacity-100">Quick Links</h4>
            <ul className="space-y-2 opacity-70">
              <li>
                <a href="https://www.sonoma.edu" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">
                  Sonoma State University
                </a>
              </li>
              <li>
                <a href="https://www.sfsu.edu" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">
                  San Francisco State University
                </a>
              </li>
              <li>
                <a href="https://www.csueastbay.edu" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">
                  CSU East Bay
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom line */}
        <div className="border-t border-white border-opacity-20 pt-6">
          <p className="text-center opacity-60 text-sm">
            © 2025 SF Bay Area Network — Serving Sonoma State University, San Francisco State University, and CSU East Bay. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
