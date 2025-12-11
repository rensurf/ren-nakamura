import Link from "next/link"
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronDown,
  FileText,
  Cloud,
  Database,
  TestTube,
  Wrench,
  Code,
  Server,
  Calendar,
  Brain,
  Clock,
  Globe,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Portfolio() {
  const projects = [
    {
      title: "English Learning MCP",
      description:
        "Serverless English learning assistant built on AWS using Model Context Protocol. Automatically tracks phrases, corrections, and learning progress with daily LINE notifications.",
      image: "https://placehold.co/600x400/1a1a1a/3b82f6?text=English+Learning+MCP",
      tags: ["AWS Lambda", "DynamoDB", "EventBridge", "Python", "MCP"],
      github: "https://github.com/rensurf/english-learning-mcp",
      demo: "https://github.com/rensurf/english-learning-mcp",
      problem:
        "Repeatedly asking Claude the same English questions across different chats, with no way to track corrections or learning patterns",
      approach:
        "Built serverless MCP system with phrase storage, correction tracking, automated LINE notifications, and cross-chat search capabilities",
      result:
        "Eliminated the cycle of repeatedly asking Claude the same English questions. Now automatically captures and organizes phrases across conversations, identifies recurring mistakes through pattern analysis, and reinforces learning with daily LINE reminders. This shift from reactive to systematic learning significantly improved retention and confidence in technical English communication",
      status: "live",
    },
  ]

  const skills = [
    {
      category: "Backend/API Development",
      icon: Server,
      items: [
        "Python (FastAPI, Flask, Django)",
        "Java (Spring Boot)",
        "RESTful API Design & Implementation",
        "Microservices Architecture",
        "Event-Driven Architecture",
      ],
    },
    {
      category: "AWS - Compute & Serverless",
      icon: Cloud,
      items: [
        "Lambda & Step Functions",
        "EC2 & Auto Scaling",
        "ECS/Fargate (Containers)",
        "EventBridge & SQS",
      ],
    },
    {
      category: "AWS - Storage & Network",
      icon: Globe,
      items: ["S3 & CloudFront", "Route53 (DNS)", "ALB/ELB (Load Balancers)", "VPC & Security Groups"],
    },
    {
      category: "Azure - Compute & Messaging",
      icon: Cloud,
      items: [
        "Azure Functions",
        "Service Bus (Messaging)",
        "Event-Driven Orchestration",
        "Distributed Task Processing",
      ],
    },
    {
      category: "Azure AI & Agent Development",
      icon: Brain,
      items: [
        "AI Foundry (Azure AI Studio)",
        "Azure OpenAI Integration",
        "LangChain & Agent Orchestration",
        "MCP Protocol Implementation",
      ],
    },
    {
      category: "Database & Data Storage",
      icon: Database,
      items: [
        "CosmosDB (SQL & Gremlin/Graph)",
        "DynamoDB (NoSQL)",
        "PostgreSQL & RDS (SQL)",
        "Graph Database Design",
      ],
    },
    {
      category: "DevOps & Testing",
      icon: Wrench,
      items: [
        "Docker & Container Deployment",
        "GitHub Actions (CI/CD)",
        "pytest & Integration Testing",
        "CloudFormation/SAM (IaC)",
      ],
    },
  ]

  const timeline = [
    {
      year: "2022-2024",
      title: "Graduate Studies & Early Engineering Experience",
      description:
        "Completed Master's degree at NAIST (Nara Institute of Science and Technology) with research published in IEEE. Started software engineering journey through internships at GMO and PLAN-B, developing backend skills with Python and cloud technologies.",
    },
    {
      year: "2024-Present",
      title: "Backend Engineer & Team Coordinator at PLAN-B",
      description:
        "Joined PLAN-B full-time as backend engineer. Advanced to team coordinator role, managing task decomposition and distribution. Built production systems across AWS (EC2, ECS, Lambda, S3, Route53, ALB) and Azure. Currently developing AI agent systems using Azure AI Foundry, CosmosDB (SQL & Graph APIs), Service Bus, and Azure Functions for distributed orchestration.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
            <div className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse" />
            <span className="text-sm text-muted-foreground">Open to international opportunities</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-balance bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Ren Nakamura
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-6">
            Backend Engineer | Python • AWS • Azure • AI Systems
          </p>

          <p className="text-lg text-foreground/80 mb-8 leading-relaxed max-w-2xl">
            Building scalable backend systems and AI agents with 2+ years of production experience across AWS and
            Azure. Specialized in serverless (Lambda, Azure Functions), containerized (ECS), and event-driven
            architectures. Currently developing AI agent systems with Azure AI Foundry, CosmosDB (SQL & Graph), and
            distributed messaging. Open to relocation for backend engineering roles with innovative teams.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
            >
              <Link href="https://github.com/rensurf" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-5 w-5" />
                GitHub
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link
                href="https://www.linkedin.com/in/ren-nakamura-402876270/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="mr-2 h-5 w-5" />
                LinkedIn
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="https://github.com/rensurf" target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2 h-5 w-5" />
                Projects
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex justify-center mt-16">
          <ChevronDown className="h-6 w-6 text-muted-foreground animate-bounce" />
        </div>
      </section>

      {/* About Me Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1 flex justify-center">
              <div className="relative w-48 h-48 rounded-2xl overflow-hidden border-2 border-blue-500/20">
                <img
                  src="https://placehold.co/400x400/1a1a1a/3b82f6?text=Profile"
                  alt="Ren Nakamura"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">About Me</h2>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  I earned my Master's degree from NAIST (Nara Institute of Science and Technology) with research
                  published in IEEE, then transitioned into software engineering through internships at GMO and PLAN-B.
                  What started as curiosity about building systems evolved into a passion for scalable backend
                  development.
                </p>
                <p>
                  Since joining PLAN-B full-time in 2024, I've advanced to team coordinator role, managing development
                  workflow and building production systems across both AWS and Azure. I've worked with diverse
                  architectures - from serverless (Lambda, Azure Functions) to containerized deployments (ECS), spanning
                  compute (EC2), storage (S3), networking (Route53, ALB), and messaging (Service Bus, EventBridge).
                  Currently developing AI agent systems using Azure AI Foundry, CosmosDB (both SQL and Graph APIs), and
                  event-driven orchestration. My journey has been driven by a love for clean architecture, scalable
                  distributed systems, and solving real-world problems with code.
                </p>
                <p>
                  I'm actively seeking opportunities with innovative tech teams where I can contribute my 2+ years of
                  production experience in Python, AWS, Azure, and AI integration. I'm open to relocation and excited
                  about working in diverse, English-speaking environments that value technical excellence and
                  collaboration.
                </p>
                <div className="pt-4">
                  <h3 className="font-semibold text-lg mb-2 text-foreground">Core Strengths</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 mt-1">•</span>
                      <span>
                        <strong>Ownership:</strong> Taking projects from concept to production with full responsibility
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 mt-1">•</span>
                      <span>
                        <strong>Problem-Solving:</strong> Breaking down complex challenges into elegant, scalable
                        solutions
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 mt-1">•</span>
                      <span>
                        <strong>Communication:</strong> Bridging technical and non-technical stakeholders effectively
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Skills Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Professional Skills</h2>
          <p className="text-muted-foreground mb-12 text-lg">
            Capability-based expertise across the backend engineering stack
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <Card
                  key={index}
                  className="p-6 group hover:border-blue-500/50 transition-all duration-300 bg-card/50 backdrop-blur"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-5 w-5 text-blue-400" />
                    </div>
                    <h3 className="font-semibold text-lg group-hover:text-blue-400 transition-colors">
                      {skill.category}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {skill.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-blue-400 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Featured Projects</h2>
          <p className="text-muted-foreground mb-12 text-lg">
            Case studies showcasing problem-solving and technical execution
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden group hover:border-blue-500/50 transition-all duration-300 bg-card/50 backdrop-blur"
              >
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Coming Soon Badge */}
                  {project.status === "coming-soon" && (
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/50 backdrop-blur">
                      <span className="text-xs font-semibold text-yellow-400">Coming Soon</span>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <div className="space-y-3 mb-4 text-sm">
                    <div>
                      <span className="font-semibold text-foreground">Problem:</span>
                      <p className="text-muted-foreground mt-1">{project.problem}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">Approach:</span>
                      <p className="text-muted-foreground mt-1">{project.approach}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">Result:</span>
                      <p className="text-muted-foreground mt-1">{project.result}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Conditional Buttons */}
                  {project.status === "live" ? (
                    <div className="flex gap-3">
                      <Button asChild size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Link href={project.github!} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          Code
                        </Link>
                      </Button>
                      {project.demo && (
                        <Button asChild size="sm" variant="ghost" className="flex-1">
                          <Link href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Demo
                          </Link>
                        </Button>
                      )}
                    </div>
                  ) : (
                    <Button size="sm" variant="outline" className="w-full bg-transparent" disabled>
                      <Clock className="mr-2 h-4 w-4" />
                      Coming Soon
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Career Timeline Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance text-center">Career Journey</h2>
          <p className="text-muted-foreground mb-12 text-lg text-center">Key milestones in my engineering path</p>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-2 border-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Calendar className="h-5 w-5 text-blue-400" />
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full mt-2 bg-gradient-to-b from-blue-500/30 to-transparent" />
                  )}
                </div>

                <div className="flex-1 pb-8">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-2xl font-bold text-blue-400">{item.year}</span>
                    <h3 className="text-xl font-semibold group-hover:text-blue-400 transition-colors">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-blue-500/5 border-blue-500/20">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Let's Connect</h2>
            <p className="text-muted-foreground mb-8 text-lg leading-relaxed max-w-2xl mx-auto">
              I'm actively seeking backend engineering opportunities with innovative teams. Let's discuss how I can
              contribute to building scalable, impactful systems.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
              >
                <Link href="mailto:reeen1030@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Send Email
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link
                  href="https://www.linkedin.com/in/ren-nakamura-402876270/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="mr-2 h-5 w-5" />
                  LinkedIn
                </Link>
              </Button>
            </div>

            <div className="flex justify-center gap-6 text-muted-foreground">
              <Link
                href="https://github.com/rensurf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                <Github className="h-6 w-6" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/ren-nakamura-402876270/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
              <Link href="mailto:reeen1030@gmail.com" className="hover:text-foreground transition-colors">
                <Mail className="h-6 w-6" />
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-border">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 Ren Nakamura. Built with Next.js and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  )
}