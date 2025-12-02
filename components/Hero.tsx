import React from 'react';
import { Button } from './ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-dark pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden flex flex-col items-center">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-[20%] w-[800px] h-[800px] bg-purple-600/20 blur-[120px] rounded-full mix-blend-screen animate-pulse" />
        <div className="absolute bottom-0 -right-[20%] w-[800px] h-[800px] bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center max-w-4xl">
        <div className="flex items-center gap-2 mb-8 animate-fade-in-up">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
            C
          </div>
          <span className="text-gray-200 font-display font-semibold text-xl tracking-tight">ChatDate</span>
        </div>

        <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight mb-6">
          <span className="text-gradient-dark">
            Não sabe o que responder no story dela?
          </span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mb-10 leading-relaxed">
          É só enviar o print do story que o ChatDate vai te dar 3 opções de mensagens criativas e específicas para ela
        </p>

        <div className="w-full max-w-sm mb-16">
          <Button href="#oferta" fullWidth>Quero Usar Agora</Button>
        </div>

        {/* Mockups Container */}
        <div className="relative w-full max-w-5xl mx-auto mt-8 perspective-1000">
           {/* Placeholder for Phone Mockups */}
           <div className="relative flex justify-center items-end h-[400px] md:h-[600px]">
              {/* Central Phone */}
              <div className="relative z-20 w-[280px] md:w-[350px] h-full bg-gray-800 rounded-[3rem] border-8 border-gray-900 shadow-2xl overflow-hidden transform translate-y-10">
                 <div className="absolute inset-0 bg-gray-700 flex flex-col items-center justify-center p-4">
                    <img 
                      src="https://picsum.photos/350/700?random=1" 
                      alt="App Interface" 
                      className="w-full h-full object-cover rounded-2xl opacity-80 hover:opacity-100 transition-opacity duration-500"
                    />
                    <div className="absolute bottom-10 left-4 right-4 bg-blue-600/90 backdrop-blur-md p-4 rounded-xl text-white text-sm shadow-lg">
                      <p>🔥 "Essa foto merece um Oscar ou um pedido de casamento? 🤔"</p>
                    </div>
                 </div>
              </div>

              {/* Floating Elements (Messages) */}
              <div className="absolute top-[20%] left-0 md:-left-12 z-30 bg-[#1786ff] text-white p-4 rounded-2xl rounded-bl-none shadow-xl max-w-[250px] transform -rotate-6 animate-bounce duration-[3000ms]">
                <p className="font-medium text-sm md:text-base">Eu ia falar que você ficou linda nessa foto, mas teve uma coisa que me deixou preocupado...🤔</p>
              </div>

              <div className="absolute top-[40%] right-0 md:-right-12 z-30 bg-[#1786ff] text-white p-4 rounded-2xl rounded-br-none shadow-xl max-w-[250px] transform rotate-6 animate-bounce duration-[4000ms]">
                <p className="font-medium text-sm md:text-base">Se Hollywood pegar fogo dnv, já sei de quem foi a culpa🔥👀</p>
              </div>
           </div>
           
           {/* Glow Effect under phone */}
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[100px] bg-blue-500/30 blur-[80px] rounded-full" />
        </div>
      </div>
    </section>
  );
};