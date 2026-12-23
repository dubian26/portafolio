import { Bot, Cloud, Code, Code2, Database, Monitor, Terminal, Workflow, LucideIcon } from "lucide-react"
import dashboardImage from "./assets/dashboard.webp"
import ecomerceImage from "./assets/ecommerce.webp"
import tiendaonlineImage from "./assets/tiendaonline.webp"

export interface Skill {
   title: string
   subtitle: string
   icon: LucideIcon
}

export interface Experience {
   period: string
   role: string
   company: string
   description?: string
   bullets?: string[]
}

export interface Project {
   title: string
   description: string
   image: string
   tags: string[]
   links: {
      demo?: string
      code?: string
      caseStudy?: string
      docs?: string
      noLink?: string
   }
}

export const SKILLS: Record<string, Skill[]> = {
   es: [
      { title: "ASP.NET Core", subtitle: "ESPECIALISTA BACKEND", icon: Code2 },
      { title: "Node.js + NestJS", subtitle: "DESARROLLO BACKEND", icon: Code },
      { title: "React + TypeScript", subtitle: "DESARROLLO FRONTEND", icon: Monitor },
      { title: "AWS", subtitle: "ECS, LAMBDA, SQS, S3, CLOUDWATCH", icon: Cloud },
      { title: "SQL Server / Postgres", subtitle: "BASES DE DATOS RELACIONALES", icon: Database },
      { title: "Python", subtitle: "SOLUCIONES BACKEND", icon: Terminal },
      { title: "Azure DevOps", subtitle: "CI/CD Y ENTREGA CONTINUA", icon: Workflow },
      { title: "Agentes de IA", subtitle: "CLAUDE CODE, CODEX, ANTIGRAVITY, OPENCODE", icon: Bot },
   ],
   en: [
      { title: "ASP.NET Core", subtitle: "BACKEND SPECIALIST", icon: Code2 },
      { title: "Node.js + NestJS", subtitle: "BACKEND DEVELOPMENT", icon: Code },
      { title: "React + TypeScript", subtitle: "FRONTEND DEVELOPMENT", icon: Monitor },
      { title: "AWS", subtitle: "ECS, LAMBDA, SQS, S3, CLOUDWATCH", icon: Cloud },
      { title: "SQL Server / Postgres", subtitle: "RELATIONAL DATABASES", icon: Database },
      { title: "Python", subtitle: "BACKEND SOLUTIONS", icon: Terminal },
      { title: "Azure DevOps", subtitle: "CI/CD AND CONTINUOUS DELIVERY", icon: Workflow },
      { title: "AI Agents", subtitle: "CLAUDE CODE, CODEX, ANTIGRAVITY, OPENCODE", icon: Bot },
   ]
}

export const EXPERIENCE: Record<string, Experience[]> = {
   es: [
      {
         period: "2026 — Actualidad",
         role: "Desarrollador Backend",
         company: "Fundación delamujer",
         description: "Entidad financiera especializada en microcrédito para emprendedores y microempresarios.",
         bullets: [
            "Desarrollo servicios en .NET aplicando Arquitecturas Limpias, complementados con soluciones en Python.",
            "Diseño e implemento soluciones en AWS con ECS, Lambda, SQS, S3, CloudWatch y End User Messaging, entre otros servicios.",
         ],
      },
      {
         period: "2014 — 2026",
         role: "Líder Técnico (2019 — 2026) · Desarrollador Full Stack (2014 — 2019)",
         company: "Sistemas y Computadores S.A.",
         description: "Proyecto Afiliaciones ARL: plataforma de afiliación a riesgos laborales.",
         bullets: [
            "Dirigí el desarrollo de aplicaciones empresariales con Arquitecturas Limpias y patrones de diseño, asegurando escalabilidad y mantenibilidad.",
            "Diseñé interfaces modernas y responsivas integradas con APIs REST para el portal transaccional principal, con cerca de 60.000 usuarios.",
            "Optimicé procesos de alta concurrencia sobre una base de cerca de 400.000 empleadores y más de 3,5 millones de trabajadores.",
            "Implementé CI/CD en Azure DevOps, reduciendo la ventana de mantenimiento en producción de 2 horas a unos 20 minutos.",
            "Diseñé motores de formularios web dinámicos, cargue de archivos y un sistema de afiliación masiva que procesa cerca de 20.000 afiliaciones diarias, con autómatas para procesamiento por lotes.",
            "Creé soluciones backend de alta complejidad para la automatización de procesos internos y gestión de la operación.",
         ],
      },
      {
         period: "2010 — 2014",
         role: "Ingeniero Desarrollador Auxiliar",
         company: "Sistemas y Computadores S.A.",
         description: "Desarrollé aplicaciones web, diseñé modelos de base de datos, generé consultas SQL " +
            "y reportes empresariales, e implementé interfaces de usuario con HTML, CSS, JavaScript, jQuery y Bootstrap.",
      },
      {
         period: "2008 — 2009",
         role: "Ingeniero Desarrollador Web",
         company: "Systemico Software",
         description: "Mantenimiento y desarrollo de módulos para el sistema de gestión documental, " +
            "utilizando Perl y JavaScript.",
      },
   ],
   en: [
      {
         period: "2026 — Present",
         role: "Backend Developer",
         company: "Fundación delamujer",
         description: "Financial institution specializing in microcredit for entrepreneurs and small business owners.",
         bullets: [
            "I develop .NET services applying Clean Architecture, complemented with Python solutions.",
            "I design and implement AWS solutions with ECS, Lambda, SQS, S3, CloudWatch, and End User Messaging, among other services.",
         ],
      },
      {
         period: "2014 — 2026",
         role: "Technical Lead (2019 — 2026) · Full Stack Developer (2014 — 2019)",
         company: "Sistemas y Computadores S.A.",
         description: "ARL Affiliations Project: occupational risk insurance enrollment platform.",
         bullets: [
            "Led the development of enterprise applications with Clean Architecture and design patterns, ensuring scalability and maintainability.",
            "Designed modern, responsive interfaces integrated with REST APIs for the main transactional portal, with about 60,000 users.",
            "Optimized high-concurrency processes over a base of about 400,000 employers and more than 3.5 million workers.",
            "Implemented CI/CD in Azure DevOps, reducing the production maintenance window from 2 hours to about 20 minutes.",
            "Designed dynamic web form engines, file uploads, and a bulk enrollment system that processes about 20,000 enrollments a day, with automated batch processing.",
            "Created highly complex backend solutions to automate internal processes and manage operations.",
         ],
      },
      {
         period: "2010 — 2014",
         role: "Assistant Development Engineer",
         company: "Sistemas y Computadores S.A.",
         description: "Developed web applications, designed database models, wrote SQL queries and business reports, " +
            "and implemented user interfaces with HTML, CSS, JavaScript, jQuery, and Bootstrap.",
      },
      {
         period: "2008 — 2009",
         role: "Web Developer",
         company: "Systemico Software",
         description: "Maintained and developed modules for the document management system, using Perl and JavaScript.",
      },
   ]
}

export const PROJECTS: Record<string, Project[]> = {
   es: [
      {
         title: "Proyecto de Afiliaciones ARL",
         description: "Mi experiencia como Líder Técnico en Sistemas y Computadores S.A. para el proyecto de ARL, " +
            "me permitió diseñar APIs con arquitecturas limpias, garantizando la integridad de datos en procesos de alta criticidad. " +
            "La plataforma atiende a cerca de 60.000 usuarios, con una base de cerca de 400.000 empleadores y más de 3,5 millones de trabajadores, " +
            "y procesa cerca de 20.000 afiliaciones masivas diarias.",
         image: dashboardImage,
         tags: ["ASP.NET", "SQL SERVER", "Clean Architecture"],
         links: { noLink: "#" },
      },
      {
         title: "Demo Tienda Online con React + IndexedDB",
         description: "Esta aplicación es una demostración de un sistema de inventario " +
            "para tiendas virtuales. Su objetivo es mostrar algunas de mis habilidades " +
            "técnicas  en el desarrollo de aplicaciones web modernas. " +
            "En la capa de persistencia de datos se utiliza IndexedDB " +
            "para simular el backend, base de datos local en el navegador.",
         image: ecomerceImage,
         tags: ["REACT", "TYPESCRIPT", "INDEXEDDB"],
         links: {
            demo: "https://demo-tienda-online-react.vercel.app",
            code: "https://github.com/dubian26/demo-tienda-online-react"
         },
      },
      {
         title: "Demo Tienda Online con React + NodeJs + Postgres",
         description: "Demo de un sistema de inventario para tiendas virtuales. " +
            "Esta vez quiero usar tecnologías del ecosistema Javascript como NodeJs, " +
            "Prisma, Postgres, entre otros.",
         image: tiendaonlineImage,
         tags: ["REACT", "NODEJS", "POSTGRES"],
         links: {
            demo: "https://demo-tienda-online-full.vercel.app",
            code: "https://github.com/dubian26/demo-tienda-online-full"
         },
      },
   ],
   en: [
      {
         title: "ARL Affiliations Project",
         description: "My experience as Technical Lead at Sistemas y Computadores S.A. for the ARL project " +
            "allowed me to design APIs with clean architectures, ensuring data integrity in high-criticality processes. " +
            "The platform serves about 60,000 users, over a base of about 400,000 employers and more than 3.5 million workers, " +
            "and processes about 20,000 bulk enrollments a day.",
         image: dashboardImage,
         tags: ["ASP.NET", "SQL SERVER", "Clean Architecture"],
         links: { noLink: "#" },
      },
      {
         title: "Online Store Demo with React + IndexedDB",
         description: "This application is a demonstration of an inventory system for virtual stores. " +
            "Its goal is to show some of my technical skills in modern web application development. " +
            "In the data persistence layer, IndexedDB is used to simulate the backend, a local database in the browser.",
         image: ecomerceImage,
         tags: ["REACT", "TYPESCRIPT", "INDEXEDDB"],
         links: {
            demo: "https://demo-tienda-online-react.vercel.app",
            code: "https://github.com/dubian26/demo-tienda-online-react"
         },
      },
      {
         title: "Online Store Demo with React + Node.js + Postgres",
         description: "Demo of an inventory system for virtual stores. This time I want to use technologies " +
            "from the JavaScript ecosystem such as Node.js, Prisma, Postgres, among others.",
         image: tiendaonlineImage,
         tags: ["REACT", "NODEJS", "POSTGRES"],
         links: {
            demo: "https://demo-tienda-online-full.vercel.app",
            code: "https://github.com/dubian26/demo-tienda-online-full"
         },
      },
   ]
}

export const TRANSLATIONS = {
   es: {
      nav: [
         { name: "Sobre mí", id: "about" },
         { name: "Habilidades", id: "skills" },
         { name: "Experiencia", id: "experience" },
         { name: "Proyectos", id: "projects" },
         { name: "Contacto", id: "contact" }
      ],
      hero: {
         available: "Disponible",
         title: "Líder Técnico Full Stack",
         description: "Ingeniero de Sistemas con más de 15 años de experiencia en desarrollo de software, 6 de ellos como Líder Técnico. Especialista en aplicaciones escalables con .NET, Node.js, React y AWS, Arquitecturas Limpias y patrones de diseño, con enfoque en la alta productividad mediante agentes de IA.",
         viewProjects: "Ver Proyectos",
         contact: "Contactar",
      },
      skills: {
         tag: "Core Stack",
         title: "Habilidades & Experiencia",
         description: "Dominio profundo de tecnologías modernas para construir aplicaciones de grado empresarial con un enfoque en mantenibilidad y rendimiento.",
         cleanArch: {
            title: "Clean Architecture (DDD)",
            description: "Domain-Driven-Design me permitió escalar y mantener las reglas de negocio de forma robusta. Gracias a la inyección de dependencias y la responsabilidad única de los repositorios, logré implementar pruebas unitarias eficaces mediante mocks, validando no solo funciones aisladas sino casos de uso completos. Esto garantizó despliegues a producción seguros y una estabilidad constante en cada nueva funcionalidad."
         },
         patterns: {
            title: "Patrones de Diseño",
            description: "Mi enfoque en el desarrollo de API va más allá del CRUD básico. Implemento patrones avanzados como CQRS para optimizar el rendimiento y otros para resolver la consistencia en sistemas distribuidos. Utilizo Repository Pattern junto a Unit of Work para un acceso a datos estructurado, priorizando siempre la legibilidad (Clean Code) mediante patrones creacionales, mediador, Early Return, entre otros, permitiendo que la lógica de negocio sea el centro de la aplicación."
         }
      },
      experience: {
         tag: "Trayectoria",
         title: "Línea de Tiempo"
      },
      projects: {
         tag: "Portafolio",
         title: "Proyectos Destacados",
         viewGitHub: "Ver demos en GitHub",
         documentation: "Documentación"
      },
      contact: {
         tag: "¿Tienes un proyecto en mente?",
         title: "Trabajemos juntos para construir algo increíble.",
         button: "Contactar ahora",
         sendEmail: "Envíame un Email",
         downloadCV: "Descargar CV"
      }
   },
   en: {
      nav: [
         { name: "About", id: "about" },
         { name: "Skills", id: "skills" },
         { name: "Experience", id: "experience" },
         { name: "Projects", id: "projects" },
         { name: "Contact", id: "contact" }
      ],
      hero: {
         available: "Available",
         title: "Full Stack Technical Lead",
         description: "Systems Engineer with more than 15 years of experience in software development, 6 of them as Technical Lead. Specialist in scalable applications with .NET, Node.js, React, and AWS, Clean Architecture, and design patterns, with a focus on high productivity through AI agents.",
         viewProjects: "View Projects",
         contact: "Contact Me",
      },
      skills: {
         tag: "Core Stack",
         title: "Skills & Expertise",
         description: "Deep mastery of modern technologies to build enterprise-grade applications with a focus on maintainability and performance.",
         cleanArch: {
            title: "Clean Architecture (DDD)",
            description: "Domain-Driven Design allowed me to scale and maintain business rules robustly. Thanks to dependency injection and the single responsibility of repositories, I implemented effective unit tests using mocks, validating not only isolated functions but complete use cases. This guaranteed secure production deployments and constant stability in every new feature."
         },
         patterns: {
            title: "Design Patterns",
            description: "My approach to API development goes beyond basic CRUD. I master advanced patterns like CQRS to optimize performance and others to resolve consistency in distributed systems. I use the Repository Pattern along with Unit of Work for structured data access, and always prioritize readability (Clean Code) through creational patterns, mediator, Early Return, among others, allowing business logic to be the center of the application."
         }
      },
      experience: {
         tag: "Trajectory",
         title: "Experience Timeline"
      },
      projects: {
         tag: "Portfolio",
         title: "Featured Projects",
         viewGitHub: "View demos on GitHub",
         documentation: "Documentation"
      },
      contact: {
         tag: "Have a project in mind?",
         title: "Let's work together to build something amazing.",
         button: "Contact now",
         sendEmail: "Send me an Email",
         downloadCV: "Download CV"
      }
   }
}
