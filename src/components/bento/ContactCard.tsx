import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { Send, Mail, MapPin } from "lucide-react";

export function ContactCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Entrance animation
    gsap.fromTo(
      card,
      { opacity: 0, x: -100 },
      { opacity: 1, x: 0, duration: 0.8, ease: "expo.out", delay: 0.4 },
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

  // Magnetic button effect
  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(button, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });
    };

    button.addEventListener("mousemove", handleMouseMove);
    button.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      button.removeEventListener("mousemove", handleMouseMove);
      button.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="bento-card col-span-1 row-span-1 p-6 tilt-card float-animation opacity-0"
    >
      <div className="h-full flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">Связаться</h3>
          <p className="text-xs text-gray-400 mb-4">Готов к новым проектам</p>
        </div>

        {/* Telegram Button with pulse */}
        <a
          ref={buttonRef}
          href="https://t.me/your_username"
          target="_blank"
          rel="noopener noreferrer"
          className="pulse-button relative w-full py-4 px-6 rounded-xl bg-gradient-to-r from-red-600 to-red-500 text-white font-semibold flex items-center justify-center gap-3 hover:from-red-500 hover:to-red-400 transition-all duration-300 group"
        >
          <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          <span>Написать в Telegram</span>
        </a>

        {/* Additional contact info */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Mail className="w-4 h-4 text-red-500" />
            <span>nnaarraa@mail.ru</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <MapPin className="w-4 h-4 text-red-500" />
            <span>Санкт-Петербург</span>
          </div>
        </div>
      </div>
    </div>
  );
}
