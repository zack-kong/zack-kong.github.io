import { useState } from "react";
import { BookOpen, ExternalLink, University } from "lucide-react";
import { courses } from "../data/courses";
import type { Course } from "../data/courses";
import SectionTitle from "../components/SectionTitle";
import MotionWrapper from "../components/MotionWrapper";

export default function CourseNotes() {
  const [filter, setFilter] = useState<"All" | "UMich" | "PolyU">("All");

  const filteredCourses =
    filter === "All"
      ? courses
      : courses.filter((c) => c.university === filter);

  const groupedCourses = filteredCourses.reduce<
    Record<string, Course[]>
  >((acc, course) => {
    const key = course.university;
    if (!acc[key]) acc[key] = [];
    acc[key].push(course);
    return acc;
  }, {});

  return (
    <main className="pt-16">
      <div className="section-container">
        <SectionTitle>Course Notes</SectionTitle>

        <MotionWrapper delay={0.1}>
          <p className="text-gray-600 mb-6 max-w-2xl">
            Course notes and resources from my graduate studies at UMich and
            undergraduate studies at PolyU.
          </p>
        </MotionWrapper>

        {/* Filter Tabs */}
        <MotionWrapper delay={0.15}>
          <div className="flex gap-2 mb-8" role="tablist" aria-label="Filter by university">
            {(["All", "UMich", "PolyU"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                role="tab"
                aria-selected={filter === tab}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === tab
                    ? "bg-primary-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tab === "All" ? "All Courses" : tab}
              </button>
            ))}
          </div>
        </MotionWrapper>

        {/* Course List by University */}
        {Object.entries(groupedCourses).map(([university, uniCourses]) => (
          <div key={university} className="mb-10">
            <MotionWrapper delay={0.2}>
              <div className="flex items-center gap-2 mb-4">
                <University
                  className={`w-5 h-5 ${
                    university === "UMich" ? "text-blue-600" : "text-red-600"
                  }`}
                />
                <h3 className="text-xl font-semibold text-gray-900">
                  {university === "UMich"
                    ? "University of Michigan"
                    : "The Hong Kong Polytechnic University"}
                </h3>
              </div>
            </MotionWrapper>

            <div className="grid md:grid-cols-2 gap-4">
              {uniCourses.map((course, index) => (
                <MotionWrapper
                  key={course.code}
                  delay={0.2 + index * 0.05}
                >
                  <div className="card h-full flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded ${
                          course.university === "UMich"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {course.code}
                      </span>
                      <span className="text-xs text-gray-400">
                        {course.semester}
                      </span>
                    </div>
                    <h4 className="text-base font-semibold text-gray-900 mb-2">
                      {course.name}
                    </h4>
                    {course.description && (
                      <p className="text-sm text-gray-500 flex-1 mb-4">
                        {course.description}
                      </p>
                    )}
                    <a
                      href={course.notesUrl}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors mt-auto"
                      aria-label={`View notes for ${course.name}`}
                    >
                      <BookOpen className="w-4 h-4" />
                      View Notes
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </MotionWrapper>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
