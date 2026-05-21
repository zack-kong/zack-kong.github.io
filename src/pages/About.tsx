import { motion } from "framer-motion";
import {
  Download,
  GraduationCap,
  Building2,
  Shield,
  Eye,
  Cpu,
} from "lucide-react";
import MotionWrapper from "../components/MotionWrapper";
import SectionTitle from "../components/SectionTitle";

const education = [
  {
    degree: "M.S. in Electrical & Computer Engineering",
    school: "University of Michigan",
    location: "Ann Arbor, MI, USA",
    period: "2025 – Present",
    icon: GraduationCap,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    degree: "B.Sc. in Information Security (First Class Honours)",
    school: "The Hong Kong Polytechnic University",
    location: "Hong Kong",
    period: "2021 – 2025",
    icon: Building2,
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
];

const researchInterests = [
  {
    title: "AI Security",
    description:
      "Adversarial attacks and defenses, robustness verification, backdoor detection, and privacy-preserving machine learning.",
    icon: Shield,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "Computer Vision",
    description:
      "Object detection and tracking, image segmentation, vision transformers, and efficient deep learning for visual recognition.",
    icon: Eye,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "Machine Learning",
    description:
      "Deep learning theory, federated learning, reinforcement learning, and model compression techniques.",
    icon: Cpu,
    color: "text-primary-600",
    bgColor: "bg-primary-50",
  },
];

export default function About() {
  return (
    <main className="pt-16">
      <div className="section-container">
        <SectionTitle>About Me</SectionTitle>

        {/* Bio */}
        <MotionWrapper delay={0.1}>
          <div className="prose prose-gray max-w-none mb-16">
            <p className="text-lg text-gray-600 leading-relaxed">
              I am a first-year Master's student in the{" "}
              <strong className="text-gray-900">
                Department of Electrical Engineering and Computer Science
              </strong>{" "}
              at the{" "}
              <strong className="text-gray-900">University of Michigan</strong>,
              supervised by{" "}
              <span className="text-primary-600">Prof. [Advisor Name]</span>. My
              research lies at the intersection of{" "}
              <strong className="text-gray-900">
                AI Security, Computer Vision, and Machine Learning
              </strong>
              .
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mt-4">
              I completed my B.Sc. in Information Security at{" "}
              <strong className="text-gray-900">
                The Hong Kong Polytechnic University
              </strong>{" "}
              with First Class Honours, where I developed a strong foundation
              in cybersecurity, cryptography, and machine learning. I am
              passionate about building secure, robust, and trustworthy AI
              systems.
            </p>
          </div>
        </MotionWrapper>

        {/* Education Timeline */}
        <MotionWrapper delay={0.2}>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Education
          </h3>
          <div className="space-y-6 mb-16">
            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                className="relative pl-8 border-l-2 border-gray-200"
              >
                <div
                  className={`absolute -left-3 p-1.5 rounded-full ${item.bgColor}`}
                >
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <div className="card">
                  <p className="text-xs font-semibold text-primary-600 uppercase tracking-wider mb-1">
                    {item.period}
                  </p>
                  <h4 className="text-lg font-semibold text-gray-900">
                    {item.degree}
                  </h4>
                  <p className="text-gray-600">
                    {item.school}, {item.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </MotionWrapper>

        {/* Research Interests */}
        <MotionWrapper delay={0.3}>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Research Interests
          </h3>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {researchInterests.map((interest, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="card text-center"
              >
                <div
                  className={`inline-flex p-3 rounded-full ${interest.bgColor} mb-4`}
                >
                  <interest.icon
                    className={`w-6 h-6 ${interest.color}`}
                  />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {interest.title}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {interest.description}
                </p>
              </motion.div>
            ))}
          </div>
        </MotionWrapper>

        {/* CV Button */}
        <MotionWrapper delay={0.4}>
          <div className="text-center">
            <a
              href="/resume.pdf"
              download
              className="btn-primary"
              aria-label="Download curriculum vitae"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <p className="text-xs text-gray-400 mt-2">
              (PDF placeholder — add your resume to public/resume.pdf)
            </p>
          </div>
        </MotionWrapper>
      </div>
    </main>
  );
}
