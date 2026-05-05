import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { useTranslation } from "react-i18next";

const projectsBase = [
  {
    image: "/projects/project1.png",
    tags: ["React", "Typescript", "NodeJS"],
    link: "#",
    github: "#",
  },
  {
    image: "/projects/project2.png",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    link: "#",
    github: "#",
  },
  {
    image: "/projects/project3.png",
    tags: ["React", "OpenAI", "Python", "FastAPI"],
    link: "#",
    github: "#",
  },
  {
    image: "/projects/project4.png",
    tags: ["Next.js", "Socket.io", "MongoDB", "Redis"],
    link: "#",
    github: "#",
  },
];

export const Projects = () => {
  const { t } = useTranslation();

  const projects = t("projects.items", { returnObjects: true });

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm uppercase">
            {t("projects.badge")}
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            {t("projects.title1")}{" "}
            <span className="font-serif italic text-white">
              {t("projects.title2")}
            </span>
          </h2>

          <p className="text-muted-foreground">
            {t("projects.desc")}
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group glass rounded-2xl overflow-hidden">

              <div className="relative aspect-video overflow-hidden">
                <img
                  src={projectsBase[idx].image}
                  className="w-full h-full object-cover group-hover:scale-110 transition"
                />

                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition">
                  <a href={projectsBase[idx].link} className="p-3 glass rounded-full">
                    <ArrowUpRight />
                  </a>
                  <a href={projectsBase[idx].github} className="p-3 glass rounded-full">
                    <Github />
                  </a>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {projectsBase[idx].tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 text-xs rounded-full bg-surface">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <AnimatedBorderButton>
            {t("projects.viewAll")}
            <ArrowUpRight />
          </AnimatedBorderButton>
        </div>

      </div>
    </section>
  );
};