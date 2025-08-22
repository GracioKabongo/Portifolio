import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Send, 
  MessageCircle,
  Globe,
  Calendar
} from "lucide-react";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "graciolumbala01@gmail.com",
      href: "mailto:graciolumbala01@gmail.com",
      primary: true
    },
    {
      icon: Phone,
      label: "Telefone",
      value: "+258 848645922",
      href: "https://wa.me/258848645922",
      primary: false
    },
    {
      icon: MapPin,
      label: "Localização",
      value: "Moçambique",
      href: "#",
      primary: false
    },
    {
      icon: Calendar,
      label: "Disponibilidade",
      value: "Disponível para novos projetos",
      href: "#",
      primary: false
    }
  ];

  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      href: "https://github.com/GracioKabongo",
      username: "GracioKabongo",
      description: "Projetos e contribuições open source"
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://www.linkedin.com/in/gr%C3%A1cio-kabongo-919590232/",
      username: "grácio-kabongo",
      description: "Rede profissional e experiências"
    },
    {
      name: "Email",
      icon: Mail,
      href: "mailto:graciolumbala01@gmail.com",
      username: "graciolumbala01@gmail.com",
      description: "Contato direto por email"
    }
  ];

  const services = [
    "Desenvolvimento Web",
    "Aplicações Mobile",
    "Consultoria em Cibersegurança",
    "Sistemas Distribuídos",
    "Arquitetura de Software",
    "Code Review & Mentoria"
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background to-muted/10" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      
      <div className="relative z-10 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-glow">Vamos Trabalhar Juntos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Interessado em colaborar? Entre em contato para discutirmos como posso 
            contribuir para o seu próximo projeto inovador.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="card-cyber p-8">
              <CardContent className="p-0 space-y-6">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold text-primary mb-2">
                    Envie uma Mensagem
                  </h3>
                  <p className="text-muted-foreground">
                    Preencha o formulário abaixo e retornarei o mais breve possível
                  </p>
                </div>
                
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Nome</label>
                      <Input 
                        placeholder="Seu nome completo"
                        className="bg-muted/20 border-primary/20 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Email</label>
                      <Input 
                        type="email"
                        placeholder="seu.email@exemplo.com"
                        className="bg-muted/20 border-primary/20 focus:border-primary"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Assunto</label>
                    <Input 
                      placeholder="Sobre o que gostaria de falar?"
                      className="bg-muted/20 border-primary/20 focus:border-primary"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Mensagem</label>
                    <Textarea 
                      placeholder="Descreva seu projeto ou como posso ajudar..."
                      rows={6}
                      className="bg-muted/20 border-primary/20 focus:border-primary resize-none"
                    />
                  </div>
                  
                  <Button 
                    className="btn-glow w-full py-6 text-lg"
                    onClick={() => window.open('https://wa.me/258848645922', '_blank')}
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          
          {/* Contact Info Sidebar */}
          <div className="space-y-6">
            
            {/* Contact Information */}
            <Card className="card-glow p-6">
              <CardContent className="p-0 space-y-6">
                <h3 className="text-xl font-semibold text-accent mb-4">
                  Informações de Contato
                </h3>
                
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.href}
                      className={`flex items-center space-x-4 p-3 rounded-lg transition-all duration-300 ${
                        info.primary 
                          ? 'bg-gradient-primary text-white hover:scale-105' 
                          : 'bg-muted/20 border border-accent/20 hover:border-accent/40 hover:bg-accent/5'
                      }`}
                    >
                      <info.icon className={`h-5 w-5 ${info.primary ? 'text-white' : 'text-accent'}`} />
                      <div>
                        <p className={`text-sm ${info.primary ? 'text-white/80' : 'text-muted-foreground'}`}>
                          {info.label}
                        </p>
                        <p className={`font-medium ${info.primary ? 'text-white' : 'text-foreground'}`}>
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Social Links */}
            <Card className="card-cyber p-6">
              <CardContent className="p-0 space-y-6">
                <h3 className="text-xl font-semibold text-primary mb-4">
                  Redes Sociais
                </h3>
                
                <div className="space-y-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="flex items-center space-x-4 p-3 rounded-lg bg-muted/20 border border-primary/20 hover:border-primary hover:bg-primary/5 transition-all duration-300 hover:scale-105"
                    >
                      <div className="p-2 rounded-lg bg-gradient-primary">
                        <social.icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{social.name}</p>
                        <p className="text-sm text-primary">{social.username}</p>
                        <p className="text-xs text-muted-foreground">{social.description}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Services */}
            <Card className="card-cyber p-6">
              <CardContent className="p-0">
                <h3 className="text-xl font-semibold text-primary mb-4">
                  Serviços Oferecidos
                </h3>
                
                <div className="space-y-3">
                  {services.map((service, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/10 transition-colors duration-300"
                    >
                      <div className="w-2 h-2 rounded-full bg-gradient-primary" />
                      <span className="text-sm text-foreground">{service}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 rounded-lg bg-accent/10 border border-accent/20">
                  <div className="flex items-center space-x-2 mb-2">
                    <MessageCircle className="h-4 w-4 text-accent" />
                    <span className="text-sm font-medium text-accent">Status</span>
                  </div>
                  <Badge variant="outline" className="bg-success/20 text-success border-success/40">
                    Disponível para novos projetos
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="card-glow p-8 max-w-2xl mx-auto">
            <CardContent className="p-0">
              <h3 className="text-2xl font-bold text-accent mb-4">
                Pronto para Inovar?
              </h3>
              <p className="text-muted-foreground mb-6">
                Tenho experiência em transformar ideias em soluções tecnológicas eficientes. 
                Vamos criar algo incrível juntos!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="btn-glow px-8 py-6"
                  onClick={() => window.open('https://wa.me/258848645922', '_blank')}
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Agendar Reunião
                </Button>
                <Button 
                  variant="outline" 
                  className="btn-cyber px-8 py-6"
                  onClick={() => window.open('https://github.com/GracioKabongo', '_blank')}
                >
                  <Github className="mr-2 h-5 w-5" />
                  Ver Projetos
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;