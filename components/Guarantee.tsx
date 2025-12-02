import React from 'react';
import { Badge } from './ui/Badge';
import { ShieldCheck } from 'lucide-react';

export const Guarantee: React.FC = () => {
  return (
    <section className="py-24 bg-dark relative border-t border-white/5">
      <div className="container mx-auto px-4 flex flex-col items-center text-center">
        <Badge variant="dark">Risco Zero</Badge>
        
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 text-white tracking-tight">
          Garantia de 15 dias
        </h2>

        <div className="relative mb-10">
            <div className="absolute inset-0 bg-blue-500/20 blur-[50px] rounded-full" />
            <ShieldCheck className="relative w-24 h-24 md:w-32 md:h-32 text-blue-400" strokeWidth={1} />
        </div>
        
        <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
          <span className="text-white font-semibold">Teste o ChatDate por 15 dias sem compromisso</span>, se você não gostar nós vamos te reembolsar 100% do valor investido.
        </p>

        {/* Scrolling Text Circle Animation (Simulated with simple text for now) */}
        <div className="mt-12 opacity-30">
            <p className="text-xs uppercase tracking-[0.3em] text-blue-300 animate-pulse">Garantia Incondicional • 15 Dias • Risco Zero</p>
        </div>
      </div>
    </section>
  );
};