import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Heart, 
  Code, 
  MapPin,
  Calendar,
  ExternalLink
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { label: "Sobre", href: "#about" },
    { label: "Competências", href: "#skills" },
    { label: "Projetos", href: "#projects" },
    { label: "Contato", href: "#contact" }
  ];

  const socialLinks = [
    { 
      name: "GitHub", 
      icon: Github, 
      href: "https://github.com/GracioKabongo",
      description: "Projetos open source"
    },
    { 
      name: "LinkedIn", 
      icon: Linkedin, 
      href: "https://www.linkedin.com/in/gr%C3%A1cio-kabongo-919590232/",
      description: "Rede profissional"
    },
    { 
      name: "Email", 
      icon: Mail, 
      href: "mailto:graciolumbala01@gmail.com",
      description: "Contato direto"
    }
  ];

  const technologies = [
    "Flutter", "Node.js", "MongoDB", "Firebase", 
    "JavaScript", "Cibersegurança", "Cloud Computing"
  ];

  const scrollToSection = (href: string) => {
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-background to-muted/10 border-t border-primary/20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-cyber-grid opacity-5" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="relative z-10 container mx-auto px-6 py-16">
        
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-xl">GK</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-glow">Grácio Kabongo</h3>
                <p className="text-muted-foreground">Computer Science Engineer</p>
              </div>
            </div>
            
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Estudante de Engenharia e Ciência de Computadores especializado em 
              cibersegurança, sistemas distribuídos e desenvolvimento de soluções inovadoras.
            </p>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Moçambique</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-accent" />
                <span>Desde 2022</span>
              </div>
            </div>
            
            {/* Technologies */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">Tecnologias:</h4>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="text-xs bg-muted/20 border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-primary">Links Rápidos</h3>
            <nav className="space-y-3">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.href)}
                  className="block text-muted-foreground hover:text-primary transition-colors duration-300 text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
            
            <Card className="card-cyber p-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-success animate-pulse" />
                <div>
                  <p className="text-sm font-medium text-success">Disponível</p>
                  <p className="text-xs text-muted-foreground">Para novos projetos</p>
                </div>
              </div>
            </Card>
          </div>
          
          {/* Social & Contact */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-accent">Conecte-se</h3>
            <div className="space-y-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="flex items-center space-x-3 p-3 rounded-lg bg-muted/20 border border-accent/20 hover:border-accent hover:bg-accent/5 transition-all duration-300 hover:scale-105"
                >
                  <social.icon className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{social.name}</p>
                    <p className="text-xs text-muted-foreground">{social.description}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground ml-auto" />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-primary/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            
            {/* Copyright */}
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>© {currentYear} Grácio Kabongo. Feito com</span>
              <Heart className="h-4 w-4 text-accent fill-current" />
              <span>e</span>
              <Code className="h-4 w-4 text-primary" />
              <span>em Moçambique</span>
            </div>
            
            {/* Additional Info */}
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <span>ISUTC - Instituto Superior de Transportes e Comunicações</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-gradient-primary animate-pulse" />
                <span className="text-primary">Engenharia e Ciência de Computadores</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-primary" />
    </footer>
  );
};

export default Footer;