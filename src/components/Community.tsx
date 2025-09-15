import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ExternalLink, MessageCircle, Users, Zap } from "lucide-react";

export const Community = () => {
  const socialLinks = [
    {
      platform: "Twitter/X",
      description: "Follow us for the latest updates, announcements, and cosmic content",
      icon: <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />,
      url: "https://x.com/i/communities/1957177898710028762",
      members: "Growing Daily",
      color: "border-space-cyan hover:border-space-cyan/80"
    },
    {
      platform: "Community",
      description: "Join our vibrant community of space explorers and crypto enthusiasts", 
      icon: <Users className="w-5 h-5 md:w-6 md:h-6" />,
      url: "https://x.com/i/communities/1957177898710028762",
      members: "2,466+ Holders",
      color: "border-space-purple hover:border-space-purple/80"
    },
    {
      platform: "Trading",
      description: "View live charts, trading data, and market analytics",
      icon: <Zap className="w-5 h-5 md:w-6 md:h-6" />,
      url: "https://dexscreener.com/solana/61qqaLwCiTF6VHh3KQHKKyiqcLi9uP3f4Lk4EgybPzyn",
      members: "Live 24/7",
      color: "border-space-pink hover:border-space-pink/80"
    }
  ];

  const achievements = [
    { metric: "$1M+", label: "Trading Volume" },
    { metric: "2,466", label: "Token Holders" },
    { metric: "10,561", label: "Total Transactions" },
    { metric: "24/7", label: "Community Active" }
  ];

  return (
    <section id="community" className="py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-cosmic-glow">
            Join The Galaxy
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl lg:max-w-3xl mx-auto px-4">
            Connect with fellow space travelers, share cosmic insights, and be part of 
            a community that's reaching for the stars together.
          </p>
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-12 md:mb-16">
          {achievements.map((achievement, index) => (
            <Card key={index} className="p-4 md:p-6 text-center bg-card/80 backdrop-blur-sm border-cosmic-glow">
              <div className="text-2xl md:text-3xl font-bold text-cosmic-glow mb-1 md:mb-2">
                {achievement.metric}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">
                {achievement.label}
              </div>
            </Card>
          ))}
        </div>

        {/* Social Links */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
          {socialLinks.map((link, index) => (
            <Card 
              key={index} 
              className={`p-6 md:p-8 bg-card/80 backdrop-blur-sm border-2 ${link.color} hover:scale-105 transition-all duration-300 cursor-pointer`}
              onClick={() => window.open(link.url, '_blank')}
            >
              <div className="text-center">
                <div className="flex justify-center mb-3 md:mb-4 text-space-purple">
                  {link.icon}
                </div>
                
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-cosmic-glow">
                  {link.platform}
                </h3>
                
                <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4 leading-relaxed">
                  {link.description}
                </p>
                
                <div className="text-xs text-space-purple font-medium mb-4 md:mb-6">
                  {link.members}
                </div>
                
                <Button variant="glow" size="sm" className="w-full">
                  <ExternalLink className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                  Join Now
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Community Callout */}
        <Card className="p-8 md:p-12 bg-cosmic-gradient text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-primary-foreground">
              Ready to Launch Into the Future?
            </h3>
            <p className="text-base md:text-lg text-primary-foreground/90 mb-6 md:mb-8 leading-relaxed px-4">
              The cosmos is vast, but our community makes it feel like home. 
              Join thousands of space explorers who believe in the infinite potential 
              of decentralized finance and cosmic innovation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4">
              <Button 
                variant="space" 
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 w-full sm:w-auto"
                onClick={() => window.open('https://dexscreener.com/solana/61qqaLwCiTF6VHh3KQHKKyiqcLi9uP3f4Lk4EgybPzyn', '_blank')}
              >
                Get $SPACES Now
              </Button>
              
              <Button 
                variant="glow" 
                size="lg"
                className="bg-transparent text-primary-foreground border-primary-foreground/50 hover:border-primary-foreground w-full sm:w-auto"
                onClick={() => window.open('https://x.com/i/communities/1957177898710028762', '_blank')}
              >
                Join Community
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};