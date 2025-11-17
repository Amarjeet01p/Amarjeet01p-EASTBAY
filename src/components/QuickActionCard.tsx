import React from 'react';
import { LucideIcon } from 'lucide-react';

interface QuickActionCardProps {
  icon: LucideIcon;
  title: string;
}

export function QuickActionCard({ icon: Icon, title }: QuickActionCardProps) {
  return (
    <div className="bg-white rounded-[20px] shadow-md hover:shadow-xl transition-all duration-300 p-8 flex flex-col items-center justify-center gap-4 w-[240px] h-[220px] cursor-pointer group border-2 border-transparent hover:border-[#F9A826]">
      <Icon className="w-[70px] h-[70px] text-[#0A1A3F] group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
      <h3 className="text-[#0A1A3F] text-center">{title}</h3>
    </div>
  );
}
