import { useState } from "react";
import { Mail, MapPin, Copy, Check, Send } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import MotionWrapper from "../components/MotionWrapper";
import GitHubIcon from "../components/GitHubIcon";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const email = "ecekogrz@umich.edu";

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend-only: just show a success message
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main className="pt-16">
      <div className="section-container">
        <SectionTitle>Contact</SectionTitle>

        <MotionWrapper delay={0.1}>
          <p className="text-gray-600 mb-10 max-w-2xl">
            Feel free to reach out if you're interested in my research, have
            questions, or want to collaborate.
          </p>
        </MotionWrapper>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <MotionWrapper delay={0.2}>
            <div className="space-y-6">
              {/* Email */}
              <div className="card">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-primary-50 rounded-lg">
                    <Mail className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">
                      Email
                    </h3>
                    <p className="text-sm text-gray-600 break-all">{email}</p>
                    <button
                      onClick={handleCopyEmail}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary-600 hover:text-primary-700 transition-colors"
                      aria-label="Copy email address to clipboard"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy to clipboard
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* GitHub */}
              <div className="card">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-gray-100 rounded-lg">
                    <GitHubIcon className="w-5 h-5 text-gray-700" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">
                      GitHub
                    </h3>
                    <a
                      href="https://github.com/zack-kong"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                    >
                      github.com/zack-kong
                    </a>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="card">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-green-50 rounded-lg">
                    <MapPin className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">
                      Location
                    </h3>
                    <p className="text-sm text-gray-600">
                      Ann Arbor, Michigan, USA
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Contact Form */}
          <MotionWrapper delay={0.3}>
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Send a Message
              </h3>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="inline-flex p-3 bg-green-50 rounded-full mb-4">
                    <Check className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-green-700 font-medium">
                    Message sent successfully!
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Thank you for reaching out. I'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full justify-center"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    (Frontend demo — messages are not sent to a backend)
                  </p>
                </form>
              )}
            </div>
          </MotionWrapper>
        </div>
      </div>
    </main>
  );
}
