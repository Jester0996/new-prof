import { useEffect } from "react";
import { gsap } from "gsap";
import { BentoGrid } from "./components/bento";
import "./App.css";

function App() {
  useEffect(() => {
    // Initial page load animation
    gsap.fromTo(
      "body",
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: "power2.out" },
    );
  }, []);

  return (
    <div className="min-h-screen gradient-bg text-white overflow-x-hidden">
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Main content */}
      <main className="relative z-10">
        <BentoGrid />

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-white/10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2026 Николай. Все права защищены.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-red-500 transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-red-500 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-red-500 transition-colors"
              >
                Telegram
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
