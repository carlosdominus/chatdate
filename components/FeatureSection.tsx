import React from 'react';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

interface FeatureItemProps {
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ badge, title, description, image, imageAlt, reverse }) => {
  return (
    <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-24 py-16 lg:py-24`}>
      <div className="flex-1 flex flex-col items-start text-left">
        <Badge variant="dark">{badge}</Badge>
        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-gradient-dark mb-6 leading-tight">
          {title}
        </h3>
        <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
          {description}
        </p>
        <div className="mt-8">
            <Button href="#oferta" className="!py-3 !px-6 !text-base">Quero Usar Agora</Button>
        </div>
      </div>
      
      <div className="flex-1 w-full max-w-lg lg:max-w-none">
        <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-4 lg:p-8 shadow-2xl">
          <img 
            src={image} 
            alt={imageAlt} 
            className="w-full h-auto rounded-2xl shadow-lg transform transition-transform hover:scale-[1.02] duration-500"
          />
          {/* Decorative Gradient Behind Image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/20 blur-[100px] -z-10 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export const FeatureSection: React.FC = () => {
  return (
    <section className="bg-dark text-white py-12 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <FeatureItem
          badge="Modo Conversa"
          title="Nunca mais seja ignorado por mandar uma mensagem clichê"
          description="Toda mulher recebe dezenas de mensagens por dia no tinder, mas agora você vai ser o mais criativo de todos. O ChatDate vai gerar uma resposta que faz as mulheres te enviarem a primeira mensagem."
          image="https://picsum.photos/800/600?random=2"
          imageAlt="Conversation Mode Interface"
        />
        
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent my-8" />

        <FeatureItem
          badge="Termômetro da Conversa"
          title="Ela está interessada ou só está sendo simpática?"
          description="O ChatDate tem um termômetro em tempo real da conversa. Te dizendo se é hora de esquentar a conversa ou dar uma diminuída na intensidade. Nunca mais fique na dúvida."
          image="https://picsum.photos/800/600?random=3"
          imageAlt="Interest Thermometer"
          reverse
        />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent my-8" />

        <FeatureItem
          badge="Modo Abordagem"
          title="Quer abordar uma mulher mas não sabe o que dizer?"
          description="Mande um áudio explicando a situação que o ChatDate vai te dar frase perfeita para começar a conversa. Seja em um bar, na academia ou na rua."
          image="https://picsum.photos/800/600?random=4"
          imageAlt="Approach Mode"
        />
      </div>
    </section>
  );
};