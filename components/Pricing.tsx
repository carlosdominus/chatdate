import React from 'react';
import { Button } from './ui/Button';
import { Check } from 'lucide-react';

interface PricingCardProps {
  title: string;
  price: string;
  priceValue: string;
  oldPrice: string;
  description: string;
  features: string[];
  gradient: string;
  buttonLink: string;
}

const PricingCard: React.FC<PricingCardProps> = ({ 
  title, 
  price, 
  priceValue,
  oldPrice, 
  description, 
  features, 
  gradient,
  buttonLink
}) => {
  return (
    <div className={`relative flex flex-col p-1 rounded-[2rem] bg-gradient-to-b ${gradient} shadow-2xl flex-1 max-w-md w-full`}>
      <div className="bg-[#111113] rounded-[1.9rem] h-full p-8 flex flex-col items-center text-center relative overflow-hidden">
        {/* Card Content */}
        <div className="relative z-10 w-full flex flex-col h-full">
            <h3 className="text-2xl font-bold text-white mb-2 font-display">{title}</h3>
            <p className="text-gray-400 text-sm mb-8 h-10">{description}</p>
            
            <div className="mb-8">
                <span className="text-red-400 font-bold text-sm line-through block mb-1">DE {oldPrice} POR</span>
                <div className="text-white font-bold text-2xl flex items-center justify-center gap-1">
                    {price}
                    <span className="text-5xl md:text-6xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        {priceValue}
                    </span>
                    <span className="text-xl text-gray-500 self-end mb-2">/ano</span>
                </div>
            </div>

            <div className="w-full h-px bg-white/10 mb-8" />

            <ul className="space-y-4 mb-10 text-left w-full flex-1">
                {features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-300 text-sm">
                        <div className="mt-0.5 p-0.5 bg-blue-500/20 rounded-full">
                            <Check className="w-4 h-4 text-blue-400" />
                        </div>
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>

            <Button href={buttonLink} fullWidth className="!py-3 !text-base">Assinar Agora</Button>
        </div>
        
        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      </div>
    </div>
  );
};

export const Pricing: React.FC = () => {
  return (
    <section id="oferta" className="py-24 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white font-bold text-2xl">
                C
            </div>
        </div>
        
        <h2 className="font-display font-bold text-4xl md:text-6xl text-center mb-16 text-white tracking-tight">
          Escolha Seu Plano:
        </h2>

        <div className="flex flex-col lg:flex-row justify-center gap-8 w-full max-w-5xl items-stretch">
            <PricingCard 
                title="ChatDate Global"
                description="Funciona em todos idiomas. Ideal se você mora fora ou vai viajar."
                oldPrice="R$ 4.799"
                price="R$"
                priceValue="87"
                features={[
                    "Acesso a todas as funcionalidades",
                    "Curso Dominando o ChatDate",
                    "Método Vilaverde Online",
                    "Template do Tinder Sedutor",
                    "Checklist do Instagram Irresistivel",
                    "Hotseats Mensais",
                    "The Social Circle",
                    "Suporte Exclusivo"
                ]}
                gradient="from-blue-600/50 to-blue-900/10"
                buttonLink="https://pay.hotmart.com/"
            />

            <PricingCard 
                title="ChatDate BR"
                description="Funciona somente em português. Ideal se você mora no Brasil."
                oldPrice="R$ 800"
                price="R$"
                priceValue="297"
                features={[
                    "Acesso a todas as funcionalidades",
                    "Curso Dominando o ChatDate",
                    "Método Vilaverde Online",
                    "Template do Tinder Sedutor",
                    "Checklist do Instagram Irresistivel",
                    "Hotseats Mensais",
                    "The Social Circle",
                    "Suporte Exclusivo"
                ]}
                gradient="from-purple-600/50 to-purple-900/10"
                buttonLink="https://pay.hotmart.com/"
            />
        </div>
      </div>
    </section>
  );
};