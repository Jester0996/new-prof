import { useRef, useEffect } from "react";
import { gsap } from "gsap";

export function HeroCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Entrance animation
    gsap.fromTo(
      card,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.8, ease: "expo.out", delay: 0 },
    );

    // 3D tilt effect on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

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
    <div
      ref={cardRef}
      className="bento-card col-span-2 row-span-2 p-8 flex flex-col justify-between min-h-[400px] tilt-card float-animation opacity-0"
    >
      <div className="flex items-start justify-between">
        <div ref={textRef} className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs text-red-400 font-medium">
              Доступен для работы
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Привет, я <span className="text-red-500">Николай</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-md">
            Frontend-разработчик, создающий цифровые продукты, которые решают
            бизнес-задачи
          </p>
        </div>
        <div className="relative">
          <img
            ref={imageRef}
            src="/profile1.jpg"
            alt="Profile"
            className="w-24 h-24 md:w-32 md:h-32 rounded-2xl object-cover border-2 border-white/10"
          />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            <span className="text-2xl font-bold text-white">3+</span>
            <span className="text-sm text-gray-400">лет опыта</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            <span className="text-2xl font-bold text-white">10+</span>
            <span className="text-sm text-gray-400">проектов</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            <span className="text-2xl font-bold text-white">3+</span>
            <span className="text-sm text-gray-400">клиентов</span>
          </div>
        </div>
      </div>
    </div>
  );
}
