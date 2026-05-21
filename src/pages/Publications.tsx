import { ExternalLink, FileText, Code, BookOpen } from "lucide-react";
import { publications } from "../data/publications";
import SectionTitle from "../components/SectionTitle";
import MotionWrapper from "../components/MotionWrapper";
import BibtexPopover from "../components/BibtexPopover";

export default function Publications() {
  return (
    <main className="pt-16">
      <div className="section-container">
        <SectionTitle>Publications</SectionTitle>

        <MotionWrapper delay={0.1}>
          <p className="text-gray-600 mb-8 max-w-2xl">
            Selected publications from my research in AI security, computer
            vision, and machine learning.
          </p>
        </MotionWrapper>

        <div className="space-y-6">
          {publications.map((pub, index) => (
            <MotionWrapper key={pub.id} delay={0.1 + index * 0.1}>
              <article className="card">
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  {/* Year badge */}
                  <div className="lg:w-16 flex-shrink-0">
                    <span className="inline-block text-sm font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-md lg:text-center lg:w-full">
                      {pub.year}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-snug">
                      {pub.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{pub.authors}</p>
                    <p className="text-sm text-primary-600 font-medium mb-3 italic">
                      {pub.venue}
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">
                      {pub.abstract}
                    </p>

                    {/* Links */}
                    <div className="flex flex-wrap items-center gap-3">
                      {pub.pdfUrl && (
                        <a
                          href={pub.pdfUrl}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-primary-600 transition-colors"
                          aria-label={`Download PDF for ${pub.title}`}
                        >
                          <FileText className="w-3.5 h-3.5" />
                          PDF
                        </a>
                      )}
                      {pub.codeUrl && (
                        <a
                          href={pub.codeUrl}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-primary-600 transition-colors"
                          aria-label={`View code for ${pub.title}`}
                        >
                          <Code className="w-3.5 h-3.5" />
                          Code
                        </a>
                      )}
                      {pub.projectUrl && (
                        <a
                          href={pub.projectUrl}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-primary-600 transition-colors"
                          aria-label={`View project page for ${pub.title}`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Project Page
                        </a>
                      )}
                      {pub.bibtex && (
                        <BibtexPopover bibtex={pub.bibtex} />
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </MotionWrapper>
          ))}
        </div>

        <MotionWrapper delay={0.5}>
          <div className="mt-12 p-6 bg-gray-50 rounded-lg border border-gray-200 text-center">
            <BookOpen className="w-8 h-8 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">
              More publications coming soon. Check my{" "}
              <a
                href="#"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Google Scholar
              </a>{" "}
              for the full list.
            </p>
          </div>
        </MotionWrapper>
      </div>
    </main>
  );
}
