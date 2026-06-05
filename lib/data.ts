export type ProjectStatus = "Live" | "In Development" | "Active" | "Beta" | "Archived"

export type ProjectCategory = "Platforms" | "Communication" | "Automation & Tools" | "Security" | "Open Source"

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  technologies: string[]
  category: ProjectCategory
  liveUrl?: string
  githubUrl?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: "tinygpt",
    name: "tinyGPT",
    description: "A GPT-style language model built entirely from scratch using PyTorch. Includes a custom BPE tokenizer, transformer architecture, causal self-attention, mixed precision training, and text generation pipeline.",
    status: "Active",
    technologies: [
      "Python",
      "PyTorch",
      "Transformers",
      "Machine Learning",
      "NLP",
      "AI",
    ],
    category: "Open Source",
    githubUrl: "https://github.com/AkiTheMemeGod/tinyGPT",
    featured: true,
  },
  {
    id: "knowitall",
    name: "KnowItAll",
    description: "A local-first semantic image explorer for screenshots and photos. Powered by OpenCLIP embeddings and Qdrant vector search, allowing natural-language search across image collections without relying on cloud services.",
    status: "Active",
    technologies: [
      "Python",
      "FastAPI",
      "OpenCLIP",
      "Qdrant",
      "Vector Search",
      "AI",
    ],
    category: "Open Source",
    githubUrl: "https://github.com/AkiTheMemeGod/KnowItAll",
    featured: true,
  },
  {
    id: "zeroclick",
    name: "ZeroClick",
    description: "A Windows bulk application installer inspired by Ninite. Features a FastAPI-powered web interface, REST API, CLI toolkit, resumable downloads, and one-click software deployment.",
    status: "Active",
    technologies: ["Python", "FastAPI", "Typer", "SQLite", "Windows"],
    category: "Automation & Tools",
    githubUrl: "https://github.com/AkiTheMemeGod/ZeroClick",
    featured: true,
  },
  {
    id: "anarchkey",
    name: "AnarchKey",
    description: "A secure cloud password manager designed for developers. Store credentials, notes, and sensitive information with encryption and a clean, modern interface.",
    status: "Live",
    technologies: ["React", "Node.js", "MongoDB", "Docker"],
    category: "Platforms",
    liveUrl: "https://anarchkey.bytheseus.me",
    githubUrl: "https://github.com/AkiTheMemeGod/AnarchKey2.0",
    featured: true,
  },
  {
    id: "anarchvault",
    name: "AnarchVault",
    description: "A secure document vault built for storing and managing sensitive files. Features encrypted storage, file uploads, access control, and a self-hosted Docker deployment.",
    status: "Active",
    technologies: ["React", "Node.js", "MongoDB", "Docker"],
    category: "Security",
    githubUrl: "https://github.com/AkiTheMemeGod/AnarchVault",
    featured: true,
  },
  {
    id: "anarchpass",
    name: "AnarchPass",
    description: "A self-hosted password manager designed for local-first security. Manage encrypted credentials and sensitive data in a fully Dockerized environment under your control.",
    status: "Active",
    technologies: ["React", "Node.js", "MongoDB", "Docker", "Encryption"],
    category: "Security",
    githubUrl: "https://github.com/AkiTheMemeGod/PasswordManagerv3",
    featured: true,
  },
  {
    id: "entangled",
    name: "Entangled",
    description: "A modern real-time chat application built with Flutter. Focused on fast communication, clean UX, and cross-platform messaging.",
    status: "Live",
    technologies: ["Flutter", "Supabase", "Real-time Messaging"],
    category: "Communication",
    liveUrl: "https://getentangled.bytheseus.me",
    githubUrl: "https://github.com/AkiTheMemeGod/Entangled",
    featured: true,
  },
  {
    id: "relaymail",
    name: "RelayMail",
    description: "A lightweight email relay and delivery service built for applications, automation, and transactional messaging.",
    status: "Live",
    technologies: ["Python", "Flask", "REST API"],
    category: "Platforms",
    liveUrl: "https://relaymail.pythonanywhere.com",
    githubUrl: "https://github.com/AkiTheMemeGod/RelayMail",
    featured: true,
  },
]

export const technologies = [
  "Python",
  "PyTorch",
  "FastAPI",
  "React",
  "Node.js",
  "MongoDB",
  "Flutter",
  "Supabase",
  "Docker",
  "Linux",
  "Qdrant",
  "OpenCLIP",
  "Machine Learning",
  "AI",
  "NLP",
  "Vector Search",
  "SQLite",
  "Typer",
  "Express.js",
  "Cybersecurity",
  "Encryption",
  "REST APIs",
  "GitHub",
]

export const stats = [
  { label: "Projects Built", value: 20, suffix: "+" },
  { label: "GitHub Repositories", value: 80, suffix: "+" },
  { label: "Technologies Used", value: 20, suffix: "+" },
  { label: "Years Building", value: 3, suffix: "+" },
]

export const categories: ProjectCategory[] = [
  "Platforms",
  "Communication",
  "Automation & Tools",
  "Security",
  "Open Source",
]
export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter(project => project.category === category)
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(project => project.featured)
}
