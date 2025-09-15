import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PieChart, Users, Coins, Lock } from "lucide-react";

export const Tokenomics = () => {
  const tokenData = [
    {
      label: "Community & Rewards",
      percentage: 60,
      amount: "600M SPACES",
      description: "Reserved for community rewards, airdrops, and ecosystem growth",
      color: "bg-space-purple",
      icon: <Users className="w-4 h-4 md:w-5 md:h-5" />
    },
    {
      label: "Liquidity Pool",
      percentage: 25,
      amount: "250M SPACES", 
      description: "Locked liquidity to ensure stable trading and price discovery",
      color: "bg-space-cyan",
      icon: <Lock className="w-4 h-4 md:w-5 md:h-5" />
    },
    {
      label: "Development",
      percentage: 10,
      amount: "100M SPACES",
      description: "Future development, partnerships, and platform expansion",
      color: "bg-space-pink", 
      icon: <Coins className="w-4 h-4 md:w-5 md:h-5" />
    },
    {
      label: "Marketing",
      percentage: 5,
      amount: "50M SPACES",
      description: "Community building, marketing campaigns, and strategic partnerships",
      color: "bg-accent",
      icon: <PieChart className="w-4 h-4 md:w-5 md:h-5" />
    }
  ];

  const stats = [
    { label: "Total Supply", value: "1B", unit: "SPACES" },
    { label: "Circulating", value: "185M", unit: "SPACES" },
    { label: "Price", value: "$0.0001300", unit: "USD" },
    { label: "Market Cap", value: "$130K", unit: "USD" }
  ];

  return (
    <section id="tokenomics" className="py-16 md:py-24 px-4 bg-space-dark/20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-cosmic-glow">
            Tokenomics
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl lg:max-w-3xl mx-auto px-4">
            A carefully crafted distribution designed to reward our community while ensuring 
            sustainable growth and long-term value creation.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-12 md:mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="p-4 md:p-6 text-center bg-card/80 backdrop-blur-sm border-cosmic-glow">
              <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-cosmic-glow mb-1 md:mb-2 break-all">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground leading-tight">
                {stat.label}
              </div>
              <div className="text-xs text-space-purple mt-1">
                {stat.unit}
              </div>
            </Card>
          ))}
        </div>

        {/* Distribution Breakdown */}
        <Card className="p-6 md:p-12 bg-card/60 backdrop-blur-lg border-cosmic-glow">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12 text-cosmic-glow">
            Token Distribution
          </h3>
          
          <div className="space-y-6 md:space-y-8">
            {tokenData.map((item, index) => (
              <div key={index} className="space-y-3 md:space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="text-space-purple">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-base md:text-lg">{item.label}</h4>
                      <p className="text-xs md:text-sm text-muted-foreground">{item.amount}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl md:text-2xl font-bold text-cosmic-glow">
                      {item.percentage}%
                    </div>
                  </div>
                </div>
                
                <Progress 
                  value={item.percentage} 
                  className="h-2 md:h-3"
                />
                
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Key Features */}
          <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-space-purple/20 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Lock className="w-6 h-6 md:w-8 md:h-8 text-space-purple" />
              </div>
              <h4 className="font-semibold mb-2 text-sm md:text-base">Locked Liquidity</h4>
              <p className="text-xs md:text-sm text-muted-foreground">
                Liquidity is permanently locked to ensure trust and stability
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-space-cyan/20 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Users className="w-6 h-6 md:w-8 md:h-8 text-space-cyan" />
              </div>
              <h4 className="font-semibold mb-2 text-sm md:text-base">Community First</h4>
              <p className="text-xs md:text-sm text-muted-foreground">
                60% of tokens dedicated to community growth and rewards
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-space-pink/20 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Coins className="w-6 h-6 md:w-8 md:h-8 text-space-pink" />
              </div>
              <h4 className="font-semibold mb-2 text-sm md:text-base">Transparent</h4>
              <p className="text-xs md:text-sm text-muted-foreground">
                All allocations are public and verifiable on-chain
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};