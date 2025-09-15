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
      icon: <Users className="w-5 h-5" />
    },
    {
      label: "Liquidity Pool",
      percentage: 25,
      amount: "250M SPACES", 
      description: "Locked liquidity to ensure stable trading and price discovery",
      color: "bg-space-cyan",
      icon: <Lock className="w-5 h-5" />
    },
    {
      label: "Development",
      percentage: 10,
      amount: "100M SPACES",
      description: "Future development, partnerships, and platform expansion",
      color: "bg-space-pink", 
      icon: <Coins className="w-5 h-5" />
    },
    {
      label: "Marketing",
      percentage: 5,
      amount: "50M SPACES",
      description: "Community building, marketing campaigns, and strategic partnerships",
      color: "bg-accent",
      icon: <PieChart className="w-5 h-5" />
    }
  ];

  const stats = [
    { label: "Total Supply", value: "1,000,000,000", unit: "SPACES" },
    { label: "Circulating Supply", value: "185,582,637", unit: "SPACES" },
    { label: "Current Price", value: "$0.0001300", unit: "USD" },
    { label: "Market Cap", value: "$130,000", unit: "USD" }
  ];

  return (
    <section id="tokenomics" className="py-24 px-4 bg-space-dark/20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-cosmic-glow">
            Tokenomics
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A carefully crafted distribution designed to reward our community while ensuring 
            sustainable growth and long-term value creation.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center bg-card/80 backdrop-blur-sm border-cosmic-glow">
              <div className="text-2xl md:text-3xl font-bold text-cosmic-glow mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
              <div className="text-xs text-space-purple mt-1">
                {stat.unit}
              </div>
            </Card>
          ))}
        </div>

        {/* Distribution Breakdown */}
        <Card className="p-12 bg-card/60 backdrop-blur-lg border-cosmic-glow">
          <h3 className="text-3xl font-bold text-center mb-12 text-cosmic-glow">
            Token Distribution
          </h3>
          
          <div className="space-y-8">
            {tokenData.map((item, index) => (
              <div key={index} className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-space-purple">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{item.label}</h4>
                      <p className="text-sm text-muted-foreground">{item.amount}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-cosmic-glow">
                      {item.percentage}%
                    </div>
                  </div>
                </div>
                
                <Progress 
                  value={item.percentage} 
                  className="h-3"
                />
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Key Features */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-space-purple/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-space-purple" />
              </div>
              <h4 className="font-semibold mb-2">Locked Liquidity</h4>
              <p className="text-sm text-muted-foreground">
                Liquidity is permanently locked to ensure trust and stability
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-space-cyan/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-space-cyan" />
              </div>
              <h4 className="font-semibold mb-2">Community First</h4>
              <p className="text-sm text-muted-foreground">
                60% of tokens dedicated to community growth and rewards
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-space-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coins className="w-8 h-8 text-space-pink" />
              </div>
              <h4 className="font-semibold mb-2">Transparent</h4>
              <p className="text-sm text-muted-foreground">
                All allocations are public and verifiable on-chain
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};