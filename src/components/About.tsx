import { Card } from "@/components/ui/card";
import { Rocket, Zap, Globe, Shield } from "lucide-react";

export const About = () => {
  const features = [
    {
      icon: <Rocket className="w-6 h-6 md:w-8 md:h-8" />,
      title: "To The Moon",
      description: "Built on Solana for lightning-fast transactions and minimal fees. Ready for launch."
    },
    {
      icon: <Zap className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Community Driven", 
      description: "Powered by a passionate community of space explorers and crypto enthusiasts."
    },
    {
      icon: <Globe className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Infinite Potential",
      description: "No limits on what we can achieve together in the vast expanse of DeFi space."
    },
    {
      icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Secure & Verified",
      description: "Audited smart contracts and transparent tokenomics for a safe journey to the stars."
    }
  ];

  return (
    <section id="about" className="py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-cosmic-glow">
            About $SPACES
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl lg:max-w-3xl mx-auto px-4">
            $SPACES isn't just another token - it's a movement. A cosmic journey that brings together 
            dreamers, builders, and believers in the infinite possibilities of decentralized finance.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 md:p-8 text-center bg-card/80 backdrop-blur-sm border-cosmic-glow hover:scale-105 transition-transform duration-300"
            >
              <div className="flex justify-center mb-3 md:mb-4 text-space-purple">
                {feature.icon}
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-cosmic-glow">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Story Section */}
        <Card className="p-8 md:p-12 bg-card/60 backdrop-blur-lg border-cosmic-glow">
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-cosmic-glow">
              The Space Odyssey Begins
            </h3>
            <div className="prose prose-lg max-w-4xl mx-auto text-muted-foreground space-y-4 md:space-y-6">
              <p className="text-sm md:text-base leading-relaxed">
                In the vast cosmos of cryptocurrency, $SPACES emerged as a beacon of innovation and community. 
                Born from the dreams of space explorers and crypto pioneers, this token represents more than 
                just digital currency - it's a ticket to the future.
              </p>
              <p className="text-sm md:text-base leading-relaxed">
                Built on Solana's blazing-fast infrastructure, $SPACES combines the wonder of space exploration 
                with the revolutionary potential of decentralized finance. Every transaction propels us further 
                into uncharted territories of possibility.
              </p>
              <p className="text-sm md:text-base leading-relaxed">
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