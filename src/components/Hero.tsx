import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ExternalLink, TrendingUp, Users, DollarSign } from "lucide-react";
import spaceHeroBg from "@/assets/space-hero-bg.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0 opacity-40 md:opacity-50"
        style={{
          backgroundImage: `url(${spaceHeroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-10 left-4 w-20 h-20 md:top-20 md:left-20 md:w-32 md:h-32 bg-space-purple/20 rounded-full blur-xl animate-float" />
        <div className="absolute bottom-20 right-6 w-32 h-32 md:bottom-32 md:right-24 md:w-48 md:h-48 bg-space-cyan/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-2 w-16 h-16 md:left-10 md:w-24 md:h-24 bg-space-pink/20 rounded-full blur-lg animate-cosmic-rotate" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center w-full max-w-6xl mx-auto">
        {/* Logo */}
        <div className="flex justify-center mb-6 md:mb-8">
          <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center text-4xl md:text-6xl font-black text-cosmic-glow bg-cosmic-gradient bg-clip-text text-transparent animate-float border-2 border-space-purple/50 rounded-2xl backdrop-blur-sm">
            X
          </div>
        </div>

        {/* Main title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black mb-4 md:mb-6 text-cosmic-glow bg-cosmic-gradient bg-clip-text text-transparent animate-pulse-glow">
          $SPACES
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 md:mb-8 max-w-2xl lg:max-w-3xl mx-auto px-4">
          The cosmic token taking Solana to infinity and beyond. Join the space revolution.
        </p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-8 md:mb-12 max-w-4xl mx-auto">
          <Card className="p-4 md:p-6 bg-card/80 backdrop-blur-sm border-cosmic-glow">
            <div className="flex items-center justify-center gap-2 mb-1 md:mb-2">
              <DollarSign className="w-5 h-5 md:w-6 md:h-6 text-space-purple" />
              <span className="text-lg md:text-2xl font-bold text-cosmic-glow">$0.0001300</span>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground">Current Price</p>
          </Card>
          
          <Card className="p-4 md:p-6 bg-card/80 backdrop-blur-sm border-cosmic-glow">
            <div className="flex items-center justify-center gap-2 mb-1 md:mb-2">
              <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-space-cyan" />
              <span className="text-lg md:text-2xl font-bold text-cosmic-glow">$130K</span>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground">Market Cap</p>
          </Card>
          
          <Card className="p-4 md:p-6 bg-card/80 backdrop-blur-sm border-cosmic-glow sm:col-span-1">
            <div className="flex items-center justify-center gap-2 mb-1 md:mb-2">
              <Users className="w-5 h-5 md:w-6 md:h-6 text-space-pink" />
              <span className="text-lg md:text-2xl font-bold text-cosmic-glow">2,466</span>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground">Holders</p>
          </Card>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center px-4">
          <Button 
            variant="cosmic" 
            size="lg" 
            className="text-base md:text-lg w-full sm:w-auto px-6 md:px-8 py-3 md:py-4"
            onClick={() => window.open('https://dexscreener.com/solana/61qqaLwCiTF6VHh3KQHKKyiqcLi9uP3f4Lk4EgybPzyn', '_blank')}
          >
            <TrendingUp className="mr-2 w-4 h-4 md:w-5 md:h-5" />
            Buy $SPACES
          </Button>
          
          <Button 
            variant="neon" 
            size="lg" 
            className="text-base md:text-lg w-full sm:w-auto px-6 md:px-8 py-3 md:py-4"
            onClick={() => window.open('https://dexscreener.com/solana/61qqaLwCiTF6VHh3KQHKKyiqcLi9uP3f4Lk4EgybPzyn', '_blank')}
          >
            <ExternalLink className="mr-2 w-4 h-4 md:w-5 md:h-5" />
            View Chart
          </Button>
        </div>

        {/* Contract Address */}
        <div className="mt-6 md:mt-8 px-4">
          <p className="text-xs md:text-sm text-muted-foreground mb-2">Contract Address:</p>
          <code className="bg-secondary/50 px-3 py-2 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-mono border border-space-purple/30 break-all block max-w-full">
            4v2UixooU7FE3xWcEvgaMuxt5exK3XCoEX5v3ry2pump
          </code>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-space-purple rounded-full flex justify-center">
          <div className="w-1 h-2 md:h-3 bg-space-purple rounded-full mt-1 md:mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};