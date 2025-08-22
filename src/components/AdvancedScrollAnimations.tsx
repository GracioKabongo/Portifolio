import { useEffect, useRef, useState } from 'react';

// Enhanced Scroll Animation Hook
export const useAdvancedScrollAnimations = () => {
  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          
          // Add general reveal animation
          element.classList.add('animate-in');
          
          // Add specific animations based on data attributes
          const animationType = element.getAttribute('data-scroll-animation');
          
          switch (animationType) {
            case 'slide-up':
              element.classList.add('animate-slide-up-reveal');
              break;
            case 'slide-left':
              element.classList.add('animate-slide-left-reveal');
              break;
            case 'slide-right':
              element.classList.add('animate-slide-right-reveal');
              break;
            case 'scale-in':
              element.classList.add('animate-scale-in-reveal');
              break;
            case 'fade-in':
              element.classList.add('animate-fade-in-reveal');
              break;
            case 'flip-in':
              element.classList.add('animate-flip-in-reveal');
              break;
            case 'bounce-in':
              element.classList.add('animate-bounce-in-reveal');
              break;
          }
          
          // Trigger staggered animations for children
          const staggeredChildren = element.querySelectorAll('[data-stagger]');
          staggeredChildren.forEach((child, index) => {
            setTimeout(() => {
              child.classList.add('animate-stagger-reveal');
            }, index * 150);
          });
          
          // Trigger counter animations
          const counters = element.querySelectorAll('[data-counter]');
          counters.forEach((counter) => {
            animateCounter(counter as HTMLElement);
          });
          
          // Trigger progress bar animations
          const progressBars = element.querySelectorAll('[data-progress]');
          progressBars.forEach((bar) => {
            animateProgressBar(bar as HTMLElement);
          });
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe all elements with scroll animations
    const elements = document.querySelectorAll('[data-scroll-animation], .animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);
};

// Counter Animation Function
const animateCounter = (element: HTMLElement) => {
  const target = parseInt(element.getAttribute('data-counter') || '0');
  const duration = parseInt(element.getAttribute('data-duration') || '2000');
  let current = 0;
  const increment = target / (duration / 16);
  
  const updateCounter = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.ceil(current).toString();
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target.toString();
    }
  };
  
  updateCounter();
};

// Progress Bar Animation Function
const animateProgressBar = (element: HTMLElement) => {
  const progress = element.getAttribute('data-progress') || '0';
  const bar = element.querySelector('.progress-fill') as HTMLElement;
  
  if (bar) {
    setTimeout(() => {
      bar.style.width = progress + '%';
    }, 300);
  }
};

// Parallax Hook
export const useParallax = () => {
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('[data-parallax]');
      
      parallaxElements.forEach((element) => {
        const htmlElement = element as HTMLElement;
        const speed = parseFloat(htmlElement.getAttribute('data-parallax') || '0.5');
        const yPos = -(scrolled * speed);
        htmlElement.style.transform = `translateY(${yPos}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
};

// Smooth Section Transitions Hook
export const useSectionTransitions = () => {
  useEffect(() => {
    const sections = document.querySelectorAll('section');
    
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const section = entry.target as HTMLElement;
          
          // Add active section class
          section.classList.add('section-active');
          
          // Trigger section-specific animations
          const sectionId = section.id;
          
          switch (sectionId) {
            case 'about':
              triggerAboutAnimations(section);
              break;
            case 'skills':
              triggerSkillsAnimations(section);
              break;
            case 'projects':
              triggerProjectsAnimations(section);
              break;
            case 'contact':
              triggerContactAnimations(section);
              break;
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.3
    });

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);
};

// Section-specific animation triggers
const triggerAboutAnimations = (section: HTMLElement) => {
  const cards = section.querySelectorAll('.card-cyber, .card-glow');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('animate-card-fly-in');
    }, index * 200);
  });
};

const triggerSkillsAnimations = (section: HTMLElement) => {
  const skillCards = section.querySelectorAll('[data-skill-card]');
  skillCards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('animate-skill-reveal');
    }, index * 150);
  });
};

const triggerProjectsAnimations = (section: HTMLElement) => {
  const projectCards = section.querySelectorAll('[data-project-card]');
  projectCards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('animate-project-reveal');
    }, index * 100);
  });
};

const triggerContactAnimations = (section: HTMLElement) => {
  const formElements = section.querySelectorAll('[data-form-element]');
  formElements.forEach((element, index) => {
    setTimeout(() => {
      element.classList.add('animate-form-reveal');
    }, index * 100);
  });
};

// Magnetic Effect Hook
export const useMagneticEffect = () => {
  useEffect(() => {
    const magneticElements = document.querySelectorAll('[data-magnetic]');
    
    magneticElements.forEach((element) => {
      const htmlElement = element as HTMLElement;
      
      htmlElement.addEventListener('mousemove', (e) => {
        const rect = htmlElement.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        htmlElement.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
      });
      
      htmlElement.addEventListener('mouseleave', () => {
        htmlElement.style.transform = 'translate(0px, 0px)';
      });
    });
  }, []);
};

// Typing Effect with Reveal
export const TypingReveal = ({ 
  text, 
  speed = 50, 
  className = "",
  startDelay = 0 
}: {
  text: string;
  speed?: number;
  className?: string;
  startDelay?: number;
}) => {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const startTyping = setTimeout(() => {
      let index = 0;
      const timer = setInterval(() => {
        if (index < text.length) {
          setDisplayText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(timer);
          setTimeout(() => setShowCursor(false), 1000);
        }
      }, speed);

      return () => clearInterval(timer);
    }, startDelay);

    return () => clearTimeout(startTyping);
  }, [text, speed, startDelay]);

  return (
    <span className={className}>
      {displayText}
      {showCursor && <span className="animate-pulse">|</span>}
    </span>
  );
};

// Morphing Number Component
export const MorphingNumber = ({ 
  value, 
  duration = 2000,
  className = ""
}: {
  value: number;
  duration?: number;
  className?: string;
}) => {
  const [currentValue, setCurrentValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          
          let start = 0;
          const increment = value / (duration / 16);
          
          const animate = () => {
            start += increment;
            if (start < value) {
              setCurrentValue(Math.ceil(start));
              requestAnimationFrame(animate);
            } else {
              setCurrentValue(value);
            }
          };
          
          animate();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [value, duration, isVisible]);

  return (
    <span ref={ref} className={className}>
      {currentValue}
    </span>
  );
};