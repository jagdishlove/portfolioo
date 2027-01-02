"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar, Mail, MapPin } from "lucide-react";
import { SiTcs } from "react-icons/si";
import type { IconType } from "react-icons";
import Image from "next/image";

type Experience = {
  company: string;
  monogram: string;
  icon?: IconType;
  // Path under public/, for example "/companies/kewordal.png"
  logo?: string;
  position: string;
  dates: string;
  location: string;
  tools: string[];
  achievements: string[];
};

const experienceData: Experience[] = [
  {
    company: "Kewordal",
    monogram: "K",
    logo: "/companies/kewordal.png",
    tools: ["React", "Material UI", "Stripe", "Keycloak", "AI"],
    position: "Senior Frontend Developer",
    dates: "Mar 2025 — Present",
    location: "Remote, UK",
    achievements: [
      "Led the Stripe payment integration for the learning platform and owned it from architecture to deployment, using React and Material UI.",
      "Built an AI content generator and a chatbot from scratch using React and external APIs.",
      "Added login and authentication with Keycloak and made the app faster.",
    ],
  },
  {
    company: "Birbal AI",
    monogram: "B",
    logo: "/companies/birbal-ai.svg",
    tools: ["React Query", "TypeScript", "Redux", "Axios", "GOV.UK Design System"],
    position: "Senior Frontend Developer",
    dates: "May 2022 — Dec 2024",
    location: "Remote, India",
    achievements: [
      "Built frontend features with React Query and TypeScript, and fixed data-handling bugs found in code reviews.",
      "Managed application state and API calls with Redux, Thunk and Axios.",
      "Delivered five features from Figma designs using the GOV.UK Design System, improving accessibility.",
    ],
  },
  {
    company: "Brandwox",
    monogram: "Bx",
    logo: "/companies/brandwox-mark.jpg",
    tools: ["React", "GraphQL", "Hasura", "Tailwind CSS"],
    position: "Mid Frontend Developer",
    dates: "Sep 2021 — May 2022",
    location: "Remote, India",
    achievements: [
      "Built three React dashboards connected to GraphQL and Hasura, and reduced page load times.",
      "Documented the internal design system, built with Tailwind CSS, to help new engineers get started.",
      "Worked on frontend projects for several clients, following WCAG accessibility guidelines.",
    ],
  },
  {
    company: "Tata Consultancy Services",
    monogram: "TCS",
    icon: SiTcs,
    tools: ["React", "Figma", "HTML/CSS", "Bootstrap"],
    position: "Junior Frontend Developer",
    dates: "Aug 2020 — Aug 2021",
    location: "Bangalore, India",
    achievements: [
      "Built ten UI components in React from Figma designs, tested for accessibility across major browsers.",
      "Helped build five accessible features for client brands, working closely with senior engineers.",
      "Fixed layout and usability bugs using HTML, CSS and Bootstrap.",
    ],
  },
];

// How far down the screen the progress line reaches, as a share of its height
const READING_LINE = 0.6;

function CompanyBadge({ exp }: { exp: Experience }) {
  if (exp.logo) {
    return (
      <Image
        src={exp.logo}
        alt=""
        width={48}
        height={48}
        className="h-full w-full rounded-full bg-white object-contain p-2"
      />
    );
  }
  if (exp.icon) return <exp.icon aria-hidden className="h-7 w-7" />;
  return (
    <span aria-hidden className="text-lg font-bold">
      {exp.monogram}
    </span>
  );
}

function TimelineItem({
  exp,
  index,
  reached,
}: {
  exp: Experience;
  index: number;
  reached: boolean;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLLIElement>(null);
  const onLeft = index % 2 === 0;
  const isCurrent = exp.dates.includes("Present");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );

    if (itemRef.current) observer.observe(itemRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <li
      ref={itemRef}
      className="relative pl-20 md:grid md:grid-cols-2 md:gap-24 md:pl-0"
    >
      {/* Company badge on the line, lit once the progress reaches it */}
      <div
        data-node
        className={`absolute left-0 top-6 z-10 flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 transition-all duration-500 motion-reduce:transition-none md:left-1/2 md:h-14 md:w-14 md:-translate-x-1/2 ${
          !reached
            ? "border-border bg-background text-muted-foreground"
            : // A logo keeps its own colours, so its badge stays on the page background
              `scale-110 border-primary shadow-lg shadow-primary/40 ${
                exp.logo ? "bg-background" : "bg-primary text-primary-foreground"
              }`
        }`}
      >
        <CompanyBadge exp={exp} />
      </div>

      <article
        className={`rounded-2xl border bg-background p-6 transition-all duration-700 ease-out hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/10 motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:p-8 ${
          onLeft ? "md:col-start-1" : "md:col-start-2"
        } ${reached ? "border-primary/40" : "border-border"} ${
          isVisible
            ? "translate-x-0 opacity-100"
            : `translate-x-8 opacity-0 ${onLeft ? "md:-translate-x-16" : "md:translate-x-16"}`
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} className="text-primary" />
            {exp.dates}
          </span>
          {isCurrent && (
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />
              Current
            </span>
          )}
        </div>

        <h3 className="text-2xl font-bold text-foreground">{exp.position}</h3>
        <p className="mt-1 font-medium text-primary">{exp.company}</p>
        <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin size={14} />
          {exp.location}
        </p>

        <ul className="mt-5 space-y-3">
          {exp.achievements.map((achievement) => (
            <li
              key={achievement}
              className="flex gap-3 leading-relaxed text-muted-foreground"
            >
              <span
                aria-hidden
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
              />
              <span>{achievement}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2">
          {exp.tools.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {tool}
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}

export function ExperienceSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [reachedCount, setReachedCount] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      // Any part on screen, as the section is many screens tall on mobile
      { threshold: 0 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Fill the line as the page scrolls
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const timeline = timelineRef.current;
      const progress = progressRef.current;
      if (!timeline || !progress) return;

      const line = window.innerHeight * READING_LINE;
      const { top, height } = timeline.getBoundingClientRect();
      const ratio = Math.min(Math.max((line - top) / height, 0), 1);
      progress.style.height = `${ratio * 100}%`;

      const nodes = timeline.querySelectorAll("[data-node]");
      setReachedCount(
        [...nodes].filter((node) => node.getBoundingClientRect().top < line)
          .length,
      );
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-32 bg-card overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`text-center max-w-3xl mx-auto mb-20 ${isVisible ? "animate-fade-up" : "opacity-0"}`}
        >
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
            Experience
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
            Where I've Worked
          </h2>
          <p className="text-lg text-muted-foreground">
            The teams I've worked with and what I built there.
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          <div
            aria-hidden
            className="absolute bottom-0 left-6 top-0 w-0.5 -translate-x-1/2 bg-border md:left-1/2"
          >
            <div ref={progressRef} className="relative w-full bg-primary">
              <span className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-primary shadow-[0_0_16px_4px] shadow-primary/50" />
            </div>
          </div>

          <ol className="space-y-12 md:space-y-16">
            {experienceData.map((exp, index) => (
              <TimelineItem
                key={exp.company}
                exp={exp}
                index={index}
                reached={index < reachedCount}
              />
            ))}
          </ol>
        </div>

        <div
          className={`text-center mt-12 ${isVisible ? "animate-fade-up delay-600" : "opacity-0"}`}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium border border-border text-foreground rounded-full hover:bg-secondary transition-all hover:scale-105"
          >
            Get in Touch
            <Mail size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
