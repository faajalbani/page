/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Terminal, 
  BookOpen, 
  Briefcase, 
  Cpu, 
  Shield, 
  Layers, 
  ExternalLink,
  ChevronRight,
  GraduationCap,
  Code2,
  Server,
  Globe,
  Database,
  Cloud,
  Microscope,
  Network,
  Send
} from 'lucide-react';

const Nav = () => (
  <nav className="fixed top-0 w-full z-50 border-b border-gh-border bg-gh-bg/80 backdrop-blur-md">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-md bg-gh-accent flex items-center justify-center">
          <span className="text-gh-bg font-bold text-sm">FA</span>
        </div>
        <span className="font-mono font-medium text-sm hidden sm:block">/albani/portfolio</span>
      </div>
      <div className="flex items-center gap-6 overflow-x-auto">
        <a href="#about" className="text-gh-muted hover:text-gh-text text-sm transition-colors whitespace-nowrap">About</a>
        <a href="#expertise" className="text-gh-muted hover:text-gh-text text-sm transition-colors whitespace-nowrap">Expertise</a>
        <a href="#experience" className="text-gh-muted hover:text-gh-text text-sm transition-colors whitespace-nowrap">Experience</a>
        <a href="#academic" className="text-gh-muted hover:text-gh-text text-sm transition-colors whitespace-nowrap">Academic</a>
      </div>
    </div>
  </nav>
);

const SectionHeading = ({ icon: Icon, title, subtitle }: { icon: any, title: string, subtitle?: string }) => (
  <div className="mb-8">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 rounded-lg bg-gh-border/50 border border-gh-border">
        <Icon className="w-5 h-5 text-gh-accent" />
      </div>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
    </div>
    {subtitle && <p className="text-gh-muted text-sm ml-11">{subtitle}</p>}
  </div>
);

const ExpertiseCard = ({ icon: Icon, title, items }: { icon: any, title: string, items: string[] }) => (
  <div className="p-6 rounded-xl border border-gh-border bg-gh-card hover:border-gh-muted transition-colors group">
    <Icon className="w-6 h-6 text-gh-muted group-hover:text-gh-accent mb-4 transition-colors" />
    <h3 className="font-medium mb-3">{title}</h3>
    <ul className="space-y-2">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-center gap-2 text-sm text-gh-muted">
          <div className="w-1 h-1 rounded-full bg-gh-border group-hover:bg-gh-accent" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-16">
      <Nav />

      <main className="max-w-7xl mx-auto px-4 py-20">
        {/* Hero Section */}
        <section id="about" className="mb-32 mt-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="grid lg:grid-cols-12 gap-12 items-center"
          >
            <div className="lg:col-span-8">
              <div className="mb-6 flex flex-wrap items-center gap-2 px-3 py-1 rounded-full border border-gh-border bg-gh-border/30 text-xs font-mono text-gh-muted w-fit">
                <span className="w-2 h-2 rounded-full bg-gh-accent animate-pulse" />
                28+ Years in Software Engineering • Master's Degree & PhD
              </div>
              <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                Fernando José <br />
                <span className="text-gh-muted">Ribeiro Albani</span>
              </h1>
              <p className="text-lg sm:text-xl text-gh-muted max-w-2xl mb-8 leading-relaxed">
                Staff Software Engineer and Chief AI Architect with a Master's degree at UFF and expertise in distributed systems, Kubernetes, and enterprise-scale Cloud architectures. 
                Currently redefining AI infrastructure at SONDA and pursuing a <span className="text-gh-text underline decoration-gh-accent underline-offset-4">PhD at UFF</span> focused on bridging advanced AI theory with industrial-grade software engineering.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <a href="https://github.com/faajalbani" target="_blank" rel="noreferrer" className="p-3 rounded-md border border-gh-border hover:bg-gh-card transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="https://www.linkedin.com/in/fernando-a-768bba139/?locale=pt" target="_blank" rel="noreferrer" className="p-3 rounded-md border border-gh-border hover:bg-gh-card transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-4 hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gh-accent/20 blur-[100px]" />
                <div className="relative p-6 rounded-2xl border border-gh-border bg-gh-card">
                  <div className="flex items-center gap-3 mb-6">
                    <Terminal className="w-5 h-5 text-gh-accent" />
                    <span className="font-mono text-xs text-gh-muted">career.log</span>
                  </div>
                  <div className="space-y-4 font-mono text-sm">
                    <div className="flex gap-4">
                      <span className="text-gh-muted">01</span>
                      <span className="text-gh-accent">Staff_AI_Architect@SONDA</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-gh-muted">02</span>
                      <span>PhD_Researcher@UFF_Embrapa</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-gh-muted">03</span>
                      <span className="text-[#3fb950]">Enterprise_Cloud_Arch</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-gh-muted">04</span>
                      <span>1_Billion+_Records_Scale</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-gh-muted">05</span>
                      <span className="opacity-50">..._</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Expertise Grid */}
        <section id="expertise" className="mb-32">
          <SectionHeading 
            icon={Cpu} 
            title="Technical Expertise" 
            subtitle="Core competencies applied to complex distributed systems and modern AI architectures."
          />
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <motion.div variants={itemVariants}>
              <ExpertiseCard 
                icon={Code2} 
                title="Languages & Core" 
                items={['Python & Java', 'JavaScript', 'SQL & Bash', 'LotusScript']} 
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <ExpertiseCard 
                icon={Network} 
                title="Distributed & CI/CD" 
                items={['GitHub Actions / Azure DevOps', 'Distributed Job Orchestration', 'Workflow Automation', 'CI/CD Pipelines']} 
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <ExpertiseCard 
                icon={Cloud} 
                title="Container & Cloud" 
                items={['Kubernetes (AKS / GKE)', 'Docker', 'Azure & GCP', 'Microservices Architecture']} 
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <ExpertiseCard 
                icon={Server} 
                title="SRE & Observability" 
                items={['Monitoring & Alerting', 'Incident Response', 'Runbooks', 'SLO/SLA Design']} 
              />
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <ExpertiseCard 
                icon={Layers} 
                title="AI / ML" 
                items={['LLMs & RAG', 'LangGraph', 'MLOps', 'pgvector']} 
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <ExpertiseCard 
                icon={Shield} 
                title="Security & Compliance" 
                items={['LGPD / GDPR', 'Role-Based Access (RBAC)', 'CPU-only Inference', 'Secure API Design']} 
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <ExpertiseCard 
                icon={Briefcase} 
                title="Engineering Practices" 
                items={['Agile Delivery', 'Testing Strategies', 'Arch. Decision Records (ADRs)', 'Technical Mentorship']} 
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <ExpertiseCard 
                icon={Database} 
                title="Data & Integration" 
                items={['Databricks & Data Lake', 'Azure Data Factory', 'Cosmos DB', 'ETL Pipelines']} 
              />
            </motion.div>
          </motion.div>
        </section>

        {/* Experience & Academic */}
        <div className="grid lg:grid-cols-12 gap-12 mb-32">
          {/* Professional Section */}
          <section id="experience" className="lg:col-span-7">
            <SectionHeading 
              icon={Briefcase} 
              title="Professional Experience" 
              subtitle="28+ years building enterprise-scale software."
            />
            <div className="space-y-12">
              <div className="relative pl-8 border-l border-gh-border">
                <div className="absolute -left-[5px] top-0 w-[9px] h-[9px] rounded-full bg-gh-accent shadow-[0_0_10px_rgba(88,166,255,0.5)]" />
                <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                  <h4 className="font-bold text-lg">Chief AI Architect & Staff Tech Lead</h4>
                  <span className="text-xs font-mono text-gh-muted bg-gh-border/30 px-2 py-0.5 rounded">Sep 2015 – Present (10+ yrs)</span>
                </div>
                <p className="text-gh-accent text-sm font-medium mb-4">SONDA IT</p>
                <ul className="text-sm text-gh-muted leading-relaxed space-y-3 list-disc pl-4">
                  <li><strong>Distributed Systems at Scale:</strong> Architected a high-availability semantic analysis platform processing 1 billion+ customer records for a major financial institution (Python/FastAPI/pgvector), deployed on K8s with sub-2s latency.</li>
                  <li><strong>CI/CD & Cloud Infrastructure:</strong> Designed CI/CD pipelines across Azure DevOps and GitHub Actions. Managed K8s infrastructure on Azure AKS and GCP GKE.</li>
                  <li><strong>Security & Compliance:</strong> Designed CPU-only, on-premises AI inference architecture for a regulated financial client under LGPD compliance with zero data exfiltration.</li>
                  <li><strong>Leadership & Mentorship:</strong> Lead squads across Financial Services, Telecom, Agribusiness, and Healthcare. Conducted a massive codebase audit, reducing pipeline runtime from 534 hours to 2–4 hours per cycle.</li>
                </ul>
              </div>

              <div className="relative pl-8 border-l border-gh-border">
                <div className="absolute -left-[1px] top-0 w-[2px] h-[9px] bg-gh-border" />
                <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                  <h4 className="font-bold text-lg">Technology Consultant — Senior Software Engineer</h4>
                  <span className="text-xs font-mono text-gh-muted bg-gh-border/30 px-2 py-0.5 rounded">Jan 2011 – Aug 2016</span>
                </div>
                <p className="text-gh-accent text-sm font-medium mb-4">Accenture</p>
                <ul className="text-sm text-gh-muted leading-relaxed space-y-3 list-disc pl-4">
                  <li>Led onsite engineering teams at TIM (Telecom), managing stakeholder expectations and enterprise project delivery.</li>
                  <li>End-to-end full-stack development using IBM Lotus Notes/Domino, JavaScript (AJAX/jQuery).</li>
                  <li>Architected data integrations across heterogeneous platforms (Oracle, SQL Server) via Web Services and Python/Bash ETL pipelines.</li>
                </ul>
              </div>

              <div className="relative pl-8 border-l border-gh-border">
                <div className="absolute -left-[1px] top-0 w-[2px] h-[9px] bg-gh-border" />
                <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                  <h4 className="font-bold text-lg">Systems Analyst — Lead Developer</h4>
                  <span className="text-xs font-mono text-gh-muted bg-gh-border/30 px-2 py-0.5 rounded">Jan 2009 – Dec 2010</span>
                </div>
                <p className="text-gh-accent text-sm font-medium mb-4">Infotec</p>
                <p className="text-sm text-gh-muted leading-relaxed">
                  Lead Developer in Java and IBM Lotus Notes. Managed database modeling, architecture, and full SDLC for scalable business processes.
                </p>
              </div>

              <div className="relative pl-8 border-l border-gh-border">
                <div className="absolute -left-[1px] top-0 w-[2px] h-[9px] bg-gh-border" />
                <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                  <h4 className="font-bold text-lg">Systems Analyst — Software Engineer</h4>
                  <span className="text-xs font-mono text-gh-muted bg-gh-border/30 px-2 py-0.5 rounded">Apr 2006 – Dec 2008</span>
                </div>
                <p className="text-gh-accent text-sm font-medium mb-4">HP (Hewlett-Packard)</p>
                <p className="text-sm text-gh-muted leading-relaxed">
                  Developed and maintained high-availability enterprise Java solutions adhering to HP's global engineering standards. Collaborated with global teams on architecture optimizations.
                </p>
              </div>

              <div className="relative pl-8 border-l border-gh-border">
                <div className="absolute -left-[1px] top-0 w-[2px] h-[9px] bg-gh-border" />
                <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                  <h4 className="font-bold text-lg">Systems Analyst — Software Engineer</h4>
                  <span className="text-xs font-mono text-gh-muted bg-gh-border/30 px-2 py-0.5 rounded">Jan 1998 – Mar 2006</span>
                </div>
                <p className="text-gh-accent text-sm font-medium mb-4">IBM</p>
                <p className="text-sm text-gh-muted leading-relaxed">
                  Foundation in large-scale, high-reliability distributed systems and Java engineering for mission-critical enterprise platforms over 8+ years.
                </p>
              </div>
            </div>
          </section>

          {/* Academic & Languages Section */}
          <section id="academic" className="lg:col-span-5 flex flex-col gap-12">
            <div>
              <SectionHeading 
                icon={GraduationCap} 
                title="Education" 
              />
              
              <div className="space-y-6">
                <div className="p-6 rounded-xl border border-gh-accent/20 bg-gh-accent/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Microscope className="w-20 h-20" />
                  </div>
                  <h4 className="font-bold text-lg mb-1">PhD in Biosystems Engineering</h4>
                  <p className="text-gh-accent text-sm font-medium mb-3">UFF & Embrapa Solos</p>
                  <p className="text-xs font-mono text-gh-muted mb-4">Mar 2025 – Present</p>
                  <p className="text-sm text-gh-text/90 leading-relaxed">
                    AI for Complex Systems Analysis. Bridging advanced computer science theory with high-performance practical demands.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-gh-border bg-gh-card">
                  <h4 className="font-bold mb-1">Master of Science (MSc)</h4>
                  <p className="text-gh-accent text-xs font-medium mb-2">Universidade Federal Fluminense (UFF)</p>
                  <p className="text-xs font-mono text-gh-muted mb-2">Jan 2023 – Dec 2024</p>
                  <p className="text-sm text-gh-muted">Biosystems Engineering — Integration of Software Engineering and AI for complex system analysis.</p>
                </div>

                <div className="p-5 rounded-xl border border-gh-border bg-gh-card">
                  <h4 className="font-bold mb-1">Associate's Degree</h4>
                  <p className="text-gh-accent text-xs font-medium mb-2">Estácio</p>
                  <p className="text-xs font-mono text-gh-muted mb-2">Jan 2020 – Dec 2022</p>
                  <p className="text-sm text-gh-muted">Systems Analysis and Development. Software Engineering & Modern Tech Stacks.</p>
                </div>

                <div className="p-5 rounded-xl border border-gh-border bg-gh-card">
                  <h4 className="font-bold mb-1">Bachelor of Pharmacy (B.Pharm)</h4>
                  <p className="text-gh-accent text-xs font-medium mb-2">Estácio</p>
                  <p className="text-xs font-mono text-gh-muted mb-2">Jul 2019 – Jun 2025</p>
                  <p className="text-sm text-gh-muted">Pharmaceutical Sciences, Bioinformatics & Biotechnology. Provides regulatory rigor mapping to secure software delivery.</p>
                </div>

                <div className="p-5 rounded-xl border border-gh-border bg-gh-card">
                  <h4 className="font-bold mb-1">Bachelor of Science (B.Sc.)</h4>
                  <p className="text-gh-accent text-xs font-medium mb-2">Universidade Gama Filho</p>
                  <p className="text-xs font-mono text-gh-muted mb-2">1996 – 2000</p>
                  <p className="text-sm text-gh-muted">Computer Science (Informatics) — Software Engineering, Algorithms.</p>
                </div>
              </div>
            </div>

            <div>
              <SectionHeading 
                icon={Globe} 
                title="Languages" 
              />
              <div className="flex flex-col gap-3">
                <div className="bg-gh-card border border-gh-border p-4 rounded-xl flex items-center justify-between">
                  <span className="font-medium">Portuguese</span>
                  <span className="text-sm text-gh-muted font-mono">Native</span>
                </div>
                <div className="bg-gh-card border border-gh-border p-4 rounded-xl flex items-center justify-between">
                  <span className="font-medium">English</span>
                  <span className="text-sm text-gh-muted font-mono">Fluent</span>
                </div>
                <div className="bg-gh-card border border-gh-border p-4 rounded-xl flex items-center justify-between">
                  <span className="font-medium">Spanish</span>
                  <span className="text-sm text-gh-muted font-mono">Professional Working</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Closing Quote/Mindset */}
        <section className="py-20 border-y border-gh-border flex flex-col items-center text-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold mb-8 italic text-gh-text/90">
              "Engineering is the art of organizing complexity to serve simplicity."
            </h2>
            <p className="text-gh-muted">
              Combining deep academic perspective with hands-on senior leadership to build the next generation of resilient systems.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-gh-border py-12 bg-gh-card">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-md bg-gh-border flex items-center justify-center font-bold text-gh-text text-lg">
              FA
            </div>
            <div className="text-left">
              <p className="font-bold text-sm">Fernando Albani</p>
              <p className="text-xs text-gh-muted uppercase tracking-widest font-mono">Chief AI Architect</p>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <a href="https://github.com/faajalbani" target="_blank" rel="noreferrer" className="text-gh-muted hover:text-gh-accent transition-colors"><Github className="w-5 h-5" /></a>
            <a href="https://www.linkedin.com/in/fernando-a-768bba139/?locale=pt" target="_blank" rel="noreferrer" className="text-gh-muted hover:text-gh-accent transition-colors"><Linkedin className="w-5 h-5" /></a>
          </div>
          
          <p className="text-xs text-gh-muted font-mono">
            &copy; 2026 Fernando Albani. Built with focus.
          </p>
        </div>
      </footer>
    </div>
  );
}

