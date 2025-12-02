import React from 'react';
import { Badge } from './ui/Badge';
import { MessageCircle, Instagram, Heart, Globe, MessageSquare } from 'lucide-react';

export const Integrations: React.FC = () => {
  return (
    <section className="py-24 bg-secondary flex flex-col items-center overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col items-center text-center">
        <Badge variant="light">Integrações</Badge>
        
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-6 tracking-tight max-w-4xl">
          <span className="text-gradient-light">
            Use o ChatDate com seus principais aplicativos
          </span>
        </h2>
        
        <p className="text-gray-600 text-lg md:text-xl font-medium max-w-2xl mb-16">
          O ChatDate funciona dentro do WhatsApp e você pode usá-lo para analisar suas conversas em qualquer aplicativo.
        </p>

        {/* Integration Grid */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-80 hover:opacity-100 transition-opacity duration-500">
          <div className="p-6 bg-white rounded-[2rem] shadow-sm flex items-center justify-center w-24 h-24 md:w-32 md:h-32">
             <Instagram className="w-12 h-12 md:w-16 md:h-16 text-pink-600" />
          </div>
          <div className="p-6 bg-white rounded-[2rem] shadow-sm flex items-center justify-center w-24 h-24 md:w-32 md:h-32 transform -translate-y-4">
             <MessageCircle className="w-12 h-12 md:w-16 md:h-16 text-green-500" />
          </div>
          <div className="p-6 bg-white rounded-[2rem] shadow-sm flex items-center justify-center w-24 h-24 md:w-32 md:h-32">
             <Heart className="w-12 h-12 md:w-16 md:h-16 text-red-500 fill-current" />
          </div>
          <div className="p-6 bg-white rounded-[2rem] shadow-sm flex items-center justify-center w-24 h-24 md:w-32 md:h-32 transform -translate-y-4">
             <MessageSquare className="w-12 h-12 md:w-16 md:h-16 text-yellow-500" />
          </div>
          <div className="p-6 bg-white rounded-[2rem] shadow-sm flex items-center justify-center w-24 h-24 md:w-32 md:h-32">
             <Globe className="w-12 h-12 md:w-16 md:h-16 text-blue-500" />
          </div>
        </div>

        {/* Features Row */}
        <div className="flex flex-col md:flex-row gap-8 mt-20 text-gray-800 font-semibold text-sm md:text-base">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-dark rounded-full flex items-center justify-center text-white text-xs">✓</div>
            <span>Respostas Imediatas</span>
          </div>
          <div className="hidden md:block w-px bg-gray-300 h-6" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-dark rounded-full flex items-center justify-center text-white text-xs">✓</div>
            <span>Diretamente no WhatsApp</span>
          </div>
          <div className="hidden md:block w-px bg-gray-300 h-6" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-dark rounded-full flex items-center justify-center text-white text-xs">✓</div>
            <span>Completamente Personalizado</span>
          </div>
        </div>
      </div>
    </section>
  );
};