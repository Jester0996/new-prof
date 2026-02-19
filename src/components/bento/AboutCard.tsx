import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Code2, Lightbulb, Rocket } from 'lucide-react';

export function AboutCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Entrance animation
    gsap.fromTo(card, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', delay: 0.5 }
    );

    // 3D tilt effect
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 30;
      const rotateY = (centerX - x) / 30;

      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.3,
        ease: 'power2.out',
        transformPerspective: 1000,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const features = [
    {
      icon: Code2,
      title: 'Чистый код',
      description: 'Пишу поддерживаемый и масштабируемый код',
    },
    {
      icon: Lightbulb,
      title: 'Креативность',
      description: 'Нахожу нестандартные решения для сложных задач',
    },
    {
      icon: Rocket,
      title: 'Производительность',
      description: 'Оптимизирую приложения для максимальной скорости',
    },
  ];

  return (
    <div 
      ref={cardRef}
      className="bento-card col-span-1 row-span-1 p-6 tilt-card float-animation-delay-1 opacity-0"
    >
      <div className="h-full flex flex-col">
        <h3 className="text-lg font-semibold text-white mb-4">Обо мне</h3>
        
        <div className="flex-1 space-y-3">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-4 h-4 text-red-500" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-white">{feature.title}</h4>
                <p className="text-xs text-gray-400">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
