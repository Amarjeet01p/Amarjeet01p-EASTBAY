import React from 'react';
import { FileText } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="bg-[#071226] py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Icon */}
          <div className="flex-shrink-0">
            <FileText className="w-32 h-32 text-white opacity-20" strokeWidth={1} />
          </div>

          {/* Content */}
          <div className="flex-grow">
            <h2 className="text-white text-3xl mb-6">
              What Is the SF Bay Area Network Service Catalog?
            </h2>
            <p className="text-white opacity-90 leading-relaxed text-lg">
              The SF Bay Area Network is a collaborative service partnership connecting Sonoma State University, San Francisco State University, and California State University, East Bay. Our unified Service Catalog provides a transparent, service-oriented approach across IT, Procurement, Accounts Payable, and HR. Based on IT Service Management best practices, this catalog ensures consistency, clarity, and efficiency across all three campuses.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
