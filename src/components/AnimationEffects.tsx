import { useEffect, useRef } from 'react';

// Matrix Rain Effect Component
export const MatrixRain = () => {
  const matrixRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const matrix = matrixRef.current;
    if (!matrix) return;

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const drops: number[] = [];
    
    // Create matrix drops
    for (let i = 0; i < 50; i++) {
      const drop = document.createElement('div');
      drop.className = 'absolute text-primary font-mono text-xs opacity-60 animate-matrix-rain';
      drop.style.left = Math.random() * 100 + '%';
      drop.style.animationDelay = Math.random() * 8 + 's';
      drop.style.animationDuration = (8 + Math.random() * 4) + 's';
      drop.textContent = chars[Math.floor(Math.random() * chars.length)];
      matrix.appendChild(drop);
    }

    return () => {
      if (matrix) {
        matrix.innerHTML = '';
      }
    };
  }, []);

  return (
    <div 
      ref={matrixRef}
      className="absolute inset-0 pointer-events-none overflow-hidden opacity-20"
    />
  );
};

// Particles Effect Component
export const ParticleField = ({ count = 30 }) => {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 15 + 's';
      particle.style.animationDuration = (10 + Math.random() * 10) + 's';
      
      // Random colors between primary, secondary, and accent
      const colors = ['var(--primary)', 'var(--secondary)', 'var(--accent)'];
      particle.style.backgroundColor = `hsl(${colors[Math.floor(Math.random() * colors.length)]})`;
      
      container.appendChild(particle);
    }

    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [count]);

  return <div ref={particlesRef} className="particles" />;
};

// Scan Line Effect Component
export const ScanLine = () => {
  return <div className="scan-line" />;
};

// Typing Text Effect Component
export const TypingText = ({ 
  text, 
  speed = 100, 
  className = "",
  onComplete 
}: {
  text: string;
  speed?: number;
  className?: string;
  onComplete?: () => void;
}) => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    let index = 0;
    element.textContent = '';
    
    const timer = setInterval(() => {
      if (index < text.length) {
        element.textContent += text[index];
        index++;
      } else {
        clearInterval(timer);
        if (onComplete) onComplete();
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, onComplete]);

  return (
    <div 
      ref={textRef}
      className={`animate-typing ${className}`}
    />
  );
};

// Glitch Text Effect Component
export const GlitchText = ({ 
  children, 
  className = "",
  trigger = "hover" 
}: {
  children: React.ReactNode;
  className?: string;
  trigger?: "hover" | "always";
}) => {
  const glitchClass = trigger === "always" ? "animate-glitch" : "animate-glitch-hover";
  
  return (
    <div className={`relative ${glitchClass} ${className}`}>
      <div className="relative z-10">{children}</div>
      <div className="absolute inset-0 text-accent opacity-80 -translate-x-1">
        {children}
      </div>
      <div className="absolute inset-0 text-secondary opacity-60 translate-x-1">
        {children}
      </div>
    </div>
  );
};

// Holographic Effect Component
export const HolographicCard = ({ 
  children, 
  className = "" 
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={`holographic ${className}`}>
      {children}
    </div>
  );
};

// Neon Border Effect Component
export const NeonBorder = ({ 
  children, 
  className = "",
  color = "primary" 
}: {
  children: React.ReactNode;
  className?: string;
  color?: "primary" | "secondary" | "accent";
}) => {
  return (
    <div className={`relative p-[1px] rounded-lg bg-gradient-to-r from-${color} to-${color}/50 animate-neon-flicker ${className}`}>
      <div className="relative bg-background rounded-lg p-4">
        {children}
      </div>
    </div>
  );
};

// Code Flow Effect Component
export const CodeFlow = () => {
  const codeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = codeRef.current;
    if (!container) return;

    const codeSnippets = [
      'const future = await innovation();',
      'function cybersecurity() { return secure; }',
      'let innovation = true;',
      'return creativity && technology;',
      'async function develop() { ... }',
      'if (passion) { code(); }',
      'const dream = new Reality();'
    ];

    const createCodeElement = () => {
      const code = document.createElement('div');
      code.className = 'absolute text-xs font-mono text-accent opacity-40 animate-code-flow';
      code.style.top = Math.random() * 100 + '%';
      code.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
      code.style.animationDelay = Math.random() * 3 + 's';
      container.appendChild(code);
      
      setTimeout(() => {
        if (container.contains(code)) {
          container.removeChild(code);
        }
      }, 3000);
    };

    const interval = setInterval(createCodeElement, 2000);
    
    return () => {
      clearInterval(interval);
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <div 
      ref={codeRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
    />
  );
};

// Scroll Reveal Animation Hook
export const useScrollReveal = () => {
  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    });

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);
};

// Floating Elements Component
export const FloatingElements = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Floating geometric shapes */}
      <div className="absolute top-10 left-10 w-4 h-4 border border-primary/30 rotate-45 animate-float" style={{ animationDelay: '0s' }} />
      <div className="absolute top-20 right-20 w-6 h-6 border border-accent/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-40 left-20 w-3 h-8 bg-secondary/20 animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-20 right-40 w-5 h-5 border border-primary/40 animate-float" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-1/2 left-5 w-2 h-2 bg-accent/60 rounded-full animate-float" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/3 right-10 w-8 h-1 bg-gradient-to-r from-primary/30 to-transparent animate-float" style={{ animationDelay: '3s' }} />
    </div>
  );
};