export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  keyFeature: string;
  image: string;
  github: string;
  live: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Zelphic",
    description:
      "Instagram-like real-time social app with stories, reels, and live chat powered by WebSockets",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    keyFeature: "Real-time messaging & notifications",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&h=500&fit=crop",
    github: "#",
    live: "#",
  },
  {
    id: 2,
    title: "ShopForge",
    description:
      "Full-stack e-commerce platform with Stripe payment integration, admin dashboard and inventory management",
    tech: ["Next.js", "Stripe", "PostgreSQL", "Prisma"],
    keyFeature: "Stripe checkout & inventory management",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop",
    github: "#",
    live: "#",
  },
  {
    id: 3,
    title: "HireHub",
    description:
      "Job platform connecting developers with companies via smart matching algorithms and role-based access",
    tech: ["React", "Express", "MongoDB", "JWT"],
    keyFeature: "Role-based auth & job matching algorithm",
    image:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=500&fit=crop",
    github: "#",
    live: "#",
  },
];
