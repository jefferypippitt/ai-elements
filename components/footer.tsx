import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
          {/* Left Side - Brand Section */}
          <div className="space-y-2">
            <h3 className="text-base font-semibold">AI Elements</h3>
            <p className="text-sm text-muted-foreground">
              Explore AI-powered components and chat experiences built with
              Next.js and AI SDK.
            </p>
          </div>

          {/* Right Side - Quick Links */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Resources</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>
                <Link
                  href="https://ai-sdk.dev/elements/overview"
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-3 w-3" />
                  AI SDK Elements
                </Link>
              </li>
              <li>
                <Link
                  href="https://nextjs.org/docs"
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-3 w-3" />
                  Next.js Docs
                </Link>
              </li>
              <li>
                <Link
                  href="https://ui.shadcn.com/docs/installation"
                  className="flex items-center gap-2 hover:text-foreground transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-3 w-3" />
                  shadcn/ui
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
