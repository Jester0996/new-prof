import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ExternalLink } from "lucide-react";

export function CaseCard() {
  const cardRef = useRef<HTMLAnchorElement>(null); // ← Изменено с HTMLDivElement на HTMLAnchorElement
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Entrance animation
    gsap.fromTo(
      card,
      { opacity: 0, x: 100 },
      { opacity: 1, x: 0, duration: 0.8, ease: "expo.out", delay: 0.2 },
    );

    // 3D tilt effect
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 25;
      const rotateY = (centerX - x) / 25;

      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.3,
        ease: "power2.out",
        transformPerspective: 1000,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <a
      href="https://chicken-shop-blush.vercel.app/"
      target="_blank"
      rel="noopener noreferrer"
      className="bento-card col-span-2 row-span-1 p-0 overflow-hidden tilt-card float-animation-delay-1 opacity-0 group cursor-pointer block"
      ref={cardRef} // ← Теперь тип совпадает
    >
      <div className="relative h-full min-h-[200px]">
        {/* Background Image */}
        <div ref={imageRef} className="absolute inset-0 overflow-hidden">
          <img
            src="/chicken.jpg"
            alt="E-commerce Platform"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 p-6 h-full flex flex-col justify-end">
          <div className="flex items-start justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-red-500/20 border border-red-500/30 mb-3">
                <span className="text-xs text-red-400 font-medium">
                  Лучший проект
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">
                Chicken Shop
              </h3>
              <p className="text-sm text-gray-400">Современный магазин</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-red-500 transition-colors duration-300">
              <ExternalLink className="w-5 h-5 text-white" />
            </div>
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {["React", "TypeScript", "Next.js"].map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs rounded-md bg-white/10 text-gray-300 border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
}
