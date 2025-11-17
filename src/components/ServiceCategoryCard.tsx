import React from 'react';
import { ArrowRight, LucideIcon } from 'lucide-react';

interface ServiceCategoryCardProps {
  title: string;
  services: string[];
  icon: LucideIcon;
  comingSoon?: boolean;
}

export function ServiceCategoryCard({ title, services, icon: Icon, comingSoon }: ServiceCategoryCardProps) {
  return (
    <div className="bg-[#0A1A3F] rounded-[24px] shadow-lg hover:shadow-2xl transition-all duration-300 p-8 flex flex-col gap-6 w-full min-h-[260px] cursor-pointer group hover:-translate-y-1 relative overflow-hidden">
      {comingSoon && (
        <div className="absolute top-4 right-4 bg-[#F9A826] text-white px-3 py-1 rounded-full text-xs">
          Coming Soon
        </div>
      )}
      
      <div className="flex items-start gap-4">
        <Icon className="w-12 h-12 text-white flex-shrink-0" strokeWidth={1.5} />
        <h3 className="text-white text-2xl">{title}</h3>
      </div>

      <ul className="flex flex-col gap-2 flex-grow">
        {services.map((service) => (
          <li key={service} className="text-white opacity-80 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#F9A826] rounded-full"></span>
            {service}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2 text-white group-hover:gap-3 transition-all duration-300">
        <span className="border-b border-transparent group-hover:border-white transition-all">
          View Services
        </span>
        <ArrowRight className="w-4 h-4" />
      </div>
    </div>
  );
}
