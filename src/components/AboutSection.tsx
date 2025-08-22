import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, MapPin, Calendar, BookOpen } from "lucide-react";
import { useAdvancedScrollAnimations, useSectionTransitions, useParallax } from "@/components/AdvancedScrollAnimations";

const AboutSection = () => {
  useAdvancedScrollAnimations();
  useSectionTransitions();
  useParallax();

  const highlights = [
    {
      icon: GraduationCap,
      title: "Formação Académica",
      description: "Licenciatura em Engenharia e Ciência de Computadores",
      detail: "Instituto Superior de Transportes e Comunicações (ISUTC)"
    },
    {
      icon: MapPin,
      title: "Localização",
      description: "Moçambique",
      detail: "Disponível para trabalho remoto e presencial"
    },
    {
      icon: Calendar,
      title: "Experiência",
      description: "Desde 2022",
      detail: "Projetos académicos e desenvolvimento ativo"
    },
    {
      icon: BookOpen,
      title: "Especialização",
      description: "Cibersegurança & Sistemas Distribuídos",
      detail: "Foco em soluções tecnológicas inovadoras"
    }
  ];

  const interests = [
    "Cibersegurança e Criptografia",
    "Sistemas Distribuídos",
    "Desenvolvimento Web & Mobile",
    "Computação em Nuvem",
    "Inteligência Artificial",
    "Compiladores",
    "Infraestrutura de Redes"
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Effects with Parallax */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/10 to-background" />
      <div 
        className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" 
        data-parallax="0.3"
      />
      <div 
        className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-glow" 
        data-parallax="-0.2"
      />
      
      <div className="relative z-10 container mx-auto px-6">
        <div 
          className="text-center mb-16" 
          data-scroll-animation="fade-in"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-glow">Sobre Mim</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Apaixonado por tecnologia e inovação, busco sempre soluções eficientes 
            que gerem impacto social positivo através da ciência da computação.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          
          {/* Personal Info */}
          <div className="lg:col-span-2 space-y-8">
            <Card 
              className="card-cyber p-8" 
              data-scroll-animation="slide-right"
              data-magnetic
            >
              <CardContent className="p-0 space-y-6">
                <h3 className="text-2xl font-semibold text-primary mb-4">
                  Minha Jornada
                </h3>
                <p 
                  className="text-lg text-muted-foreground leading-relaxed" 
                  data-stagger
                >
                  Como estudante de <span className="text-primary font-medium">Engenharia e Ciência de Computadores</span> no 
                  Instituto Superior de Transportes e Comunicações (ISUTC) em Moçambique, tenho me dedicado ao
                  estudo de tecnologias emergentes e ao desenvolvimento de soluções inovadoras.
                </p>
                <p 
                  className="text-lg text-muted-foreground leading-relaxed" 
                  data-stagger
                >
                  Meu interesse principal está em áreas como <span className="text-secondary font-medium">cibersegurança</span>, 
                  <span className="text-accent font-medium"> sistemas distribuídos</span> e desenvolvimento de aplicações 
                  modernas que possam resolver problemas reais da sociedade.
                </p>
                <p 
                  className="text-lg text-muted-foreground leading-relaxed" 
                  data-stagger
                >
                  Acredito que a tecnologia deve ser uma força positiva para o progresso social, 
                  e trabalho constantemente para aprimorar minhas habilidades técnicas e contribuir 
                  para projetos que façam a diferença.
                </p>
              </CardContent>
            </Card>

            {/* Interests */}
            <Card 
              className="card-glow p-8" 
              data-scroll-animation="slide-left"
              data-magnetic
            >
              <CardContent className="p-0">
                <h3 className="text-2xl font-semibold text-accent mb-6">
                  Áreas de Interesse
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {interests.map((interest, index) => (
                    <div
                      key={index}
                      className="group flex items-center space-x-3 p-3 rounded-lg bg-muted/20 border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:bg-accent/5 hover:scale-105"
                      data-stagger
                    >
                      <div className="w-2 h-2 rounded-full bg-gradient-primary group-hover:scale-150 transition-transform duration-300" />
                      <span className="text-foreground group-hover:text-accent transition-colors duration-300">
                        {interest}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Highlights Sidebar */}
          <div className="space-y-6">
            {highlights.map((item, index) => (
              <Card 
                key={index} 
                className="card-cyber p-6 hover:scale-105 transition-transform duration-300" 
                data-scroll-animation="bounce-in"
                data-magnetic
              >
                <CardContent className="p-0 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-lg bg-gradient-primary animate-float">
                      <item.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">{item.title}</h4>
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{item.description}</p>
                    <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Languages */}
        <Card 
          className="card-cyber p-8" 
          data-scroll-animation="scale-in"
        >
          <CardContent className="p-0">
            <h3 className="text-2xl font-semibold text-primary mb-6">Idiomas</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div 
                className="flex items-center justify-between p-4 rounded-lg bg-muted/20 border border-primary/20" 
                data-stagger
              >
                <span className="text-lg font-medium">Português</span>
                <Badge variant="outline" className="bg-primary/20 text-primary border-primary/40">
                  Nativo
                </Badge>
              </div>
              <div 
                className="flex items-center justify-between p-4 rounded-lg bg-muted/20 border border-primary/20" 
                data-stagger
              >
                <span className="text-lg font-medium">Inglês</span>
                <Badge variant="outline" className="bg-accent/20 text-accent border-accent/40">
                  Técnico Fluente
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
export default AboutSection;