import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

export type ProjectDetails = {
  video?: string;
  tagline: string;
  overview: string;
  problem: string;
  features: string[];
  pipeline: string[];
  stack: { layer: string; technology: string }[];
  challenges?: { challenge: string; fix: string }[];
  highlights: { title: string; text: string }[];
  role: string;
};

type ProjectModalProps = {
  project: {
    title: string;
    image: string;
    liveUrl: string | null;
    githubUrl: string | null;
    details: ProjectDetails;
  } | null;
  onClose: () => void;
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">
        {title}
      </h4>
      {children}
    </section>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <Dialog open={project !== null} onOpenChange={(open) => !open && onClose()}>
      {project && (
        <DialogContent className="flex max-h-[90vh] flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-3xl [&>button]:rounded-full [&>button]:bg-background [&>button]:p-2 [&>button]:opacity-100">
          <div className="overflow-y-auto">
            {project.details.video ? (
              // Starts muted because browsers block autoplay with sound
              <video
                src={project.details.video}
                poster={project.image}
                controls
                autoPlay
                muted
                playsInline
                aria-label={`${project.title} demo video`}
                className="aspect-video w-full bg-black"
              />
            ) : (
              <div className="relative aspect-video bg-secondary">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-cover"
                />
              </div>
            )}

            <div className="space-y-8 p-6 sm:p-8">
              <div className="space-y-3">
                <DialogTitle className="text-3xl font-bold text-foreground">
                  {project.title}
                </DialogTitle>
                <p className="font-medium text-foreground">
                  {project.details.tagline}
                </p>
                <DialogDescription className="text-base leading-relaxed">
                  {project.details.overview}
                </DialogDescription>

                <div className="flex flex-wrap gap-3 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      <Github size={16} />
                      Source Code
                    </a>
                  )}
                </div>
              </div>

              <Section title="The problem">
                <p className="leading-relaxed text-muted-foreground">
                  {project.details.problem}
                </p>
              </Section>

              <Section title="What it does">
                <ul className="list-disc space-y-1.5 pl-5 text-muted-foreground">
                  {project.details.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </Section>

              <Section title="How it works">
                <ol className="flex flex-wrap items-center gap-2 text-sm">
                  {project.details.pipeline.map((step, index) => (
                    <li key={step} className="flex items-center gap-2">
                      {index > 0 && (
                        <span aria-hidden className="text-muted-foreground">
                          →
                        </span>
                      )}
                      <span className="rounded-full bg-secondary px-3 py-1 text-foreground">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
                <dl className="divide-y divide-border rounded-xl border border-border text-sm">
                  {project.details.stack.map(({ layer, technology }) => (
                    <div
                      key={layer}
                      className="grid gap-1 px-4 py-3 sm:grid-cols-[7rem_1fr]"
                    >
                      <dt className="font-medium text-foreground">{layer}</dt>
                      <dd className="text-muted-foreground">{technology}</dd>
                    </div>
                  ))}
                </dl>
              </Section>

              {project.details.challenges && (
                <Section title="Challenges and fixes">
                  <ul className="divide-y divide-border rounded-xl border border-border text-sm">
                    {project.details.challenges.map(({ challenge, fix }) => (
                      <li key={challenge} className="space-y-1 px-4 py-3">
                        <p className="font-medium text-foreground">
                          {challenge}
                        </p>
                        <p className="text-muted-foreground">{fix}</p>
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              <Section title="Engineering highlights">
                <ul className="space-y-2 text-muted-foreground">
                  {project.details.highlights.map(({ title, text }) => (
                    <li key={title} className="leading-relaxed">
                      <strong className="font-semibold text-foreground">
                        {title}:
                      </strong>{" "}
                      {text}
                    </li>
                  ))}
                </ul>
              </Section>

              <Section title="My role">
                <p className="leading-relaxed text-muted-foreground">
                  {project.details.role}
                </p>
              </Section>
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
