import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ExternalLink, TrendingUp, Users, DollarSign } from "lucide-react";
import spaceHeroBg from "@/assets/space-hero-bg.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0 opacity-50"
        style={{
          backgroundImage: `url(${spaceHeroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-space-purple/20 rounded-full blur-xl animate-float" />
        <div className="absolute bottom-32 right-24 w-48 h-48 bg-space-cyan/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-10 w-24 h-24 bg-space-pink/20 rounded-full blur-lg animate-cosmic-rotate" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 flex items-center justify-center text-6xl font-black text-cosmic-glow bg-cosmic-gradient bg-clip-text text-transparent animate-float border-2 border-space-purple/50 rounded-2xl backdrop-blur-sm">
            X
          </div>
        </div>

        {/* Main title */}
        <h1 className="text-6xl md:text-8xl font-black mb-6 text-cosmic-glow bg-cosmic-gradient bg-clip-text text-transparent animate-pulse-glow">
          $SPACES
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          The cosmic token taking Solana to infinity and beyond. Join the space revolution.
        </p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 max-w-4xl mx-auto">
          <Card className="p-6 bg-card/80 backdrop-blur-sm border-cosmic-glow">
            <div className="flex items-center justify-center gap-2 mb-2">
              <DollarSign className="w-6 h-6 text-space-purple" />
              <span className="text-2xl font-bold text-cosmic-glow">$0.0001300</span>
            </div>
            <p className="text-sm text-muted-foreground">Current Price</p>
          </Card>
          
          <Card className="p-6 bg-card/80 backdrop-blur-sm border-cosmic-glow">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="w-6 h-6 text-space-cyan" />
              <span className="text-2xl font-bold text-cosmic-glow">$130K</span>
            </div>
            <p className="text-sm text-muted-foreground">Market Cap</p>
          </Card>
          
          <Card className="p-6 bg-card/80 backdrop-blur-sm border-cosmic-glow">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Users className="w-6 h-6 text-space-pink" />
              <span className="text-2xl font-bold text-cosmic-glow">2,466</span>
            </div>
            <p className="text-sm text-muted-foreground">Holders</p>
          </Card>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            variant="cosmic" 
            size="lg" 
            className="text-lg px-8 py-4"
            onClick={() => window.open('https://dexscreener.com/solana/61qqaLwCiTF6VHh3KQHKKyiqcLi9uP3f4Lk4EgybPzyn', '_blank')}
          >
            <TrendingUp className="mr-2" />
            Buy $SPACES
          </Button>
          
          <Button 
            variant="neon" 
            size="lg" 
            className="text-lg px-8 py-4"
            onClick={() => window.open('https://dexscreener.com/solana/61qqaLwCiTF6VHh3KQHKKyiqcLi9uP3f4Lk4EgybPzyn', '_blank')}
          >
            <ExternalLink className="mr-2" />
            View Chart
          </Button>
        </div>

        {/* Contract Address */}
        <div className="mt-8">
          <p className="text-sm text-muted-foreground mb-2">Contract Address:</p>
          <code className="bg-secondary/50 px-4 py-2 rounded-lg text-sm font-mono border border-space-purple/30 break-all">
            4v2UixooU7FE3xWcEvgaMuxt5exK3XCoEX5v3ry2pump
          </code>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-space-purple rounded-full flex justify-center">
          <div className="w-1 h-3 bg-space-purple rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};