import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, Mail, FileText, ChevronRight } from "lucide-react";
import GitHubIcon from "../components/GitHubIcon";

const typingStrings = [
  "AI Security",
  "Computer Vision",
  "Machine Learning",
  "Adversarial Robustness",
];

export default function Home() {
  const [typingIndex, setTypingIndex] = useState(0);
  const [typingText, setTypingText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentString = typingStrings[typingIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && typingText === currentString) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typingText === "") {
      setIsDeleting(false);
      setTypingIndex((prev) => (prev + 1) % typingStrings.length);
    } else {
      timeout = setTimeout(
        () => {
          setTypingText(
            isDeleting
              ? currentString.substring(0, typingText.length - 1)
              : currentString.substring(0, typingText.length + 1)
          );
        },
        isDeleting ? 50 : 100
      );
    }

    return () => clearTimeout(timeout);
  }, [typingText, isDeleting, typingIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-white via-primary-50/30 to-blue-50/30">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary-100/40 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-blue-100/40 blur-3xl" />
        </div>

        <div className="section-container text-center relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl mx-auto"
          >
            {/* Profile Photo Placeholder */}
            <motion.div variants={itemVariants} className="mb-8">
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary-400 to-blue-500 p-0.5 shadow-lg">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                  <span className="text-4xl font-bold text-primary-600">
                    ZK
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-4 text-balance"
            >
              KONG Runze{" "}
              <span className="text-primary-600">(Zack)</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 mb-6"
            >
              M.S. Student in Electrical & Computer Engineering
              <br />
              <span className="text-primary-600 font-medium">
                University of Michigan
              </span>
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center gap-3 mb-8"
            >
              <span className="text-gray-500 font-medium">Research:</span>
              <span className="text-lg font-mono text-primary-700 bg-primary-50 px-3 py-1 rounded-md min-w-[160px] text-left">
                {typingText}
                <span className="animate-pulse text-primary-500">|</span>
              </span>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="https://github.com/zack-kong"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                aria-label="GitHub profile"
              >
                <GitHubIcon className="w-4 h-4" />
                GitHub
              </a>
              <a
                href="mailto:ecekogrz@umich.edu"
                className="btn-outline"
                aria-label="Send email"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
              <a
                href="#"
                className="btn-outline"
                aria-label="Google Scholar profile"
              >
                <FileText className="w-4 h-4" />
                Google Scholar
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-12"
            >
              <Link
                to="/about"
                className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-primary-600 transition-colors group"
              >
                Learn more about me
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-5 h-5 text-gray-400" />
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
