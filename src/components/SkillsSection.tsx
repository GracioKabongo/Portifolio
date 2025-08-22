import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Code, 
  Database, 
  Cloud, 
  Shield, 
  Smartphone, 
  Globe, 
  Cpu, 
  Network,
  Terminal,
  Lock
} from "lucide-react";
import { useAdvancedScrollAnimations, useSectionTransitions, useParallax, MorphingNumber } from "@/components/AdvancedScrollAnimations";

const SkillsSection = () => {
  useAdvancedScrollAnimations();
  useSectionTransitions();
  useParallax();
  const skillCategories = [
    {
      title: "Linguagens de Programação",
      icon: Code,
      gradient: "gradient-primary",
      skills: [
        { name: "JavaScript", level: 90 },
        { name: "Dart (Flutter)", level: 85 },
        { name: "HTML/CSS", level: 95 },
        { name: "SQL", level: 80 }
      ]
    },
    {
      title: "Frameworks & Tecnologias",
      icon: Globe,
      gradient: "gradient-secondary",
      skills: [
        { name: "Flutter", level: 85 },
        { name: "Node.js", level: 80 },
        { name: "Express.js", level: 75 },
        { name: "Bootstrap", level: 90 }
      ]
    },
    {
      title: "Bases de Dados",
      icon: Database,
      gradient: "gradient-accent",
      skills: [
        { name: "Firebase", level: 85 },
        { name: "MongoDB", level: 80 },
        { name: "SQL Server", level: 75 },
        { name: "Firestore", level: 80 }
      ]
    },
    {
      title: "Cibersegurança",
      icon: Shield,
      gradient: "gradient-primary",
      skills: [
        { name: "Criptografia (RSA, AES)", level: 75 },
        { name: "Hash Functions (SHA)", level: 70 },
        { name: "Segurança de Redes", level: 80 },
        { name: "Análise de Vulnerabilidades", level: 70 }
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      gradient: "gradient-secondary",
      skills: [
        { name: "Google Cloud Platform", level: 70 },
        { name: "Firebase Hosting", level: 80 },
        { name: "Git & Version Control", level: 85 },
        { name: "CI/CD Pipelines", level: 65 }
      ]
    },
    {
      title: "Redes & Infraestrutura",
      icon: Network,
      gradient: "gradient-accent",
      skills: [
        { name: "VLSM & Subnetting", level: 80 },
        { name: "DHCP Configuration", level: 75 },
        { name: "Active Directory", level: 70 },
        { name: "Network Monitoring", level: 75 }
      ]
    }
  ];

  const tools = [
    "Visual Studio Code",
    "Git",
    "Postman",
    "SQL Server Management Studio",
    "Android Studio",
    "Firebase Console",
    "Google Cloud Console",
    "Figma",
    "Docker",
    "Linux Terminal"
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden bg-gradient-to-br from-background to-muted/10">
      {/* Background Effects with Parallax */}
      <div 
        className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" 
        data-parallax="0.2"
      />
      <div 
        className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" 
        data-parallax="-0.3"
      />
      
      <div className="relative z-10 container mx-auto px-6">
        <div 
          className="text-center mb-16" 
          data-scroll-animation="fade-in"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-glow">Competências Técnicas</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expertise em tecnologias modernas com foco em segurança, 
            escalabilidade e inovação tecnológica.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <Card 
              key={index} 
              className="card-cyber p-6 hover:scale-105 transition-all duration-300" 
              data-scroll-animation="bounce-in"
              data-skill-card
              data-magnetic
            >
              <CardContent className="p-0 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg bg-${category.gradient} animate-float`}>
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary">{category.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2" data-stagger>
                      <div className="flex justify-between items-center">
                        <span className="text-foreground font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">
                          <MorphingNumber value={skill.level} />%
                        </span>
                      </div>
                      <div className="w-full bg-muted/30 rounded-full h-2 overflow-hidden">
                        <div 
                          className="progress-fill h-full bg-gradient-primary rounded-full"
                          data-progress={skill.level}
                          style={{ width: '0%', transition: 'width 2s cubic-bezier(0.4, 0, 0.2, 1)' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tools & Technologies */}
        <Card className="card-glow p-8">
          <CardContent className="p-0">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold mb-4">
                <span className="text-accent">Ferramentas & Tecnologias</span>
              </h3>
              <p className="text-muted-foreground">
                Experiência prática com ferramentas modernas de desenvolvimento
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {tools.map((tool, index) => (
                <div
                  key={index}
                  className="group relative"
                >
                  <Badge 
                    variant="outline" 
                    className="w-full justify-center p-3 text-center bg-muted/20 border-accent/30 hover:border-accent hover:bg-accent/10 transition-all duration-300 hover:scale-105"
                  >
                    <span className="group-hover:text-accent transition-colors duration-300">
                      {tool}
                    </span>
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Specializations */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {[
            {
              icon: Lock,
              title: "Cibersegurança",
              description: "Especialização em criptografia, análise de vulnerabilidades e segurança de sistemas.",
              highlight: "RSA, AES, SHA"
            },
            {
              icon: Cpu,
              title: "Sistemas Distribuídos",
              description: "Desenvolvimento de aplicações escaláveis e monitoramento em tempo real.",
              highlight: "Node.js, Socket.IO"
            },
            {
              icon: Smartphone,
              title: "Desenvolvimento Mobile",
              description: "Criação de aplicações móveis modernas com Flutter e integração Firebase.",
              highlight: "Flutter, Firebase"
            }
          ].map((spec, index) => (
            <Card key={index} className="card-cyber p-6 text-center hover:scale-105 transition-all duration-300">
              <CardContent className="p-0 space-y-4">
                <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center">
                  <spec.icon className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-primary">{spec.title}</h4>
                <p className="text-muted-foreground">{spec.description}</p>
                <Badge variant="outline" className="bg-accent/20 text-accent border-accent/40">
                  {spec.highlight}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;