import { Card } from "@/components/ui/card";
import { Rocket, Zap, Globe, Shield } from "lucide-react";

export const About = () => {
  const features = [
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "To The Moon",
      description: "Built on Solana for lightning-fast transactions and minimal fees. Ready for launch."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Community Driven", 
      description: "Powered by a passionate community of space explorers and crypto enthusiasts."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Infinite Potential",
      description: "No limits on what we can achieve together in the vast expanse of DeFi space."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure & Verified",
      description: "Audited smart contracts and transparent tokenomics for a safe journey to the stars."
    }
  ];

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-cosmic-glow">
            About $SPACES
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            $SPACES isn't just another token - it's a movement. A cosmic journey that brings together 
            dreamers, builders, and believers in the infinite possibilities of decentralized finance.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-8 text-center bg-card/80 backdrop-blur-sm border-cosmic-glow hover:scale-105 transition-transform duration-300"
            >
              <div className="flex justify-center mb-4 text-space-purple">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-cosmic-glow">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Story Section */}
        <Card className="p-12 bg-card/60 backdrop-blur-lg border-cosmic-glow">
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-6 text-cosmic-glow">
              The Space Odyssey Begins
            </h3>
            <div className="prose prose-lg max-w-4xl mx-auto text-muted-foreground">
              <p className="mb-6">
                In the vast cosmos of cryptocurrency, $SPACES emerged as a beacon of innovation and community. 
                Born from the dreams of space explorers and crypto pioneers, this token represents more than 
                just digital currency - it's a ticket to the future.
              </p>
              <p className="mb-6">
                Built on Solana's blazing-fast infrastructure, $SPACES combines the wonder of space exploration 
                with the revolutionary potential of decentralized finance. Every transaction propels us further 
                into uncharted territories of possibility.
              </p>
              <p>
                Join us as we transcend the boundaries of traditional finance and venture into the infinite 
                expanse where technology meets imagination, where community drives innovation, and where 
                the sky is no longer the limit.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};