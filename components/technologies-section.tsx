import { Card } from "@/components/ui/card"
import { Brain, Smartphone, Eye, MessageSquare, Database, Glasses } from "lucide-react"

const technologies = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description:
      "Pioneering machine learning and neural networks that push the boundaries of computational intelligence.",
  },
  {
    icon: Eye,
    title: "Computer Vision",
    description: "Teaching machines to see and interpret the visual world with unprecedented accuracy.",
  },
  {
    icon: MessageSquare,
    title: "Natural Language Processing",
    description: "Bridging human communication and machine understanding through advanced linguistic models.",
  },
  {
    icon: Database,
    title: "Data Integration",
    description: "Harmonizing disparate data sources into unified, actionable intelligence systems.",
  },
  {
    icon: Glasses,
    title: "AR / VR / MR",
    description: "Blending physical and digital realities to create immersive experiential dimensions.",
  },
  {
    icon: Smartphone,
    title: "App Development",
    description: "Crafting seamless experiences across mobile, web, smart watches, and smart TV platforms.",
  },
]

export function TechnologiesSection() {
  return (
    <section className="py-24 md:py-32 border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Six Pillars of Innovation</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Each vertex of our hexagon represents a domain where we push the boundaries of what technology can
              achieve.
            </p>
          </div>

          {/* Technologies grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, index) => (
              <Card
                key={index}
                className="bg-card border-white/10 p-8 hover:border-white/30 transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300">
                    <tech.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold">{tech.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{tech.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
