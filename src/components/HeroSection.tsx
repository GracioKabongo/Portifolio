import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import heroImage from "@/assets/hero-tech-setup.jpg";
import { 
  MatrixRain, 
  ParticleField, 
  ScanLine, 
  TypingText, 
  GlitchText, 
  FloatingElements,
  CodeFlow,
  useScrollReveal
} from "@/components/AnimationEffects";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const [showTyping, setShowTyping] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  
  const typingTexts = [
    "Engenheiro de Computação",
    "Especialista em Cibersegurança", 
    "Desenvolvedor Full-Stack",
    "Inovador Tecnológico"
  ];

  useScrollReveal();

  useEffect(() => {
    const timer = setTimeout(() => setShowTyping(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % typingTexts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-cyber">
      {/* Advanced Background Effects */}
      <div className="absolute inset-0 bg-cyber-grid animate-cyber-grid opacity-20" />
      <MatrixRain />
      <ParticleField count={40} />
      <CodeFlow />
      <FloatingElements />
      <ScanLine />
      
      {/* Gradient Overlays with Animation */}
      <div className="absolute inset-0 bg-gradient-glow animate-pulse-glow" />
      <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-transparent to-background/80" />
      
      {/* Animated Border Lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent animate-scan-line" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent animate-scan-line" style={{ animationDelay: '2s' }} />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-8 animate-on-scroll">
            <div className="space-y-4">
              <div className="mb-4">
                <span className="text-sm font-mono text-accent animate-neon-flicker">
                  &gt; Inicializando portfólio...
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-glow animate-slide-in-left">Grácio</span>
                <br />
                <span className="text-cyber animate-slide-in-right">Kabongo</span>
              </h1>
              
              <div className="text-xl lg:text-2xl text-muted-foreground font-light h-16 flex items-center">
                {showTyping && (
                  <TypingText 
                    key={currentTextIndex}
                    text={typingTexts[currentTextIndex]}
                    speed={80}
                    className="text-primary font-medium"
                  />
                )}
              </div>
              
              <div className="relative animate-slide-in-up animate-stagger-1">
                <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed animate-hologram">
                  Estudante de Licenciatura em Engenharia e Ciência de Computadores no ISUTC, 
                  especializado em <span className="text-primary font-medium animate-neon-flicker">cibersegurança</span>, 
                  <span className="text-secondary font-medium animate-neon-flicker"> sistemas distribuídos</span> e 
                  <span className="text-accent font-medium animate-neon-flicker"> desenvolvimento moderno</span>.
                </p>
              </div>
            </div>
            
            {/* Action Buttons with Staggered Animation */}
            <div className="flex flex-wrap gap-4 animate-slide-in-up animate-stagger-2">
              <Button 
                className="btn-glow px-8 py-6 text-lg group relative overflow-hidden"
                onClick={() => window.open('https://wa.me/258848645922', '_blank')}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-secondary opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <Mail className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                <span>Entrar em Contato</span>
              </Button>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-6 pt-4 animate-slide-in-up animate-stagger-3">
              {[
                { icon: Github, label: "GitHub", href: "https://github.com/GracioKabongo" },
                { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/gr%C3%A1cio-kabongo-919590232/" },
                { icon: Mail, label: "Email", href: "mailto:graciolumbala01@gmail.com" }
              ].map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-muted/20 border border-primary/20 hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110 hover:shadow-glow"
                  aria-label={social.label}
                >
                  <social.icon className="h-6 w-6 text-primary" />
                </a>
              ))}
            </div>
          </div>
          
          {/* Hero Image with Advanced Effects */}
          <div className="relative animate-float">
            <div className="relative z-10 group">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={heroImage}
                  alt="Futuristic Computer Science Workspace - Cyberpunk Tech Setup"
                  className="w-full rounded-2xl shadow-deep border border-primary/20 group-hover:scale-105 transition-transform duration-700 filter group-hover:brightness-110"
                />
                
                {/* Holographic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Scan Lines Over Image */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent animate-scan-line opacity-60" />
                  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent animate-scan-line opacity-60" style={{ animationDelay: '1s' }} />
                </div>
              </div>
              
              {/* Floating Particles Around Image */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-primary rounded-full blur-xl opacity-60 animate-pulse-glow" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-accent rounded-full blur-2xl opacity-40 animate-pulse-glow" />
              <div className="absolute top-1/2 -right-8 w-16 h-16 bg-gradient-secondary rounded-full blur-lg opacity-50 animate-float" style={{ animationDelay: '1s' }} />
            </div>
            
            {/* Animated Background Glow */}
            <div className="absolute inset-0 bg-gradient-primary rounded-2xl blur-3xl opacity-20 scale-110 animate-pulse-glow" />
            
            {/* Corner Decorations */}
            <div className="absolute -top-2 -left-2 w-4 h-4 border-l-2 border-t-2 border-accent animate-neon-flicker" />
            <div className="absolute -top-2 -right-2 w-4 h-4 border-r-2 border-t-2 border-primary animate-neon-flicker" />
            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-l-2 border-b-2 border-secondary animate-neon-flicker" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r-2 border-b-2 border-accent animate-neon-flicker" />
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
      
      {/* Status Bar */}
      <div className="absolute top-4 right-4 text-xs font-mono text-accent animate-neon-flicker">
        <span className="animate-typing">SYSTEM_STATUS: ONLINE</span>
      </div>
    </section>
  );
};

export default HeroSection;