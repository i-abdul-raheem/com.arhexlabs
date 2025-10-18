export function PhilosophySection() {
  return (
    <section className="py-24 md:py-32 border-b border-white/10 relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="/images/design-mode/image.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {/* Quote section */}
            <div className="text-center space-y-6">
              <div className="text-6xl text-accent/30">"</div>
              <blockquote className="text-2xl md:text-3xl font-semibold leading-relaxed text-balance">
                In the intersection of timeless wisdom and cutting-edge innovation, we forge the tools that will shape
                tomorrow.
              </blockquote>
              <div className="text-6xl text-accent/30 rotate-180">"</div>
            </div>

            {/* Philosophy text */}
            <div className="space-y-6 text-center">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Like the ancient philosophers who sought to understand the fundamental nature of reality, we explore the
                frontiers of technology with curiosity, rigor, and purpose.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our hexagonal approach ensures balance—six distinct yet interconnected domains working in harmony to
                create solutions that are greater than the sum of their parts.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/10">
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-accent">6</div>
                <div className="text-sm text-muted-foreground tracking-wider">TECHNOLOGIES</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-accent">∞</div>
                <div className="text-sm text-muted-foreground tracking-wider">POSSIBILITIES</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-accent">1</div>
                <div className="text-sm text-muted-foreground tracking-wider">VISION</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
