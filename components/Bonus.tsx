import React from 'react';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

export const Bonus: React.FC = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-blue-100 blur-[100px] rounded-full opacity-60" />
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-pink-100 blur-[100px] rounded-full opacity-60" />
        </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        <Badge variant="light">Bônus</Badge>
        
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-6 tracking-tight text-gray-900 max-w-4xl leading-tight">
          Não adianta ter uma Ferrari se você não sabe dirigir…
        </h2>
        
        <p className="text-gray-500 text-lg md:text-xl font-medium max-w-2xl mb-16">
          Por isso você vai receber 2 treinamentos exclusivos junto com o ChatDate
        </p>

        <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl">
            {/* Bonus Card 1 */}
            <div className="flex-1 bg-white rounded-[2rem] p-8 shadow-xl border border-gray-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500" />
                <div className="h-48 rounded-2xl overflow-hidden mb-8 relative">
                    <img src="https://picsum.photos/600/400?random=5" alt="Bonus Course 1" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </div>
                <div className="text-left">
                    <div className="text-sm font-bold text-blue-600 mb-2 uppercase tracking-wider">Curso Bônus #1</div>
                    <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">Dominando o ChatDate</h3>
                    <p className="text-gray-500">Curso te ensinando todos os truques do ChatDate e como usar 100% do potencial dele para maximizar seus encontros.</p>
                </div>
            </div>

            {/* Bonus Card 2 */}
            <div className="flex-1 bg-white rounded-[2rem] p-8 shadow-xl border border-gray-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-500 to-orange-500" />
                <div className="h-48 rounded-2xl overflow-hidden mb-8 relative">
                    <img src="https://picsum.photos/600/400?random=6" alt="Bonus Course 2" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </div>
                <div className="text-left">
                    <div className="text-sm font-bold text-pink-600 mb-2 uppercase tracking-wider">Curso Bônus #2</div>
                    <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">Método Vilaverde Online</h3>
                    <p className="text-gray-500">Treinamento completo de Instagram e Tinder para você criar um perfil magnético e irresistível.</p>
                </div>
            </div>
        </div>

        <div className="mt-16 w-full max-w-sm">
            <Button href="#oferta" fullWidth>Quero Usar Agora</Button>
        </div>
      </div>
    </section>
  );
};