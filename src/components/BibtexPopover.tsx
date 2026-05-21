import { useState } from "react";
import { CitationIcon } from "./CitationIcon";
import { Check } from "lucide-react";

interface BibtexPopoverProps {
  bibtex: string;
}

export default function BibtexPopover({ bibtex }: BibtexPopoverProps) {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShow(!show)}
        className="text-xs text-gray-500 hover:text-primary-600 transition-colors flex items-center gap-1"
        aria-label="Show BibTeX citation"
      >
        <CitationIcon className="w-3.5 h-3.5" />
        BibTeX
      </button>
      {show && (
        <div className="absolute bottom-full left-0 mb-2 w-72 sm:w-96 z-10">
          <div className="bg-gray-900 text-gray-100 rounded-lg p-3 shadow-xl">
            <pre className="text-xs leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto">
              {bibtex}
            </pre>
            <button
              onClick={handleCopy}
              className="mt-2 flex items-center gap-1.5 text-xs text-primary-300 hover:text-primary-200 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3" /> Copied
                </>
              ) : (
                "Copy to clipboard"
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
