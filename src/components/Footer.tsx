import { Mail, Heart } from "lucide-react";
import GitHubIcon from "./GitHubIcon";

export default function Footer() {
  const lastUpdated = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <footer className="bg-gray-50 border-t border-gray-100" role="contentinfo">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/zack-kong"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="GitHub profile"
            >
              <GitHubIcon className="w-5 h-5" />
            </a>
            <a
              href="mailto:ecekogrz@umich.edu"
              className="text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="Send email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm text-gray-500 flex items-center gap-1">
              Built with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> by KONG Runze
            </p>
            <p className="text-xs text-gray-400 mt-1">
              &copy; {new Date().getFullYear()} KONG Runze. All rights reserved.
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
