import { useRef, useEffect } from "react";
import { gsap } from "gsap";

const technologies = [
  { name: "React", icon: "⚛️", color: "#61DAFB" },
  { name: "Next.js", icon: "▲", color: "#FFFFFF" },
  { name: "TypeScript", icon: "📘", color: "#3178C6" },
  { name: "Node.js", icon: "🟢", color: "#339933" },

  { name: "HTML", icon: "📄", color: "#E34F26" },
  { name: "CSS", icon: "🎨", color: "#1572B6" },
  { name: "SCSS", icon: "💅", color: "#CC6699" },
  { name: "BEM", icon: "🧱", color: "#000000" },
  { name: "MUI", icon: "🟦", color: "#007FFF" },

  { name: "Git", icon: "📦", color: "#F05032" },
  { name: "Figma", icon: "🎨", color: "#F24E1E" },
];

export function StackCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Entrance animation
    gsap.fromTo(
      card,
      { opacity: 0, y: 100 },
      { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", delay: 0.3 },
    );

    // Stagger animation for icons
    const icons = iconsRef.current?.children;
    if (icons) {
      gsap.fromTo(
        icons,
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: "back.out(1.7)",
          delay: 0.6,
        },
      );
    }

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
      className="bento-card col-span-1 row-span-2 p-6 tilt-card float-animation-delay-2 opacity-0"
    >
      <div className="h-full flex flex-col">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white mb-1">
            Стек технологий
          </h3>
          <p className="text-xs text-gray-400">
            Инструменты, которыми я владею
          </p>
        </div>

        <div
          ref={iconsRef}
          className="flex-1 grid grid-cols-3 gap-3 content-start"
        >
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="tech-icon flex flex-col items-center gap-1 p-2 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/50 hover:bg-red-500/10 transition-all duration-300 cursor-pointer group"
              title={tech.name}
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">
                {tech.icon}
              </span>
              <span className="text-[10px] text-gray-400 text-center leading-tight">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>Всего технологий</span>
            <span className="text-red-500 font-semibold">
              {technologies.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
