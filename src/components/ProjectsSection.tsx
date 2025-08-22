import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  Github, 
  MessageSquare, 
  ShoppingCart, 
  Smartphone, 
  TrendingUp, 
  Monitor, 
  Globe,
  Database,
  Shield
} from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Phandar",
      description: "Aplicação de mensagens em tempo real com arquitetura moderna e escalável.",
      longDescription: "Sistema completo de comunicação instantânea desenvolvido com Node.js, Express e Socket.IO. Utiliza MongoDB para persistência de dados e oferece comunicação em tempo real entre usuários.",
      icon: MessageSquare,
      technologies: ["Node.js", "Express", "Socket.IO", "MongoDB", "JavaScript"],
      category: "Web Application",
      gradient: "gradient-primary",
      features: [
        "Mensagens em tempo real",
        "Persistência de dados",
        "Interface responsiva",
        "Escalabilidade horizontal"
      ]
    },
    {
      title: "Sistema de Compras ISUTC",
      description: "Solução para otimizar o processo de compra de refeições na instituição.",
      longDescription: "Proposta de sistema para resolver a morosidade no processo de compra de refeições no ISUTC, incluindo gestão de pedidos, pagamentos e logística.",
      icon: ShoppingCart,
      technologies: ["System Design", "UX/UI", "Database Design", "Process Optimization"],
      category: "System Proposal",
      gradient: "gradient-secondary",
      features: [
        "Gestão de pedidos",
        "Sistema de pagamentos",
        "Interface intuitiva",
        "Otimização de processos"
      ]
    },
    {
      title: "Dashboard Financeiro",
      description: "MVP de aplicação Flutter para gestão financeira pessoal.",
      longDescription: "Aplicativo móvel desenvolvido em Flutter com integração Firebase, oferecendo autenticação segura, gráficos interativos e sincronização em tempo real.",
      icon: Smartphone,
      technologies: ["Flutter", "Firebase", "Firestore", "Charts", "Authentication"],
      category: "Mobile App",
      gradient: "gradient-accent",
      features: [
        "Autenticação Firebase",
        "Gráficos interativos",
        "Sync em tempo real",
        "Interface moderna"
      ]
    },
    {
      title: "Sistema de Monitoramento de Capitais",
      description: "Proposta científica para monitoramento de movimentações financeiras.",
      longDescription: "Sistema de monitoramento em tempo real para capitais, com foco na liberalização da conta capital em Moçambique. Inclui análise de dados e relatórios automatizados.",
      icon: TrendingUp,
      technologies: ["Data Analysis", "Real-time Processing", "Financial Systems", "Research"],
      category: "Research Project",
      gradient: "gradient-primary",
      features: [
        "Monitoramento real-time",
        "Análise de dados",
        "Relatórios automatizados",
        "Compliance financeiro"
      ]
    },
    {
      title: "Painel Administrativo",
      description: "Reestruturação de interface para serviços públicos com foco em UX.",
      longDescription: "Redesign completo de painel administrativo para serviços públicos, priorizando experiência do usuário, acessibilidade e eficiência operacional.",
      icon: Monitor,
      technologies: ["UI/UX Design", "Frontend Development", "Accessibility", "User Research"],
      category: "UI/UX Project",
      gradient: "gradient-secondary",
      features: [
        "Design responsivo",
        "Acessibilidade",
        "UX otimizada",
        "Performance melhorada"
      ]
    },
    {
      title: "Website Comserv",
      description: "Site institucional com chatbot integrado e visualização 3D.",
      longDescription: "Desenvolvimento de website institucional moderno com chatbot para atendimento automatizado e visualização 3D de equipamentos industriais.",
      icon: Globe,
      technologies: ["Web Development", "3D Visualization", "Chatbot", "Responsive Design"],
      category: "Corporate Website",
      gradient: "gradient-accent",
      features: [
        "Chatbot integrado",
        "Visualização 3D",
        "Design institucional",
        "SEO otimizado"
      ]
    }
  ];

  const academicWork = {
    title: "Sistemas de Nomes",
    description: "Trabalho acadêmico desenvolvido em equipe sobre sistemas de nomenclatura em redes.",
    team: ["Nilton Victor Saete", "Grácio Kabongo"],
    supervisor: "Prof. Belarmino Botão",
    technologies: ["Network Systems", "DNS", "Research", "Documentation"]
  };

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/5 to-background" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="relative z-10 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-glow">Projetos & Trabalhos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Soluções inovadoras desenvolvidas com foco em impacto social e eficiência tecnológica.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="card-cyber group hover:scale-105 transition-all duration-500 h-full flex flex-col"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`p-3 rounded-lg bg-${project.gradient}`}>
                    <project.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl text-primary group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </CardTitle>
                    <Badge variant="outline" className="mt-1 text-xs">
                      {project.category}
                    </Badge>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </CardHeader>
              
              <CardContent className="pt-0 flex-1 flex flex-col">
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.longDescription}
                </p>
                
                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Características:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {project.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-xs text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Tecnologias:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        variant="outline" 
                        className="text-xs bg-muted/20 border-primary/30 hover:border-primary hover:bg-primary/10"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3 mt-auto">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 btn-cyber"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Ver Detalhes
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="aspect-square p-0"
                  >
                    <Github className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Academic Work Section */}
        <Card className="card-glow p-8">
          <CardContent className="p-0">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold mb-4">
                <span className="text-accent">Trabalho Acadêmico</span>
              </h3>
              <p className="text-muted-foreground">
                Projeto desenvolvido em colaboração acadêmica
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div>
                  <h4 className="text-2xl font-semibold text-primary mb-2">
                    {academicWork.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {academicWork.description}
                  </p>
                </div>
                
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Orientador:</h5>
                  <p className="text-accent">{academicWork.supervisor}</p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {academicWork.technologies.map((tech, index) => (
                    <Badge 
                      key={index} 
                      variant="outline" 
                      className="bg-accent/20 text-accent border-accent/40"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="space-y-4">
                <h5 className="font-semibold text-foreground">Equipe:</h5>
                {academicWork.team.map((member, index) => (
                  <div 
                    key={index}
                    className="flex items-center space-x-3 p-3 rounded-lg bg-muted/20 border border-primary/20"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {member.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <span className="text-foreground">{member}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ProjectsSection;