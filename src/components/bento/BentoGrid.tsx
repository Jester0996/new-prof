import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { HeroCard } from './HeroCard';
import { CaseCard } from './CaseCard';
import { StackCard } from './StackCard';
import { ContactCard } from './ContactCard';
import { AboutCard } from './AboutCard';

export function BentoGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    // Parallax effect on scroll
    const cards = grid.querySelectorAll('.bento-card');
    
    const handleScroll = () => {
      const scrollY = window.scrollY;
      
      cards.forEach((card, index) => {
        const speed = 0.05 + (index * 0.02);
        const yPos = scrollY * speed;
        
        gsap.to(card, {
          y: -yPos,
          duration: 0.3,
          ease: 'power1.out',
        });
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Портфолио <span className="text-red-500">Frontend</span> разработчика
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Создаю современные веб-приложения, которые решают реальные бизнес-задачи
          </p>
        </div>

        {/* Bento Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-min"
        >
          {/* Hero Card - Large, spans 2x2 */}
          <HeroCard />
          
          {/* Case Study Card - Wide, spans 2x1 */}
          <CaseCard />
          
          {/* Stack Card - Tall, spans 1x2 */}
          <StackCard />
          
          {/* Contact Card - Regular, spans 1x1 */}
          <ContactCard />
          
          {/* About Card - Regular, spans 1x1 */}
          <AboutCard />
        </div>
      </div>
    </section>
  );
}
