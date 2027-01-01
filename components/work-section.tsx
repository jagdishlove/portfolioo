"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  BookOpen,
  Brain,
  ExternalLink,
  Github,
  GraduationCap,
  Lightbulb,
} from "lucide-react";
import {
  SiDocker,
  SiExpo,
  SiExpress,
  SiFirebase,
  SiFramer,
  SiGooglegemini,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiRazorpay,
  SiReact,
  SiRedis,
  SiOpenaigym,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { ProjectModal, type ProjectDetails } from "@/components/project-modal";

const normalizeTag = (tag: string) =>
  tag.toLowerCase().replace(/[^a-z0-9]/g, "");

const tagIconMap: Record<string, IconType> = {
  nextjs: SiNextdotjs,
  react: SiReact,
  reactnative: SiReact,
  vuejs: SiVuedotjs,
  nodejs: SiNodedotjs,
  express: SiExpress,
  expressjs: SiExpress,
  gemini: SiGooglegemini,
  langgraph: Brain,
  prisma: SiPrisma,
  redis: SiRedis,
  razorpay: SiRazorpay,
  docker: SiDocker,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwindcss: SiTailwindcss,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  postgres: SiPostgresql,
  neon: BadgeCheck,
  firebase: SiFirebase,
  supabase: SiSupabase,
  zustand: BadgeCheck,
  openai: SiOpenaigym,
  framermotion: SiFramer,
  expo: SiExpo,
  ai: Brain,
  education: GraduationCap,
  quiz: BookOpen,
  comingsoon: Lightbulb,
};

const getTagIcon = (tag: string) => tagIconMap[normalizeTag(tag)] || BadgeCheck;

type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  // Projects with details open a modal when their card is clicked
  details?: ProjectDetails;
};

const projects: Project[] = [
  {
    title: "Yatra.AI",
    description:
      "AI travel planner built with React, Express and LangGraph. A five-stage AI pipeline researches the destination, writes the itinerary, estimates the budget, and adds photos and map locations. Includes Google sign-in, a coin-based payment system with Razorpay, and an admin dashboard.",
    image: "/yatra.png",
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "LangGraph",
      "Gemini",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Firebase",
      "Razorpay",
      "Docker",
    ],
    liveUrl: "https://client-ten-swart-17.vercel.app",
    githubUrl: "https://github.com/jagdishlove/YatraAI",
    details: {
      video: "/brag.mp4",
      tagline: "AI Travel Planner. Plan less. Travel more.",
      overview:
        "A full-stack web app that turns a destination, dates, budget and interests into a day-by-day trip plan with costs, photos and a map.",
      problem:
        "Planning a trip means jumping between search results, maps, blogs and a budget spreadsheet. Yatra.AI brings these into one plan generated from a single form.",
      features: [
        "Generates day-by-day itineraries with a budget breakdown",
        "Shows places on an interactive map",
        "Saves trips, and shares them on WhatsApp",
        "Suggests travel packages that match the route, length, group size and budget",
        "Sells Trip Coins through Razorpay and keeps a transaction history",
        "Gives admins a dashboard for users, trips, payments and packages",
      ],
      pipeline: [
        "Form",
        "Research",
        "Itinerary",
        "Budget",
        "Images",
        "Map",
        "Saved trip",
      ],
      stack: [
        {
          layer: "Frontend",
          technology:
            "React 19, TypeScript, Vite, Tailwind CSS, Redux Toolkit, Leaflet",
        },
        { layer: "Backend", technology: "Express 5, TypeScript, Zod" },
        {
          layer: "AI",
          technology: "LangGraph, Google Gemini, Tavily search, Geoapify",
        },
        { layer: "Data", technology: "PostgreSQL (Prisma), Redis caching" },
        {
          layer: "Services",
          technology: "Firebase Auth, Razorpay, Cloudinary",
        },
        {
          layer: "Hosting",
          technology: "Vercel (frontend), Render with Docker (backend)",
        },
      ],
      highlights: [
        {
          title: "Safe payments",
          text: "The server verifies the Razorpay signature, amount and capture status, and credits coins only once even if verification is repeated.",
        },
        {
          title: "Fair billing",
          text: "Coins are deducted in the same database transaction that saves the trip, so a failed generation costs nothing.",
        },
        {
          title: "Caching",
          text: "Redis caches destination research and saved trips to avoid repeat work.",
        },
        {
          title: "Security",
          text: "HTTP-only session cookies, origin checks against CSRF, rate limiting, security headers and input validation.",
        },
        {
          title: "Graceful failure",
          text: "Clear screens for an unreachable server, missing configuration or a crash, in place of a blank page.",
        },
      ],
      role: "Designed and built the project end to end: interface, API, database, AI pipeline, payments and deployment.",
    },
  },
  {
    title: "PrepPath",
    description:
      "PrepPath is an AI-powered interview preparation app that turns a job description and your resume into a personalized plan. It gives you a match score, likely technical and behavioral questions with guidance on how to answer them, skill gaps ranked by severity, and a day-by-day preparation road map. You can also download a PDF resume tailored to the role.",
    image: "/prepPath.png",
    tags: ["AI", "React", "Node.js", "Express", "MongoDB", "Gemini"],
    liveUrl: "https://frontend-six-iota-62.vercel.app/",
    githubUrl: "https://github.com/jagdishlove/prepPath/tree/main",
  },
  {
    title: "Fluide",
    description:
      "Fluide is an AI-powered web application that lets you create a complete learning book by simply providing a topic. It automatically generates the subject, chapters, and content for the book, enriched with examples, explanations, and interactive quizzes. Fluide helps you learn efficiently by offering personalized, structured material and the ability to generate practice questions and quizzes for each chapter.",
    image: "/fluide.png", // Use a coming soon or relevant image
    tags: ["AI", "Next.js", "TypeScript", "Education", "Quiz", "LLM"],
    liveUrl: "https://f1uide.me/",
    githubUrl: "https://github.com/jagdishlove/fluide/tree/main",
  },
  {
    title: "Apple Reminder",
    description:
      "Built while learning React Native, this project recreates the Apple Reminders experience as a mobile-first app and is deployed on the web to showcase the same task-management flow.",
    image: "appleReminder.png", // Add image path here later
    tags: ["react native", "expo", "javascript", "postgres", "Neon"],
    liveUrl: "https://apple-reminder.vercel.app/",
    githubUrl: "https://github.com/jagdishlove/apple_reminder",
  },
  {
    title: "Batman Arkham shop E-commerce",
    description:
      "A stunning e-commerce website for the Batman: Arkham series, featuring a sleek design and user-friendly interface.",
    image: "batman.png",
    tags: [
      "React",
      "nodejs",
      "expressjs",
      "TypeScript",
      "zustand",
      "Tailwind CSS",
      "MongoDB",
    ],
    liveUrl: "https://batman-arkham-shop-client.vercel.app/",
    githubUrl: "https://github.com/jagdishlove/Batman_Arkham_shop",
  },
  {
    title: "FeedLoop",
    description:
      "Shaped an intuitive user experience by developing a lightweight, framework-agnostic feedback widget that can be integrated into any website via a single-line script tag.",
    image: "thoughtstyle.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    liveUrl: "https://thoughtsyde-qxn4.vercel.app/",
    githubUrl: "https://github.com/jagdishlove/covid19-tracker",
  },
  {
    title: "Covid-19 Tracker",
    description:
      "A real-time web application that displays up-to-date global and country-specific Covid-19 statistics, including confirmed cases, recoveries, and deaths. The project fetches data from a public API and presents it in a clean, responsive interface with interactive charts and tables.",
    image: "covid-19-tracker.png",
    tags: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://coive-19-tracker.web.app/",
    githubUrl: "https://github.com/jagdishlove/covid19-tracker",
  },
  {
    title: "Short-y",
    description:
      "Short-y is a lightweight and efficient web application that allows users to shorten long URLs into compact, easy-to-share links. Designed for simplicity and speed, Short-y helps make links more manageable while tracking usage data.",
    image: "short-y.png",
    tags: ["react", "Firebase", "Tailwind CSS"],
    liveUrl: "https://short-y-j4u3.vercel.app/",
    githubUrl: "https://github.com/jagdishlove/shortY",
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive portfolio website showcasing projects and skills with a modern design.",
    image: "portfolio_project.png",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: null,
    githubUrl: null,
  },
  {
    title: "GPT3 Animation Website",
    description:
      "A stunning website showcasing the capabilities of GPT-3 through interactive animations and examples.",
    image: "gpt3.png",
    tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "OpenAI"],
    liveUrl: "https://gpt3-jm.vercel.app/",
    githubUrl: "https://github.com/jagdishlove/gpt3-jm",
  },
];

export function WorkSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      // The section is many screens tall on mobile, so a ratio such as 0.1 may
      // never be reached. Show it as soon as any part is on screen.
      { threshold: 0 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-32 bg-secondary/30"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? "animate-fade-up" : "opacity-0"}`}
        >
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
            Selected Work
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
            Projects I've built
          </h2>
          <p className="text-lg text-muted-foreground">
            Here are some of my recent projects that showcase my skills in web
            development, design, and problem-solving.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const isComingSoon =
              project.tags && project.tags.includes("Coming Soon");
            return (
              <div
                key={project.title}
                className={`group relative bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 ${
                  isVisible ? "animate-fade-up" : "opacity-0"
                } flex flex-col h-full`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Card Head: Image */}
                {project.image && (
                  <div className="relative h-64 overflow-hidden bg-secondary">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-br from-card via-transparent to-transparent" />
                    {isComingSoon && (
                      <span className="absolute top-4 left-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg z-20">
                        Coming Soon
                      </span>
                    )}
                  </div>
                )}

                {/* Card Body: Title, Description, Tags */}
                <div className="flex flex-col flex-1 p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag: string) =>
                      (() => {
                        const TagIcon = getTagIcon(tag);

                        return (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-secondary text-muted-foreground rounded-full"
                          >
                            <TagIcon className="text-[12px]" />
                            {tag}
                          </span>
                        );
                      })(),
                    )}
                  </div>

                  {/* Spacer to push footer down if content is short */}
                  <div className="flex-1" />

                  {/* Stretched over the card so a click anywhere opens the modal */}
                  {project.details && (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-haspopup="dialog"
                      className="self-start mb-4 text-sm font-semibold text-foreground underline underline-offset-4 cursor-pointer after:absolute after:inset-0"
                    >
                      View details
                      <span className="sr-only"> about {project.title}</span>
                    </button>
                  )}

                  {/* Card Footer: Links */}
                  {project.liveUrl && (
                    <div className="relative z-10 self-start flex items-center gap-4 mt-2">
                      <a
                        href={project.liveUrl}
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:opacity-80 transition-opacity"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl ?? undefined}
                        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Github size={16} />
                        Source Code
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div
          className={`text-center mt-12 ${isVisible ? "animate-fade-up delay-600" : "opacity-0"}`}
        >
          <a
            href="https://github.com/jagdishlove"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium border border-border text-foreground rounded-full hover:bg-secondary transition-all hover:scale-105"
          >
            View All Projects on GitHub
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      <ProjectModal
        project={
          selectedProject?.details
            ? { ...selectedProject, details: selectedProject.details }
            : null
        }
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
