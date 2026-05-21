import { ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import SectionTitle from "../components/SectionTitle";
import MotionWrapper from "../components/MotionWrapper";
import GitHubIcon from "../components/GitHubIcon";

export default function Projects() {
  return (
    <main className="pt-16">
      <div className="section-container">
        <SectionTitle>Projects</SectionTitle>

        <MotionWrapper delay={0.1}>
          <p className="text-gray-600 mb-8 max-w-2xl">
            Selected projects from my research and coursework. Check my{" "}
            <a
              href="https://github.com/zack-kong"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              GitHub
            </a>{" "}
            for more.
          </p>
        </MotionWrapper>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <MotionWrapper
              key={project.id}
              delay={0.1 + index * 0.1}
            >
              <div className="card h-full flex flex-col">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed flex-1 mb-4">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 mt-auto pt-3 border-t border-gray-100">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-primary-600 transition-colors"
                      aria-label={`View source code for ${project.title}`}
                    >
                      <GitHubIcon className="w-4 h-4" />
                      Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-primary-600 transition-colors"
                      aria-label={`View live demo for ${project.title}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </main>
  );
}
