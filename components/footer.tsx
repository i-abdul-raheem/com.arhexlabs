import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo and tagline */}
            <div className="flex items-center gap-4">
              <Image
                src="/arhex-logo.png"
                alt="ARHEX Labs Logo"
                width={160}
                height={160}
                className="w-8 h-8"
              />
              <div>
                <div className="font-bold text-lg">ARHEX LABS</div>
                <div className="text-xs text-muted-foreground tracking-wider">
                  THE HEXAGON
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-sm text-muted-foreground text-center md:text-right">
              <p>
                © {new Date().getFullYear()} ARHEX Labs. All rights reserved.
              </p>
              <p className="text-xs mt-1">Ancient Wisdom. Modern Innovation.</p>
            </div>
          </div>

          {/* Decorative line */}
          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-xs text-muted-foreground/50 italic">
              "The unexamined code is not worth running" — Adapted from Socrates
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
